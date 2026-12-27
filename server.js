import express from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { extractClientsFromScript, fetchAllClientStats } from './lib/youtube-subs.mjs';
import {
  extractShopProductsFromConfig,
  extractShopLegacyRatingsFromConfig,
  extractShopLegacyReviewsFromConfig,
  fetchAllGumroadShopData,
} from './lib/gumroad-reviews.mjs';
import {
  FALLBACK_ORIGIN,
  extractWorkImagesFromConfig,
  createOgImageRotator,
  buildGalleryImageMeta,
  getLocalWorkImagePath,
  inferImageMimeType,
  injectOgImageIntoHtml,
  normalizeOrigin,
} from './lib/og-image.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const ALLOWED_ROOT_FILES = new Set([
  'index.html',
  'edits.html',
  'shop.html',
  'config.js',
  'script.js',
  'style.css',
  'bg1.webp',
  'new_bg.jpg',
  'favicon.svg',
  'favicon.ico',
  'favicon-48x48.png',
  'favicon-192x192.png',
  'apple-touch-icon.png',
  'client-subs.json',
  'shop-reviews.json',
  'robots.txt',
  'sitemap.xml',
  'llms.txt',
  'googleaf497de5ec5b0a67.html',
]);

const SUBS_CACHE_TTL_MS = 15 * 60 * 1000;
let subsCache = null;
let subsInFlight = null;

const GUMROAD_CACHE_TTL_MS = 30 * 1000;
let gumroadCache = null;
let gumroadInFlight = null;

const ogRotator = createOgImageRotator();
let ogShareSeq = 0;

function resolveRequestOrigin(req) {
  if (process.env.APP_URL) {
    return normalizeOrigin(process.env.APP_URL);
  }
  const forwardedProto = String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim().toLowerCase();
  const proto = forwardedProto === 'https' || forwardedProto === 'http'
    ? forwardedProto
    : (req.protocol === 'https' ? 'https' : 'http');
  const rawHost = String(req.headers['x-forwarded-host'] || req.headers.host || '').split(',')[0].trim();
  const safeHost = /^[A-Za-z0-9.-]+(?::\d{1,5})?$/.test(rawHost) ? rawHost : '';
  if (!safeHost) return FALLBACK_ORIGIN;
  return normalizeOrigin(`${proto}://${safeHost}`);
}

async function getWorkImagesList() {
  try {
    const configContent = await fs.readFile(path.join(__dirname, 'config.js'), 'utf8');
    return extractWorkImagesFromConfig(configContent);
  } catch {
    return extractWorkImagesFromConfig('');
  }
}

async function serveDynamicIndexHtml(req, res) {
  try {
    const [html, workImages] = await Promise.all([
      fs.readFile(path.join(__dirname, 'index.html'), 'utf8'),
      getWorkImagesList(),
    ]);
    const picked = ogRotator.next(workImages);
    ogShareSeq += 1;
    const origin = resolveRequestOrigin(req);
    const meta = buildGalleryImageMeta(picked.raw, origin, {
      cacheBust: `${picked.index + 1}-${ogShareSeq}`,
    });
    const rendered = injectOgImageIntoHtml(html, meta, { updateJsonLd: true });
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
    res.setHeader('X-OG-Gallery-Image', meta.raw);
    return res.send(rendered);
  } catch {
    return res.sendFile(path.join(__dirname, 'index.html'));
  }
}

async function readStaticSubsSnapshot() {
  try {
    const raw = await fs.readFile(path.join(__dirname, 'client-subs.json'), 'utf8');
    return JSON.parse(raw);
  } catch {
    return { updatedAt: null, clients: {} };
  }
}

async function getLiveYouTubeSubs() {
  const now = Date.now();
  if (subsCache && now - subsCache.fetchedAt < SUBS_CACHE_TTL_MS) {
    return subsCache.payload;
  }

  if (subsInFlight) {
    return subsInFlight;
  }

  subsInFlight = (async () => {
    const [scriptContent, snapshot] = await Promise.all([
      fs.readFile(path.join(__dirname, 'script.js'), 'utf8'),
      readStaticSubsSnapshot(),
    ]);
    const clients = extractClientsFromScript(scriptContent);
    const live = await fetchAllClientStats(clients);

    const merged = {};
    for (const client of clients) {
      if (live.clients[client.id]) {
        merged[client.id] = live.clients[client.id];
      } else if (snapshot?.clients?.[client.id]) {
        merged[client.id] = snapshot.clients[client.id];
      }
    }

    const payload = {
      source: Object.keys(live.clients).length > 0 ? 'youtube-live' : 'snapshot',
      updatedAt: live.updatedAt,
      clients: merged,
    };
    subsCache = { fetchedAt: Date.now(), payload };
    return payload;
  })();

  try {
    return await subsInFlight;
  } finally {
    subsInFlight = null;
  }
}

for (const dir of ['assets', 'avatars', 'fonts', 'thumbnails']) {
  app.use(
    `/${dir}`,
    express.static(path.join(__dirname, dir), {
      maxAge: dir === 'thumbnails' ? 0 : '7d',
      immutable: dir === 'fonts',
    })
  );
}

app.get('/api/youtube-subs', async (_req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  try {
    const payload = await getLiveYouTubeSubs();
    res.setHeader('Cache-Control', 'public, max-age=300');
    res.json(payload);
  } catch {
    const snapshot = await readStaticSubsSnapshot();
    res.json({ source: 'snapshot', ...snapshot });
  }
});

async function readStaticGumroadSnapshot() {
  try {
    const raw = await fs.readFile(path.join(__dirname, 'shop-reviews.json'), 'utf8');
    return JSON.parse(raw);
  } catch {
    return {
      updatedAt: null,
      gfxPack: null,
      reviewStats: null,
      reviews: [],
      templateRatings: {},
    };
  }
}

async function getLiveGumroadShopData() {
  const now = Date.now();
  if (gumroadCache && now - gumroadCache.fetchedAt < GUMROAD_CACHE_TTL_MS) {
    return gumroadCache.payload;
  }

  if (gumroadInFlight) {
    return gumroadInFlight;
  }

  gumroadInFlight = (async () => {
    const [configContent, snapshot] = await Promise.all([
      fs.readFile(path.join(__dirname, 'config.js'), 'utf8'),
      readStaticGumroadSnapshot(),
    ]);
    const products = extractShopProductsFromConfig(configContent);
    const legacyRatings = extractShopLegacyRatingsFromConfig(configContent);
    const legacyReviews = extractShopLegacyReviewsFromConfig(configContent);
    const live = await fetchAllGumroadShopData(
      products,
      undefined,
      undefined,
      legacyRatings,
      legacyReviews
    );
    const hasLive = Boolean(
      live && live.gfxPack && live.reviewStats && live.reviewStats.totalReviews > 0
    );

    const payload = hasLive
      ? {
          source: 'gumroad-live',
          ...live,
        }
      : {
          source: 'snapshot',
          ...snapshot,
        };

    if (hasLive) {
      gumroadCache = { fetchedAt: Date.now(), payload };
    }
    return payload;
  })();

  try {
    return await gumroadInFlight;
  } finally {
    gumroadInFlight = null;
  }
}

app.get('/api/gumroad-reviews', async (_req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 'no-store');
  try {
    const payload = await getLiveGumroadShopData();
    res.json(payload);
  } catch {
    const snapshot = await readStaticGumroadSnapshot();
    res.json({ source: 'snapshot', ...snapshot });
  }
});

const MAX_REF_UPLOAD_BYTES = 8 * 1024 * 1024;
const ALLOWED_REF_EXT_RE = /\.(pdf|docx?|txt|png|jpe?g|webp|gif)$/i;
const uploadedReferences = new Map();

function sanitizeUploadName(rawName, contentType) {
  let decoded = '';
  try {
    decoded = decodeURIComponent(String(rawName || '')).trim();
  } catch {
    decoded = String(rawName || '').trim();
  }
  const base = path.basename(decoded).replace(/[^A-Za-z0-9._-]/g, '_');
  if (base && ALLOWED_REF_EXT_RE.test(base)) return base.slice(0, 96);
  const ct = String(contentType || '').toLowerCase();
  if (ct.includes('pdf')) return 'nda-document.pdf';
  if (ct.includes('wordprocessingml')) return 'nda-document.docx';
  if (ct.includes('msword')) return 'nda-document.doc';
  if (ct.includes('text/plain')) return 'nda-document.txt';
  if (ct.includes('png')) return 'reference.png';
  if (ct.includes('jpeg') || ct.includes('jpg')) return 'reference.jpg';
  if (ct.includes('webp')) return 'reference.webp';
  return 'attachment.pdf';
}

app.post(
  '/api/references',
  express.raw({ type: '*/*', limit: '8mb' }),
  (req, res) => {
    const buf = Buffer.isBuffer(req.body) ? req.body : null;
    if (!buf || buf.length === 0 || buf.length > MAX_REF_UPLOAD_BYTES) {
      return res.status(400).json({ error: 'Invalid upload size' });
    }
    const contentType = String(req.headers['content-type'] || 'application/octet-stream');
    const safeName = sanitizeUploadName(req.headers['x-file-name'], contentType);
    const id = crypto.randomBytes(10).toString('hex');

    if (uploadedReferences.size >= 60) {
      const oldestKey = uploadedReferences.keys().next().value;
      if (oldestKey) uploadedReferences.delete(oldestKey);
    }
    uploadedReferences.set(id, { buffer: buf, name: safeName, contentType });

    return res.json({
      id,
      name: safeName,
      path: `/api/references/${id}/${encodeURIComponent(safeName)}`,
    });
  }
);

app.get('/api/references/:id/:name', (req, res) => {
  const entry = uploadedReferences.get(req.params.id);
  if (!entry) {
    return res.status(404).send('Not Found');
  }
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Content-Disposition', `attachment; filename="${entry.name}"`);
  res.setHeader('Content-Type', entry.contentType || 'application/octet-stream');
  return res.send(entry.buffer);
});

async function handleRotatingOgImage(req, res) {
  try {
    const workImages = await getWorkImagesList();
    const picked = ogRotator.next(workImages);
    const localRel = getLocalWorkImagePath(picked.raw);

    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-OG-Gallery-Image', picked.raw);

    if (localRel) {
      const fullPath = path.join(__dirname, localRel);
      const buffer = await fs.readFile(fullPath);
      res.setHeader('Content-Type', inferImageMimeType(localRel));
      return res.send(buffer);
    }

    const origin = resolveRequestOrigin(req);
    const meta = buildGalleryImageMeta(picked.raw, origin);
    return res.redirect(302, meta.url);
  } catch {
    return res.status(404).send('Not Found');
  }
}

app.get('/api/og-image', handleRotatingOgImage);
app.get('/og-image', handleRotatingOgImage);

app.get('/', serveDynamicIndexHtml);
app.get('/index.html', serveDynamicIndexHtml);

app.get('/:file', (req, res, next) => {
  const { file } = req.params;
  if (ALLOWED_ROOT_FILES.has(file)) {
    return res.sendFile(path.join(__dirname, file));
  }
  return next();
});

app.use((_req, res) => {
  res.status(404).send('Not Found');
});

app.listen(PORT, HOST, () => {
  console.log(`Static portfolio server running at http://${HOST}:${PORT}`);
});
