import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  extractShopProductsFromConfig,
  extractShopLegacyRatingsFromConfig,
  extractShopLegacyReviewsFromConfig,
  fetchAllGumroadShopData,
} from '../lib/gumroad-reviews.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const CONFIG_PATH = path.join(ROOT_DIR, 'config.js');
const OUTPUT_PATH = path.join(ROOT_DIR, 'shop-reviews.json');

async function main() {
  const configContent = await fs.readFile(CONFIG_PATH, 'utf8');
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

  if (!live || !live.gfxPack || live.reviewStats.totalReviews <= 0) {
    throw new Error('Failed to fetch live Gumroad review data.');
  }

  await fs.writeFile(OUTPUT_PATH, JSON.stringify(live, null, 2) + '\n', 'utf8');
  console.log(
    `Updated shop-reviews.json (${live.reviewStats.totalReviews} verified reviews across ${live.reviewStats.totalProductsRated} rated products, ${live.reviews.length} written quotes)`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
