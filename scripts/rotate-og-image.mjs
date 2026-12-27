import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  FALLBACK_ORIGIN,
  extractWorkImagesFromConfig,
  pickNextStaticImage,
  buildGalleryImageMeta,
  injectOgImageIntoHtml,
} from '../lib/og-image.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const CONFIG_PATH = path.join(ROOT_DIR, 'config.js');
const INDEX_PATH = path.join(ROOT_DIR, 'index.html');

async function main() {
  const [configContent, html] = await Promise.all([
    fs.readFile(CONFIG_PATH, 'utf8'),
    fs.readFile(INDEX_PATH, 'utf8'),
  ]);

  const workImages = extractWorkImagesFromConfig(configContent);
  const currentMatch = html.match(/<meta\s+property="og:image"\s+content="([^"]*)"/i);
  const currentUrl = currentMatch ? currentMatch[1] : '';

  const picked = pickNextStaticImage(workImages, currentUrl);
  const origin = process.env.SITE_ORIGIN || FALLBACK_ORIGIN;
  const meta = buildGalleryImageMeta(picked.raw, origin, {
    cacheBust: `${picked.index + 1}-${Math.floor(Date.now() / 1000)}`,
  });

  const updated = injectOgImageIntoHtml(html, meta, { updateJsonLd: true });
  await fs.writeFile(INDEX_PATH, updated, 'utf8');
  console.log(`Rotated index.html embed preview to ${picked.raw} (${picked.index + 1}/${picked.total})`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
