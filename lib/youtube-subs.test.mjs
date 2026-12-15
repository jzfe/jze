import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  parseSubscriberCountText,
  extractSubscriberStatsFromHtml,
  extractClientsFromScript,
} from './youtube-subs.mjs';

test('parseSubscriberCountText handles million, thousand, and raw counts', () => {
  assert.deepEqual(parseSubscriberCountText('5.91 million subscribers, 722 videos'), {
    count: 5910000,
    label: '5.91M Subscribers',
  });
  assert.deepEqual(parseSubscriberCountText('5.33 thousand subscribers, 6 videos'), {
    count: 5330,
    label: '5.33K Subscribers',
  });
  assert.deepEqual(parseSubscriberCountText('3.25 thousand subscribers'), {
    count: 3250,
    label: '3.25K Subscribers',
  });
  assert.deepEqual(parseSubscriberCountText('19 subscribers'), {
    count: 19,
    label: '19 Subscribers',
  });
  assert.deepEqual(parseSubscriberCountText('1,250 subscribers'), {
    count: 1250,
    label: '1.25K Subscribers',
  });
  assert.equal(parseSubscriberCountText('28 videos'), null);
});

test('extractSubscriberStatsFromHtml parses ytInitialData pageHeaderRenderer', () => {
  const payload = {
    header: {
      pageHeaderRenderer: {
        content: {
          pageHeaderViewModel: {
            metadata: {
              contentMetadataViewModel: {
                metadataRows: [
                  {
                    metadataParts: [{ text: { content: '@NeokgMC' } }],
                  },
                  {
                    metadataParts: [
                      {
                        text: { content: '3.25k subscribers' },
                        accessibilityLabel: '3.25 thousand subscribers',
                      },
                      { text: { content: '28 videos' } },
                    ],
                  },
                ],
              },
            },
          },
        },
      },
    },
  };
  const html = `<html><script>var ytInitialData = ${JSON.stringify(payload)};</script></html>`;
  assert.deepEqual(extractSubscriberStatsFromHtml(html), {
    count: 3250,
    label: '3.25K Subscribers',
  });
});

test('extractClientsFromScript finds all clients including weirdguy_xd and neokg', () => {
  const scriptPath = path.resolve(process.cwd(), 'script.js');
  const scriptContent = fs.readFileSync(scriptPath, 'utf8');
  const clients = extractClientsFromScript(scriptContent);
  const ids = clients.map((c) => c.id);

  assert.ok(ids.includes('wisp'));
  assert.ok(ids.includes('weirdguy_xd'));
  assert.ok(ids.includes('neokg'));
  assert.ok(ids.includes('timeski'));
});
