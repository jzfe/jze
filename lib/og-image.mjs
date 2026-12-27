import path from 'node:path';

const FALLBACK_ORIGIN = 'https://jzfe.github.io/jze';
const FALLBACK_WORK_IMAGES = [
  'thumbnails/frutiger-aero.webp',
  'thumbnails/2027.webp',
  'thumbnails/jumper-adventure.webp',
  'thumbnails/dune-worm-boss.webp',
  'thumbnails/defeated.webp?v=2',
  'thumbnails/spiders.webp',
  'thumbnails/war.webp',
];

function escapeHtmlAttr(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeJsonString(value) {
  return JSON.stringify(String(value ?? '')).slice(1, -1);
}

export function isSafeWorkImageEntry(rawEntry) {
  if (typeof rawEntry !== 'string') return false;
  const trimmed = rawEntry.trim();
  if (!trimmed) return false;

  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);
      return parsed.protocol === 'https:' || parsed.protocol === 'http:';
    } catch {
      return false;
    }
  }

  // Reject protocol-relative URLs, custom schemes, backslashes, or parent-directory traversal.
  if (trimmed.startsWith('//') || trimmed.includes('\\')) return false;
  const cleanPath = trimmed.split(/[?#]/)[0];
  if (cleanPath.includes(':')) return false;
  const segments = cleanPath.replace(/^\/+/, '').split('/');
  if (segments.some((seg) => seg === '..' || seg === '')) return false;
  return /\.(webp|png|jpe?g|gif|avif)$/i.test(cleanPath);
}

export function extractWorkImagesFromConfig(configContent) {
  if (typeof configContent !== 'string' || !configContent.trim()) {
    return FALLBACK_WORK_IMAGES.slice();
  }

  const arrayMatch = configContent.match(/workImages\s*:\s*\[([\s\S]*?)\]/);
  if (!arrayMatch) {
    return FALLBACK_WORK_IMAGES.slice();
  }

  const body = arrayMatch[1]
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s*\/\/.*$/gm, '');

  const entries = [];
  const seen = new Set();
  const strRegex = /(["'])(.*?)\1/g;
  let match;
  while ((match = strRegex.exec(body)) !== null) {
    const candidate = match[2].trim();
    if (!isSafeWorkImageEntry(candidate)) continue;
    if (seen.has(candidate)) continue;
    seen.add(candidate);
    entries.push(candidate);
  }

  return entries.length > 0 ? entries : FALLBACK_WORK_IMAGES.slice();
}

export function formatWorkImageTitle(rawEntry) {
  const cleanPath = String(rawEntry || '').split(/[?#]/)[0];
  const ext = path.extname(cleanPath);
  const base = path.basename(cleanPath, ext);
  const readable = base
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!readable) return 'Selected Work';
  return readable
    .split(' ')
    .map((word) => (word.length > 0 ? word[0].toUpperCase() + word.slice(1) : ''))
    .join(' ');
}

export function inferImageMimeType(rawEntry) {
  const cleanPath = String(rawEntry || '').split(/[?#]/)[0].toLowerCase();
  if (cleanPath.endsWith('.png')) return 'image/png';
  if (cleanPath.endsWith('.jpg') || cleanPath.endsWith('.jpeg')) return 'image/jpeg';
  if (cleanPath.endsWith('.gif')) return 'image/gif';
  if (cleanPath.endsWith('.avif')) return 'image/avif';
  return 'image/webp';
}

export function normalizeOrigin(rawOrigin) {
  if (typeof rawOrigin !== 'string' || !rawOrigin.trim()) return FALLBACK_ORIGIN;
  const trimmed = rawOrigin.trim().replace(/\/+$/, '');
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return FALLBACK_ORIGIN;
    return `${parsed.origin}${parsed.pathname.replace(/\/+$/, '')}`;
  } catch {
    return FALLBACK_ORIGIN;
  }
}

export function resolveOgImageUrl(rawEntry, origin = FALLBACK_ORIGIN, { cacheBust } = {}) {
  const safeEntry = isSafeWorkImageEntry(rawEntry) ? rawEntry.trim() : FALLBACK_WORK_IMAGES[0];
  const isAbsolute = /^https?:\/\//i.test(safeEntry);
  const baseOrigin = normalizeOrigin(origin);

  const url = isAbsolute
    ? new URL(safeEntry)
    : new URL(`${baseOrigin}/${safeEntry.replace(/^\.?\//, '')}`);

  if (cacheBust !== undefined && cacheBust !== null && String(cacheBust).trim() !== '') {
    url.searchParams.set('og', String(cacheBust).trim());
  }

  return url.toString();
}

export function getLocalWorkImagePath(rawEntry) {
  if (!isSafeWorkImageEntry(rawEntry)) return null;
  const trimmed = rawEntry.trim();
  if (/^https?:\/\//i.test(trimmed)) return null;
  const cleanPath = trimmed.split(/[?#]/)[0].replace(/^\.?\//, '');
  if (!cleanPath.startsWith('thumbnails/')) return null;
  return cleanPath;
}

export function createOgImageRotator(initialImages = FALLBACK_WORK_IMAGES) {
  let cursor = -1;
  let lastPicked = null;

  return {
    next(imagesOverride) {
      const list = Array.isArray(imagesOverride) && imagesOverride.length > 0
        ? imagesOverride
        : initialImages;
      if (list.length === 0) return FALLBACK_WORK_IMAGES[0];
      if (list.length === 1) {
        cursor = 0;
        lastPicked = list[0];
        return {
          raw: list[0],
          index: 0,
          total: 1,
        };
      }

      let nextIndex = (cursor + 1) % list.length;
      if (list[nextIndex] === lastPicked) {
        nextIndex = (nextIndex + 1) % list.length;
      }
      cursor = nextIndex;
      lastPicked = list[nextIndex];
      return {
        raw: list[nextIndex],
        index: nextIndex,
        total: list.length,
      };
    },
    peek() {
      return { cursor, lastPicked };
    },
  };
}

export function pickNextStaticImage(workImages, currentUrl = '') {
  const list = Array.isArray(workImages) && workImages.length > 0
    ? workImages
    : FALLBACK_WORK_IMAGES;
  if (list.length === 1) {
    return { raw: list[0], index: 0, total: 1 };
  }

  const normalizedCurrent = String(currentUrl || '').split(/[?#]/)[0].toLowerCase();
  const currentIdx = list.findIndex((entry) => {
    const clean = entry.split(/[?#]/)[0].replace(/^\.?\//, '').toLowerCase();
    return normalizedCurrent.endsWith(clean);
  });

  const nextIdx = currentIdx >= 0 ? (currentIdx + 1) % list.length : 0;
  return { raw: list[nextIdx], index: nextIdx, total: list.length };
}

export function buildGalleryImageMeta(rawEntry, origin = FALLBACK_ORIGIN, { cacheBust } = {}) {
  const safeEntry = isSafeWorkImageEntry(rawEntry) ? rawEntry.trim() : FALLBACK_WORK_IMAGES[0];
  const title = formatWorkImageTitle(safeEntry);
  const url = resolveOgImageUrl(safeEntry, origin, { cacheBust });
  const alt = `${title} — Jze Minecraft thumbnail portfolio showcase`;
  const mimeType = inferImageMimeType(safeEntry);
  return { raw: safeEntry, url, alt, title, mimeType };
}

export function injectOgImageIntoHtml(html, imageMeta, { updateJsonLd = false } = {}) {
  if (typeof html !== 'string' || !imageMeta || !imageMeta.url) return html;

  const escapedUrl = escapeHtmlAttr(imageMeta.url);
  const escapedAlt = escapeHtmlAttr(imageMeta.alt || 'Jze Minecraft thumbnail portfolio showcase');
  const escapedMime = escapeHtmlAttr(imageMeta.mimeType || 'image/webp');

  let updated = html;

  updated = updated.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${escapedUrl}" />`
  );
  updated = updated.replace(
    /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image:alt" content="${escapedAlt}" />`
  );
  updated = updated.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${escapedUrl}" />`
  );
  updated = updated.replace(
    /<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image:alt" content="${escapedAlt}" />`
  );

  if (/<meta\s+property="og:image:type"\s+content="[^"]*"\s*\/?>/i.test(updated)) {
    updated = updated.replace(
      /<meta\s+property="og:image:type"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image:type" content="${escapedMime}" />`
    );
  } else {
    updated = updated.replace(
      /(<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>)/i,
      `$1\n    <meta property="og:image:type" content="${escapedMime}" />`
    );
  }

  if (updateJsonLd) {
    const jsonUrl = escapeJsonString(imageMeta.url);
    updated = updated.replace(
      /("primaryImageOfPage"\s*:\s*\{[\s\S]*?"url"\s*:\s*")([^"]*)(")/,
      `$1${jsonUrl}$3`
    );
    updated = updated.replace(
      /("@type"\s*:\s*"Person"[\s\S]*?"image"\s*:\s*")([^"]*)(")/,
      `$1${jsonUrl}$3`
    );
  }

  return updated;
}

export { FALLBACK_ORIGIN, FALLBACK_WORK_IMAGES };
