import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { extractClientsFromScript, fetchAllClientStats } from '../lib/youtube-subs.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const SCRIPT_PATH = path.join(ROOT_DIR, 'script.js');
const OUTPUT_PATH = path.join(ROOT_DIR, 'client-subs.json');

async function main() {
  const scriptContent = await fs.readFile(SCRIPT_PATH, 'utf8');
  const clients = extractClientsFromScript(scriptContent);

  let existing = { clients: {} };
  try {
    const raw = await fs.readFile(OUTPUT_PATH, 'utf8');
    existing = JSON.parse(raw);
  } catch {
    // First run
  }

  const live = await fetchAllClientStats(clients);
  const mergedClients = {};

  for (const client of clients) {
    if (live.clients[client.id]) {
      mergedClients[client.id] = live.clients[client.id];
    } else if (existing?.clients?.[client.id]) {
      mergedClients[client.id] = existing.clients[client.id];
    }
  }

  const payload = {
    updatedAt: live.updatedAt,
    clients: mergedClients,
  };

  await fs.writeFile(OUTPUT_PATH, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  console.log(
    `Updated ${Object.keys(mergedClients).length} client subscriber counts in client-subs.json`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
