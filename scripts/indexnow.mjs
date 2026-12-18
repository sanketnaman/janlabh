import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// IndexNow submission for Bing and other IndexNow engines.
// Usage:
//   node scripts/indexnow.mjs                 -> submits every URL in out/sitemap.xml
//   node scripts/indexnow.mjs <url> [<url>..] -> submits only these URLs (same host)
//   node scripts/indexnow.mjs --sitemap https://janlabh.in/sitemap.xml

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');
const publicDir = path.join(projectRoot, 'public');

const HOST = 'janlabh.in';
const BASE_URL = `https://${HOST}`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const MAX_URLS_PER_REQUEST = 10000;

function loadKey() {
  const keyFile = fs
    .readdirSync(publicDir)
    .find((name) => /^[a-f0-9]{32}\.txt$/.test(name));
  if (!keyFile) {
    throw new Error('IndexNow key file not found in public/ (expected <32 hex chars>.txt)');
  }
  const key = fs.readFileSync(path.join(publicDir, keyFile), 'utf8').trim();
  const expectedName = `${key}.txt`;
  if (keyFile !== expectedName) {
    throw new Error(`Key file name ${keyFile} does not match its content`);
  }
  return key;
}

function extractLocs(xml) {
  const urls = [];
  const re = /<loc>\s*([^<\s]+)\s*<\/loc>/g;
  let match;
  while ((match = re.exec(xml)) !== null) {
    urls.push(match[1].replace(/&amp;/g, '&'));
  }
  return urls;
}

async function loadSitemapUrls(source) {
  if (/^https?:\/\//i.test(source)) {
    const res = await fetch(source, { headers: { 'User-Agent': 'JanLabh-IndexNow/1.0' } });
    if (!res.ok) throw new Error(`Sitemap fetch failed: HTTP ${res.status} (${source})`);
    return extractLocs(await res.text());
  }
  const filePath = path.resolve(projectRoot, source);
  if (!fs.existsSync(filePath)) {
    throw new Error(`Sitemap not found: ${filePath} (run the build first)`);
  }
  return extractLocs(fs.readFileSync(filePath, 'utf8'));
}

async function submit(batch, key) {
  const body = {
    host: HOST,
    key,
    keyLocation: `${BASE_URL}/${key}.txt`,
    urlList: batch,
  };

  for (let attempt = 1; attempt <= 2; attempt++) {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(body),
    });
    const text = await res.text().catch(() => '');
    if (res.ok) {
      console.log(`IndexNow: submitted ${batch.length} URLs -> HTTP ${res.status}${text ? ` ${text.trim()}` : ''}`);
      return;
    }
    const retryable = res.status === 429 || res.status >= 500;
    if (attempt === 1 && retryable) {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      continue;
    }
    throw new Error(`IndexNow submission failed: HTTP ${res.status} ${text.trim()}`);
  }
}

async function main() {
  const key = loadKey();
  const args = process.argv.slice(2);

  let urls;
  const sitemapFlagIndex = args.indexOf('--sitemap');
  if (sitemapFlagIndex !== -1) {
    const source = args[sitemapFlagIndex + 1];
    if (!source) throw new Error('Missing value for --sitemap');
    urls = await loadSitemapUrls(source);
  } else if (args.length > 0) {
    urls = args;
  } else {
    urls = await loadSitemapUrls('out/sitemap.xml');
  }

  // Deduplicate and keep only URLs that belong to HOST.
  const clean = [...new Set(urls)].filter((raw) => {
    try {
      const u = new URL(raw);
      return u.hostname === HOST || u.hostname === `www.${HOST}`;
    } catch {
      return false;
    }
  });
  const skipped = urls.length - clean.length;
  if (skipped > 0) console.log(`IndexNow: skipped ${skipped} URL(s) not on ${HOST}`);

  if (clean.length === 0) {
    throw new Error('No URLs to submit');
  }

  console.log(`IndexNow: key ${key}, ${clean.length} URL(s) for ${HOST}`);
  for (let i = 0; i < clean.length; i += MAX_URLS_PER_REQUEST) {
    await submit(clean.slice(i, i + MAX_URLS_PER_REQUEST), key);
  }
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
