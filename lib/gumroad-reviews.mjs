const DEFAULT_USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';

function decodeHtmlEntities(str) {
  return String(str || '')
    .replace(/&quot;/g, '"')
    .replace(/&#34;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/gi, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

export function extractShopProductsFromConfig(configContent) {
  if (typeof configContent !== 'string' || !configContent) return [];

  const products = [];
  const seenIds = new Set();

  const gfxMatch = configContent.match(/shopGfxPack\s*:\s*\{([\s\S]*?)\n\s*\},/);
  if (gfxMatch) {
    const block = gfxMatch[1];
    const id = (/id\s*:\s*["']([^"']+)["']/.exec(block) || [])[1] || 'ultimate-jz';
    const title = (/title\s*:\s*["']([^"']+)["']/.exec(block) || [])[1] || 'Ultimate Jz';
    const url = (/url\s*:\s*["'](https:\/\/[^"']*gumroad\.com\/l\/[^"']+)["']/i.exec(block) || [])[1];
    if (url && !seenIds.has(id)) {
      seenIds.add(id);
      products.push({ id, title, url, isGfxPack: true });
    }
  }

  const tplBlockMatch = configContent.match(/shopTemplates\s*:\s*\[([\s\S]*?)\n\s*\],/);
  if (tplBlockMatch) {
    const entryRegex = /\{[\s\S]*?\}/g;
    let entry;
    while ((entry = entryRegex.exec(tplBlockMatch[1])) !== null) {
      const block = entry[0];
      const id = (/id\s*:\s*["']([^"']+)["']/.exec(block) || [])[1];
      const title = (/title\s*:\s*["']([^"']+)["']/.exec(block) || [])[1];
      const url = (/url\s*:\s*["'](https:\/\/[^"']*gumroad\.com\/l\/[^"']+)["']/i.exec(block) || [])[1];
      if (id && title && url && !seenIds.has(id)) {
        seenIds.add(id);
        products.push({ id, title, url, isGfxPack: false });
      }
    }
  }

  return products;
}

export function extractShopLegacyRatingsFromConfig(configContent) {
  if (typeof configContent !== 'string' || !configContent) return [];

  const ratings = [];
  const seenIds = new Set();
  const blockMatch = configContent.match(/shopLegacyRatings\s*:\s*\[([\s\S]*?)\n\s*\],/);
  if (!blockMatch) return ratings;

  const entryRegex = /\{[\s\S]*?\}/g;
  let entry;
  while ((entry = entryRegex.exec(blockMatch[1])) !== null) {
    const block = entry[0];
    const id = (/id\s*:\s*["']([^"']+)["']/.exec(block) || [])[1];
    const title = (/title\s*:\s*["']([^"']+)["']/.exec(block) || [])[1];
    const ratingMatch = /rating\s*:\s*([0-9]+(?:\.[0-9]+)?)/.exec(block);
    const countMatch = /ratingCount\s*:\s*([0-9]+)/.exec(block);
    const pctMatch = /percentages\s*:\s*\[([^\]]+)\]/.exec(block);

    const ratingCount = countMatch ? Math.round(Number(countMatch[1])) : 0;
    const ratingAverage = ratingMatch ? Number(ratingMatch[1]) : 5;
    let percentages = [0, 0, 0, 0, 100];
    if (pctMatch) {
      const nums = pctMatch[1]
        .split(',')
        .map((n) => Number(n.trim()))
        .filter((n) => Number.isFinite(n) && n >= 0);
      if (nums.length === 5) {
        percentages = nums.map((n) => Math.min(100, n));
      }
    }

    if (id && title && ratingCount > 0 && !seenIds.has(id)) {
      seenIds.add(id);
      ratings.push({
        id,
        title,
        ratingAverage:
          Number.isFinite(ratingAverage) && ratingAverage > 0
            ? Math.round(ratingAverage * 10) / 10
            : 5,
        ratingCount,
        percentages,
      });
    }
  }

  return ratings;
}

export function extractShopLegacyReviewsFromConfig(configContent) {
  if (typeof configContent !== 'string' || !configContent) return [];

  const reviews = [];
  const seenIds = new Set();
  const blockMatch = configContent.match(/shopLegacyReviews\s*:\s*\[([\s\S]*?)\n\s*\],/);
  if (!blockMatch) return reviews;

  const entryRegex = /\{[\s\S]*?\}/g;
  let entry;
  while ((entry = entryRegex.exec(blockMatch[1])) !== null) {
    const block = entry[0];
    const id = (/id\s*:\s*["']([^"']+)["']/.exec(block) || [])[1] || `legacy-rev-${reviews.length + 1}`;
    const author = (/author\s*:\s*["']([^"']+)["']/.exec(block) || [])[1] || 'Verified Buyer';
    const product = (/product\s*:\s*["']([^"']+)["']/.exec(block) || [])[1] || 'Julio ++';
    const platform = (/platform\s*:\s*["']([^"']+)["']/.exec(block) || [])[1] || 'Payhip';
    const quote = (/quote\s*:\s*["']([\s\S]*?)["']\s*(?:,|\n|\})/.exec(block) || [])[1];
    const createdAt = (/createdAt\s*:\s*["']([^"']+)["']/.exec(block) || [])[1] || '';
    const starsMatch = /stars\s*:\s*([0-9]+)/.exec(block);
    const starsNum = starsMatch ? Number(starsMatch[1]) : 5;

    if (quote && quote.trim() && !seenIds.has(id)) {
      seenIds.add(id);
      reviews.push({
        id,
        author: author.trim() || 'Verified Buyer',
        stars: Math.max(1, Math.min(5, Math.round(starsNum || 5))),
        product: product.trim(),
        platform: platform.trim(),
        quote: quote.trim(),
        createdAt: createdAt.trim(),
      });
    }
  }

  return reviews;
}

export function parseGumroadInertiaProduct(html) {
  if (typeof html !== 'string' || !html) return null;
  const pageMatch = html.match(/data-page="([^"]+)"/);
  if (!pageMatch) return null;

  try {
    const data = JSON.parse(decodeHtmlEntities(pageMatch[1]));
    const product = data?.props?.product;
    if (!product || typeof product !== 'object') return null;

    const ratings = product.ratings && typeof product.ratings === 'object' ? product.ratings : {};
    const countNum = Number(ratings.count);
    const avgNum = Number(ratings.average);
    const rawPct = Array.isArray(ratings.percentages) ? ratings.percentages : [0, 0, 0, 0, 0];
    const percentages = [0, 1, 2, 3, 4].map((idx) => {
      const val = Number(rawPct[idx]);
      return Number.isFinite(val) && val >= 0 ? Math.min(100, val) : 0;
    });

    return {
      productId: String(product.id || '').trim(),
      permalink: String(product.permalink || '').trim(),
      name: String(product.name || '').trim(),
      ratingCount: Number.isFinite(countNum) && countNum > 0 ? Math.round(countNum) : 0,
      ratingAverage:
        Number.isFinite(avgNum) && avgNum > 0 ? Math.round(avgNum * 10) / 10 : 0,
      percentages,
    };
  } catch {
    return null;
  }
}

export function computeAggregatedReviewStats(ratedProducts) {
  const valid = Array.isArray(ratedProducts)
    ? ratedProducts.filter((p) => p && Number(p.ratingCount) > 0)
    : [];

  if (valid.length === 0) {
    return {
      averageRating: 0,
      totalReviews: 0,
      totalProductsRated: 0,
      breakdown: [5, 4, 3, 2, 1].map((stars) => ({ stars, percent: 0 })),
    };
  }

  let totalReviews = 0;
  let weightedScoreSum = 0;
  const starCounts = [0, 0, 0, 0, 0]; // index 0 = 1 star, ..., index 4 = 5 star

  for (const prod of valid) {
    const count = Math.round(Number(prod.ratingCount) || 0);
    if (count <= 0) continue;
    totalReviews += count;

    const avg = Number(prod.ratingAverage);
    weightedScoreSum += (Number.isFinite(avg) && avg > 0 ? avg : 5) * count;

    const pcts = Array.isArray(prod.percentages) && prod.percentages.length === 5
      ? prod.percentages
      : [0, 0, 0, 0, 100];

    for (let s = 0; s < 5; s++) {
      const pct = Math.max(0, Number(pcts[s]) || 0);
      starCounts[s] += (pct / 100) * count;
    }
  }

  const averageRating =
    totalReviews > 0 ? Math.round((weightedScoreSum / totalReviews) * 10) / 10 : 0;

  const breakdown = [5, 4, 3, 2, 1].map((stars) => {
    const rawCount = starCounts[stars - 1];
    const percent = totalReviews > 0 ? Math.round((rawCount / totalReviews) * 100) : 0;
    return { stars, percent: Math.max(0, Math.min(100, percent)) };
  });

  return {
    averageRating,
    totalReviews,
    totalProductsRated: valid.length,
    breakdown,
  };
}

export function normalizeGumroadReview(rawReview, productTitle, fallbackIndex = 0) {
  if (!rawReview || typeof rawReview !== 'object') return null;
  const quote = String(rawReview.message || '')
    .replace(/\r\n/g, '\n')
    .replace(/[ \t]*\n[ \t]*/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!quote) return null;

  const rawAuthor = String(rawReview?.rater?.name || '').trim();
  const author =
    !rawAuthor || rawAuthor.toLowerCase() === 'anonymous' ? 'Verified Buyer' : rawAuthor;
  const ratingNum = Number(rawReview.rating);
  const stars = Number.isFinite(ratingNum)
    ? Math.max(1, Math.min(5, Math.round(ratingNum)))
    : 5;

  return {
    id: String(rawReview.id || `gumroad-review-${fallbackIndex + 1}`),
    author,
    stars,
    product: String(productTitle || 'Ultimate Jz').trim(),
    platform: 'Gumroad',
    quote,
    createdAt: typeof rawReview.created_at === 'string' ? rawReview.created_at : '',
  };
}

async function fetchWithTimeout(url, fetchImpl, timeoutMs, acceptHeader) {
  const controller = typeof AbortController === 'function' ? new AbortController() : null;
  const timerId = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
  try {
    const res = await fetchImpl(url, {
      signal: controller ? controller.signal : undefined,
      headers: {
        'User-Agent': DEFAULT_USER_AGENT,
        'Accept-Language': 'en-US,en;q=0.9',
        ...(acceptHeader ? { Accept: acceptHeader } : {}),
      },
    });
    return res;
  } finally {
    if (timerId !== null) clearTimeout(timerId);
  }
}

export async function fetchGumroadProductDetails(
  productUrl,
  fetchImpl = globalThis.fetch,
  timeoutMs = 8000
) {
  if (typeof productUrl !== 'string' || !productUrl.startsWith('http')) return null;
  try {
    const res = await fetchWithTimeout(productUrl, fetchImpl, timeoutMs, 'text/html');
    if (!res.ok) return null;
    const html = await res.text();
    return parseGumroadInertiaProduct(html);
  } catch {
    return null;
  }
}

export async function fetchGumroadProductReviews(
  origin,
  productId,
  productTitle,
  fetchImpl = globalThis.fetch,
  timeoutMs = 8000,
  maxPages = 5
) {
  if (!origin || !productId) return [];
  const collected = [];
  const seenIds = new Set();

  for (let page = 1; page <= maxPages; page++) {
    const endpoint = `${origin.replace(/\/+$/, '')}/product_reviews?product_id=${encodeURIComponent(productId)}&page=${page}`;
    try {
      const res = await fetchWithTimeout(endpoint, fetchImpl, timeoutMs, 'application/json');
      if (!res.ok) break;
      const payload = await res.json();
      const rawList = Array.isArray(payload?.reviews) ? payload.reviews : [];
      for (let i = 0; i < rawList.length; i++) {
        const normalized = normalizeGumroadReview(rawList[i], productTitle, collected.length + i);
        if (normalized && !seenIds.has(normalized.id)) {
          seenIds.add(normalized.id);
          collected.push(normalized);
        }
      }
      const totalPages = Number(payload?.pagination?.pages) || 1;
      if (page >= totalPages) break;
    } catch {
      break;
    }
  }

  return collected;
}

export async function fetchAllGumroadShopData(
  products,
  fetchImpl = globalThis.fetch,
  timeoutMs = 8000,
  legacyRatings = [],
  legacyReviews = []
) {
  const ratedLegacy = Array.isArray(legacyRatings)
    ? legacyRatings
        .filter((p) => p && Number(p.ratingCount) > 0)
        .map((p) => ({
          id: p.id,
          title: p.title,
          ratingCount: Math.round(Number(p.ratingCount)),
          ratingAverage:
            Number.isFinite(Number(p.ratingAverage ?? p.rating)) &&
            Number(p.ratingAverage ?? p.rating) > 0
              ? Number(p.ratingAverage ?? p.rating)
              : 5,
          percentages:
            Array.isArray(p.percentages) && p.percentages.length === 5
              ? p.percentages
              : [0, 0, 0, 0, 100],
        }))
    : [];

  const normalizedLegacyReviews = Array.isArray(legacyReviews)
    ? legacyReviews
        .filter((r) => r && typeof r === 'object' && String(r.quote || '').trim())
        .map((r, idx) => ({
          id: String(r.id || `legacy-rev-${idx + 1}`),
          author: String(r.author || 'Verified Buyer').trim() || 'Verified Buyer',
          stars: Math.max(1, Math.min(5, Math.round(Number(r.stars) || 5))),
          product: String(r.product || 'Julio ++').trim(),
          platform: String(r.platform || 'Payhip').trim() || 'Payhip',
          quote: String(r.quote || '').trim(),
          createdAt: typeof r.createdAt === 'string' ? r.createdAt : '',
        }))
    : [];

  const list = Array.isArray(products) ? products.filter((p) => p && p.url) : [];
  if (list.length === 0) {
    return {
      updatedAt: new Date().toISOString(),
      gfxPack: null,
      reviewStats: computeAggregatedReviewStats(ratedLegacy),
      reviews: normalizedLegacyReviews,
      templateRatings: {},
    };
  }

  const productResults = await Promise.all(
    list.map(async (prod) => {
      const parsed = await fetchGumroadProductDetails(prod.url, fetchImpl, timeoutMs);
      if (!parsed) return null;
      let origin = 'https://jze.gumroad.com';
      try {
        origin = new URL(prod.url).origin;
      } catch {
        // default origin
      }
      return {
        ...prod,
        ...parsed,
        origin,
        title: prod.title || parsed.name,
      };
    })
  );

  const resolvedProducts = productResults.filter(Boolean);
  const ratedProducts = resolvedProducts.filter((p) => p.ratingCount > 0);

  const reviewLists = await Promise.all(
    ratedProducts.map((prod) =>
      fetchGumroadProductReviews(prod.origin, prod.productId, prod.title, fetchImpl, timeoutMs)
    )
  );

  const gumroadReviews = reviewLists
    .flat()
    .sort((a, b) => {
      const ta = Date.parse(a.createdAt || '') || 0;
      const tb = Date.parse(b.createdAt || '') || 0;
      return tb - ta;
    });

  const legacySorted = normalizedLegacyReviews.slice().sort((a, b) => {
    const ta = Date.parse(a.createdAt || '') || 0;
    const tb = Date.parse(b.createdAt || '') || 0;
    return tb - ta;
  });

  const allReviews = [...gumroadReviews, ...legacySorted];

  const gfxProduct = resolvedProducts.find((p) => p.isGfxPack) || null;
  const gfxPack =
    gfxProduct && gfxProduct.ratingCount > 0
      ? {
          rating: gfxProduct.ratingAverage,
          ratingCount: gfxProduct.ratingCount,
        }
      : null;

  const templateRatings = {};
  for (const prod of ratedProducts) {
    if (!prod.isGfxPack) {
      templateRatings[prod.id] = {
        rating: prod.ratingAverage,
        ratingCount: prod.ratingCount,
      };
    }
  }

  return {
    updatedAt: new Date().toISOString(),
    gfxPack,
    reviewStats: computeAggregatedReviewStats([...ratedProducts, ...ratedLegacy]),
    reviews: allReviews,
    templateRatings,
  };
}
