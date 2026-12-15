export function parseSubscriberCountText(raw) {
  if (typeof raw !== 'string') return null;
  const cleaned = raw.trim();
  if (!cleaned) return null;

  const match = cleaned.match(
    /(\d[\d,]*(?:\.\d+)?)\s*(million|thousand|billion|[kmb])?\s*subscribers?/i
  );
  if (!match) return null;

  const num = Number.parseFloat(match[1].replace(/,/g, ''));
  if (!Number.isFinite(num) || num < 0) return null;

  const unitRaw = (match[2] || '').toLowerCase();
  let multiplier = 1;
  let suffix = '';

  if (unitRaw === 'billion' || unitRaw === 'b') {
    multiplier = 1_000_000_000;
    suffix = 'B';
  } else if (unitRaw === 'million' || unitRaw === 'm') {
    multiplier = 1_000_000;
    suffix = 'M';
  } else if (unitRaw === 'thousand' || unitRaw === 'k') {
    multiplier = 1_000;
    suffix = 'K';
  }

  const count = Math.round(num * multiplier);
  const formattedNumber = formatCompactNumber(num, suffix);
  return {
    count,
    label: `${formattedNumber} Subscribers`,
  };
}

function formatCompactNumber(num, suffix) {
  if (suffix) {
    const rounded = Number(num.toFixed(2));
    return `${rounded}${suffix}`;
  }
  if (num >= 1_000_000_000) return `${Number((num / 1_000_000_000).toFixed(2))}B`;
  if (num >= 1_000_000) return `${Number((num / 1_000_000).toFixed(2))}M`;
  if (num >= 1_000) return `${Number((num / 1_000).toFixed(2))}K`;
  return String(Math.round(num));
}

export function extractSubscriberStatsFromHtml(html) {
  if (typeof html !== 'string' || !html) return null;

  const initialDataMatch = html.match(/var ytInitialData = (\{.*?\});<\/script>/);
  if (initialDataMatch) {
    try {
      const data = JSON.parse(initialDataMatch[1]);
      const rows =
        data?.header?.pageHeaderRenderer?.content?.pageHeaderViewModel?.metadata
          ?.contentMetadataViewModel?.metadataRows || [];

      for (const row of rows) {
        const parts = Array.isArray(row?.metadataParts) ? row.metadataParts : [];
        for (const part of parts) {
          const candidates = [part?.accessibilityLabel, part?.text?.content];
          for (const candidate of candidates) {
            const parsed = parseSubscriberCountText(candidate);
            if (parsed) return parsed;
          }
        }
      }

      const legacySubText =
        data?.header?.c4TabbedHeaderRenderer?.subscriberCountText?.accessibility
          ?.accessibilityData?.label ||
        data?.header?.c4TabbedHeaderRenderer?.subscriberCountText?.simpleText;
      const legacyParsed = parseSubscriberCountText(legacySubText);
      if (legacyParsed) return legacyParsed;
    } catch {
      // Fall through to regex fallback
    }
  }

  const fallbackMatch = html.match(
    /"accessibilityLabel"\s*:\s*"([^"]*?\bsubscribers?\b[^"]*)"/i
  );
  if (fallbackMatch) {
    const parsed = parseSubscriberCountText(fallbackMatch[1]);
    if (parsed) return parsed;
  }

  const legacyFallback = html.match(
    /"subscriberCountText"\s*:\s*\{[^}]*?"simpleText"\s*:\s*"([^"]+)"/i
  );
  if (legacyFallback) {
    const parsed = parseSubscriberCountText(legacyFallback[1]);
    if (parsed) return parsed;
  }

  return null;
}

export function extractClientsFromScript(scriptContent) {
  if (typeof scriptContent !== 'string' || !scriptContent) return [];
  const blockMatches = [
    scriptContent.match(/const CLIENT_PROFILE_ITEMS = \[([\s\S]*?)\];/),
    scriptContent.match(/const EDITS_CLIENT_ITEMS = \[([\s\S]*?)\];/),
  ].filter(Boolean);

  const byId = new Map();
  const entryRegex =
    /\{\s*id:\s*'([^']+)'[\s\S]*?name:\s*'([^']+)'[\s\S]*?handle:\s*'([^']+)'[\s\S]*?subscribers:\s*'([^']+)'[\s\S]*?url:\s*'([^']+)'/g;

  for (const block of blockMatches) {
    let match;
    while ((match = entryRegex.exec(block[1])) !== null) {
      const [, id, name, handle, subscribers, url] = match;
      if (!byId.has(id)) {
        byId.set(id, { id, name, handle, subscribers, url });
      }
    }
  }

  return Array.from(byId.values());
}

export async function fetchChannelSubscriberStats(
  url,
  fetchImpl = globalThis.fetch,
  timeoutMs = 8000
) {
  if (typeof url !== 'string' || !url.startsWith('http')) return null;

  const controller = typeof AbortController === 'function' ? new AbortController() : null;
  const timerId = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;

  try {
    const res = await fetchImpl(url, {
      signal: controller ? controller.signal : undefined,
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
        'Accept-Language': 'en-US,en;q=0.9',
      },
    });
    if (!res.ok) return null;
    const html = await res.text();
    return extractSubscriberStatsFromHtml(html);
  } catch {
    return null;
  } finally {
    if (timerId !== null) clearTimeout(timerId);
  }
}

export async function fetchAllClientStats(
  clients,
  fetchImpl = globalThis.fetch,
  timeoutMs = 8000
) {
  const urlCache = new Map();
  const uniqueUrls = Array.from(new Set(clients.map((c) => c.url).filter(Boolean)));

  await Promise.all(
    uniqueUrls.map(async (url) => {
      const stats = await fetchChannelSubscriberStats(url, fetchImpl, timeoutMs);
      if (stats) {
        urlCache.set(url, stats);
      }
    })
  );

  const results = {};
  for (const client of clients) {
    const live = urlCache.get(client.url);
    if (live) {
      results[client.id] = {
        subscribers: live.label,
        count: live.count,
        url: client.url,
      };
    }
  }

  return {
    updatedAt: new Date().toISOString(),
    clients: results,
  };
}
