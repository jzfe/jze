import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  extractShopProductsFromConfig,
  extractShopLegacyRatingsFromConfig,
  extractShopLegacyReviewsFromConfig,
  parseGumroadInertiaProduct,
  computeAggregatedReviewStats,
  normalizeGumroadReview,
  fetchAllGumroadShopData,
} from './gumroad-reviews.mjs';

test('extractShopProductsFromConfig extracts Ultimate Jz and all 20 templates from config.js', () => {
  const configPath = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../config.js');
  const configContent = fs.readFileSync(configPath, 'utf8');
  const products = extractShopProductsFromConfig(configContent);

  assert.equal(products.length, 21);
  assert.deepEqual(products[0], {
    id: 'ultimate-jz',
    title: 'Ultimate Jz',
    url: 'https://jze.gumroad.com/l/dmpcz',
    isGfxPack: true,
  });
  assert.ok(products.some((p) => p.id === 'shapeshift' && p.url === 'https://jze.gumroad.com/l/kkgmw'));
});

test('parseGumroadInertiaProduct decodes data-page product ratings', () => {
  const payload = {
    props: {
      product: {
        id: '499fd7FOnwXQNaGpaSloRg==',
        permalink: 'dmpcz',
        name: 'Ultimate Jz',
        ratings: {
          count: 16,
          average: 4.9,
          percentages: [0, 0, 0, 6, 94],
        },
      },
    },
  };
  const encoded = JSON.stringify(payload).replace(/"/g, '&quot;');
  const html = `<html><body><div id="app" data-page="${encoded}"></div></body></html>`;

  const parsed = parseGumroadInertiaProduct(html);
  assert.deepEqual(parsed, {
    productId: '499fd7FOnwXQNaGpaSloRg==',
    permalink: 'dmpcz',
    name: 'Ultimate Jz',
    ratingCount: 16,
    ratingAverage: 4.9,
    percentages: [0, 0, 0, 6, 94],
  });
});

test('computeAggregatedReviewStats weights totals, averages, and star breakdowns accurately', () => {
  const stats = computeAggregatedReviewStats([
    {
      id: 'ultimate-jz',
      title: 'Ultimate Jz',
      ratingAverage: 4.9,
      ratingCount: 15,
      percentages: [0, 0, 0, 7, 93],
    },
    {
      id: 'shapeshift',
      title: 'Shapeshift',
      ratingAverage: 5,
      ratingCount: 1,
      percentages: [0, 0, 0, 0, 100],
    },
  ]);

  assert.equal(stats.totalReviews, 16);
  assert.equal(stats.totalProductsRated, 2);
  assert.equal(stats.averageRating, 4.9);
  assert.deepEqual(stats.breakdown, [
    { stars: 5, percent: 93 },
    { stars: 4, percent: 7 },
    { stars: 3, percent: 0 },
    { stars: 2, percent: 0 },
    { stars: 1, percent: 0 },
  ]);
});

test('normalizeGumroadReview skips blank reviews and normalizes Anonymous buyers', () => {
  assert.equal(normalizeGumroadReview({ id: '1', message: '   ', rating: 5 }, 'Ultimate Jz'), null);

  const normalized = normalizeGumroadReview(
    {
      id: 'abc',
      rating: 4,
      message: 'good stuff\n\n🔥🔥',
      rater: { name: 'Anonymous' },
      created_at: '2026-12-24T18:58:23Z',
    },
    'Ultimate Jz'
  );

  assert.deepEqual(normalized, {
    id: 'abc',
    author: 'Verified Buyer',
    stars: 4,
    product: 'Ultimate Jz',
    platform: 'Gumroad',
    quote: 'good stuff 🔥🔥',
    createdAt: '2026-12-24T18:58:23Z',
  });
});

test('fetchAllGumroadShopData fetches product pages and paginated reviews sorted newest-first', async () => {
  const makeHtml = (product) => {
    const encoded = JSON.stringify({ props: { product } }).replace(/"/g, '&quot;');
    return `<html><body><div data-page="${encoded}"></div></body></html>`;
  };

  const mockFetch = async (url) => {
    if (url === 'https://jze.gumroad.com/l/dmpcz') {
      return {
        ok: true,
        text: async () =>
          makeHtml({
            id: 'prod-1',
            permalink: 'dmpcz',
            name: 'Ultimate Jz',
            ratings: { count: 2, average: 5, percentages: [0, 0, 0, 0, 100] },
          }),
      };
    }
    if (url === 'https://jze.gumroad.com/l/kkgmw') {
      return {
        ok: true,
        text: async () =>
          makeHtml({
            id: 'prod-2',
            permalink: 'kkgmw',
            name: 'Shapeshift',
            ratings: { count: 1, average: 5, percentages: [0, 0, 0, 0, 100] },
          }),
      };
    }
    if (url.includes('product_id=prod-1')) {
      return {
        ok: true,
        json: async () => ({
          pagination: { pages: 1, page: 1 },
          reviews: [
            {
              id: 'r-old',
              rating: 5,
              message: 'Older review',
              rater: { name: 'timesquare' },
              created_at: '2025-07-13T14:16:21Z',
            },
            {
              id: 'r-new',
              rating: 5,
              message: 'Brand new review!',
              rater: { name: 'Mxlis' },
              created_at: '2026-12-24T18:58:23Z',
            },
          ],
        }),
      };
    }
    if (url.includes('product_id=prod-2')) {
      return {
        ok: true,
        json: async () => ({
          pagination: { pages: 1, page: 1 },
          reviews: [],
        }),
      };
    }
    return { ok: false, status: 404 };
  };

  const result = await fetchAllGumroadShopData(
    [
      { id: 'ultimate-jz', title: 'Ultimate Jz', url: 'https://jze.gumroad.com/l/dmpcz', isGfxPack: true },
      { id: 'shapeshift', title: 'Shapeshift', url: 'https://jze.gumroad.com/l/kkgmw', isGfxPack: false },
    ],
    mockFetch
  );

  assert.deepEqual(result.gfxPack, { rating: 5, ratingCount: 2 });
  assert.equal(result.reviewStats.totalReviews, 3);
  assert.equal(result.reviewStats.totalProductsRated, 2);
  assert.deepEqual(result.templateRatings, {
    shapeshift: { rating: 5, ratingCount: 1 },
  });
  assert.equal(result.reviews.length, 2);
  assert.equal(result.reviews[0].author, 'Mxlis');
  assert.equal(result.reviews[1].author, 'timesquare');
});

test('extractShopLegacyRatingsFromConfig extracts Julio ++ and Julio + ratings from config.js without storefront links', () => {
  const configPath = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../config.js');
  const configContent = fs.readFileSync(configPath, 'utf8');
  const legacyRatings = extractShopLegacyRatingsFromConfig(configContent);
  const legacyReviews = extractShopLegacyReviewsFromConfig(configContent);

  assert.equal(legacyRatings.length, 2);
  assert.deepEqual(legacyRatings[0], {
    id: 'julio-plus-plus',
    title: 'Julio ++',
    ratingAverage: 5,
    ratingCount: 10,
    percentages: [0, 0, 0, 0, 100],
  });
  assert.deepEqual(legacyRatings[1], {
    id: 'julio-plus',
    title: 'Julio +',
    ratingAverage: 5,
    ratingCount: 2,
    percentages: [0, 0, 0, 0, 100],
  });
  assert.equal(legacyReviews.length, 9);
  assert.equal(legacyReviews[0].platform, 'Payhip');
});

test('fetchAllGumroadShopData merges live Gumroad ratings with legacy ratings across 3 rated products', async () => {
  const makeHtml = (product) => {
    const encoded = JSON.stringify({ props: { product } }).replace(/"/g, '&quot;');
    return `<html><body><div data-page="${encoded}"></div></body></html>`;
  };

  const mockFetch = async (url) => {
    if (url === 'https://jze.gumroad.com/l/dmpcz') {
      return {
        ok: true,
        text: async () =>
          makeHtml({
            id: 'prod-1',
            permalink: 'dmpcz',
            name: 'Ultimate Jz',
            ratings: { count: 15, average: 4.9, percentages: [0, 0, 0, 7, 93] },
          }),
      };
    }
    if (url === 'https://jze.gumroad.com/l/kkgmw') {
      return {
        ok: true,
        text: async () =>
          makeHtml({
            id: 'prod-2',
            permalink: 'kkgmw',
            name: 'Shapeshift',
            ratings: { count: 1, average: 5, percentages: [0, 0, 0, 0, 100] },
          }),
      };
    }
    if (url.includes('product_id=')) {
      return { ok: true, json: async () => ({ pagination: { pages: 1 }, reviews: [] }) };
    }
    return { ok: false, status: 404 };
  };

  const result = await fetchAllGumroadShopData(
    [
      { id: 'ultimate-jz', title: 'Ultimate Jz', url: 'https://jze.gumroad.com/l/dmpcz', isGfxPack: true },
      { id: 'shapeshift', title: 'Shapeshift', url: 'https://jze.gumroad.com/l/kkgmw', isGfxPack: false },
    ],
    mockFetch,
    8000,
    [
      { id: 'julio-plus-plus', title: 'Julio ++', ratingAverage: 5, ratingCount: 10, percentages: [0, 0, 0, 0, 100] },
    ]
  );

  assert.equal(result.reviewStats.totalReviews, 26);
  assert.equal(result.reviewStats.totalProductsRated, 3);
  assert.equal(result.reviewStats.averageRating, 4.9);
  assert.deepEqual(result.reviewStats.breakdown, [
    { stars: 5, percent: 96 },
    { stars: 4, percent: 4 },
    { stars: 3, percent: 0 },
    { stars: 2, percent: 0 },
    { stars: 1, percent: 0 },
  ]);
});

test('extractShopLegacyReviewsFromConfig parses Payhip reviews and fetchAllGumroadShopData places them after newer Gumroad reviews', async () => {
  const sampleConfig = `
    shopLegacyReviews: [
      {
        id: "payhip-1",
        author: "Kobe",
        stars: 5,
        product: "Julio ++",
        platform: "Payhip",
        quote: "Clean overlays and fonts",
        createdAt: "2024-02-10T00:00:00Z",
      },
    ],
  `;
  const parsed = extractShopLegacyReviewsFromConfig(sampleConfig);
  assert.equal(parsed.length, 1);
  assert.equal(parsed[0].platform, 'Payhip');

  const makeHtml = (product) => {
    const encoded = JSON.stringify({ props: { product } }).replace(/"/g, '&quot;');
    return `<html><body><div data-page="${encoded}"></div></body></html>`;
  };
  const mockFetch = async (url) => {
    if (url === 'https://jze.gumroad.com/l/dmpcz') {
      return {
        ok: true,
        text: async () =>
          makeHtml({
            id: 'prod-1',
            permalink: 'dmpcz',
            name: 'Ultimate Jz',
            ratings: { count: 1, average: 5, percentages: [0, 0, 0, 0, 100] },
          }),
      };
    }
    if (url.includes('product_id=prod-1')) {
      return {
        ok: true,
        json: async () => ({
          pagination: { pages: 1, page: 1 },
          reviews: [
            {
              id: 'g-1',
              rating: 5,
              message: 'Awesome GFX Pack!',
              rater: { name: 'Mxlis' },
              created_at: '2026-12-24T18:58:23Z',
            },
          ],
        }),
      };
    }
    return { ok: false, status: 404 };
  };

  const result = await fetchAllGumroadShopData(
    [{ id: 'ultimate-jz', title: 'Ultimate Jz', url: 'https://jze.gumroad.com/l/dmpcz', isGfxPack: true }],
    mockFetch,
    8000,
    [],
    parsed
  );
  assert.equal(result.reviews.length, 2);
  assert.equal(result.reviews[0].platform, 'Gumroad');
  assert.equal(result.reviews[1].platform, 'Payhip');
});
