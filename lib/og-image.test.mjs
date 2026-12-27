import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import {
  extractWorkImagesFromConfig,
  isSafeWorkImageEntry,
  createOgImageRotator,
  pickNextStaticImage,
  resolveOgImageUrl,
  buildGalleryImageMeta,
  injectOgImageIntoHtml,
} from './og-image.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const require = createRequire(import.meta.url);

test('extractWorkImagesFromConfig parses gallery images from config.js', async () => {
  const configContent = await fs.readFile(path.join(ROOT_DIR, 'config.js'), 'utf8');
  const images = extractWorkImagesFromConfig(configContent);
  assert.ok(images.length >= 7);
  assert.equal(images[0], 'thumbnails/frutiger-aero.webp');
  assert.ok(images.includes('thumbnails/war.webp'));
  assert.ok(images.every((entry) => isSafeWorkImageEntry(entry)));
});

test('isSafeWorkImageEntry blocks traversal, non-image files, and dangerous protocols', () => {
  assert.equal(isSafeWorkImageEntry('thumbnails/frutiger-aero.webp'), true);
  assert.equal(isSafeWorkImageEntry('https://file.garden/bucket/new.png'), true);
  assert.equal(isSafeWorkImageEntry('../secret.webp'), false);
  assert.equal(isSafeWorkImageEntry('javascript:alert(1).png'), false);
  assert.equal(isSafeWorkImageEntry('//evil.example/a.webp'), false);
  assert.equal(isSafeWorkImageEntry('index.html'), false);
});

test('createOgImageRotator cycles through every gallery image without repeating back-to-back', () => {
  const list = ['thumbnails/a.webp', 'thumbnails/b.webp', 'thumbnails/c.webp'];
  const rotator = createOgImageRotator(list);
  const picks = [rotator.next(list), rotator.next(list), rotator.next(list), rotator.next(list)];
  assert.deepEqual(
    picks.map((p) => p.raw),
    ['thumbnails/a.webp', 'thumbnails/b.webp', 'thumbnails/c.webp', 'thumbnails/a.webp']
  );

  // Single-item gallery returns consistent object shape
  const solo = rotator.next(['thumbnails/only.webp']);
  assert.deepEqual(solo, { raw: 'thumbnails/only.webp', index: 0, total: 1 });
});

test('pickNextStaticImage advances from the current og:image URL and wraps around', () => {
  const list = [
    'thumbnails/frutiger-aero.webp',
    'thumbnails/2027.webp',
    'thumbnails/war.webp',
  ];
  assert.equal(
    pickNextStaticImage(list, 'https://jzfe.github.io/jze/thumbnails/frutiger-aero.webp?og=1').raw,
    'thumbnails/2027.webp'
  );
  assert.equal(
    pickNextStaticImage(list, 'https://jzfe.github.io/jze/thumbnails/war.webp').raw,
    'thumbnails/frutiger-aero.webp'
  );
});

test('resolveOgImageUrl preserves existing query strings and appends og cache-buster', () => {
  const local = resolveOgImageUrl('thumbnails/defeated.webp?v=2', 'https://example.com', {
    cacheBust: '5-12',
  });
  assert.equal(local, 'https://example.com/thumbnails/defeated.webp?v=2&og=5-12');

  const external = resolveOgImageUrl('https://file.garden/x/thumb.jpg', 'https://example.com', {
    cacheBust: '3-9',
  });
  assert.equal(external, 'https://file.garden/x/thumb.jpg?og=3-9');
});

test('injectOgImageIntoHtml updates og:image, twitter:image, alts, mime type, and JSON-LD safely', () => {
  const sampleHtml = `
    <meta property="og:image" content="https://jzfe.github.io/jze/thumbnails/frutiger-aero.webp" />
    <meta property="og:image:alt" content="Old alt" />
    <meta name="twitter:image" content="https://jzfe.github.io/jze/thumbnails/frutiger-aero.webp" />
    <meta name="twitter:image:alt" content="Old alt" />
    <script type="application/ld+json">
      {
        "primaryImageOfPage": { "@type": "ImageObject", "url": "https://jzfe.github.io/jze/thumbnails/frutiger-aero.webp" },
        "@type": "Person",
        "image": "https://jzfe.github.io/jze/thumbnails/frutiger-aero.webp"
      }
    </script>
  `;
  const meta = buildGalleryImageMeta('thumbnails/dune-worm-boss.webp', 'https://example.com', {
    cacheBust: '4-1',
  });
  const out = injectOgImageIntoHtml(sampleHtml, meta, { updateJsonLd: true });
  assert.match(out, /property="og:image" content="https:\/\/example\.com\/thumbnails\/dune-worm-boss\.webp\?og=4-1"/);
  assert.match(out, /property="og:image:type" content="image\/webp"/);
  assert.match(out, /name="twitter:image" content="https:\/\/example\.com\/thumbnails\/dune-worm-boss\.webp\?og=4-1"/);
  assert.match(out, /Dune Worm Boss — Jze Minecraft thumbnail portfolio showcase/);
  assert.match(out, /"url": "https:\/\/example\.com\/thumbnails\/dune-worm-boss\.webp\?og=4-1"/);
  assert.match(out, /"image": "https:\/\/example\.com\/thumbnails\/dune-worm-boss\.webp\?og=4-1"/);
});

test('computeMasonryColumnCount caps desktop edits grid at 3 columns (3 rows for 8 videos)', async () => {
  const scriptPath = path.join(ROOT_DIR, 'script.js');
  let portfolioModule = require(scriptPath);
  if (typeof portfolioModule?.computeMasonryColumnCount !== 'function') {
    const code = await fs.readFile(scriptPath, 'utf8');
    const cjsModule = { exports: {} };
    vm.runInNewContext(
      code,
      {
        module: cjsModule,
        exports: cjsModule.exports,
        console,
        setTimeout,
        clearTimeout,
        URL,
      },
      { filename: scriptPath }
    );
    portfolioModule = cjsModule.exports;
  }
  assert.equal(portfolioModule.computeMasonryColumnCount(1440, 8), 3);
  assert.equal(portfolioModule.computeMasonryColumnCount(1440, 4), 3);
  assert.equal(portfolioModule.computeMasonryColumnCount(1440, 12), 3);
  assert.equal(portfolioModule.computeMasonryColumnCount(900, 8), 2);
  assert.equal(portfolioModule.computeMasonryColumnCount(390, 8), 1);
});
