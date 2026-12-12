import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
// Legacy site export (not committed). Extract the original WordPress download to
// `_legacy/www.dpservices.eu/` before running this script.
const SRC = path.join(ROOT, '_legacy', 'www.dpservices.eu');

function walk(dir, base = '') {
  let out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out = out.concat(walk(p, base ? `${base}/${e.name}` : e.name));
    else if (e.name === 'index.html') out.push(base);
  }
  return out;
}

const sources = walk(SRC).map((rel) => (rel === '' ? '/' : `/${rel}/`));

// The two NL duplicates point (via canonical) to the root-level pages and become 301s.
const redirects = {
  '/nl/diensten/': '/diensten/',
  '/nl/receptie-dappel/': '/receptie-dappel/',
};

const entries = sources
  .map((oldUrl) => {
    if (redirects[oldUrl]) {
      return { oldUrl, newUrl: redirects[oldUrl], status: '301', type: 'redirect' };
    }
    return { oldUrl, newUrl: oldUrl, status: '200', type: 'migrated' };
  });

// Pages present in the new site but not captured in the download (reconstructed).
const reconstructed = [
  '/fr/contact/',
  '/es/contactenos/',
];

const summary = {
  generatedAt: new Date().toISOString(),
  totalSourcePages: sources.length,
  migrated: entries.filter((e) => e.type === 'migrated').length,
  redirects: entries.filter((e) => e.type === 'redirect').length,
  reconstructed: reconstructed.length,
};

fs.writeFileSync(
  path.join(ROOT, 'MIGRATION_MAP.json'),
  JSON.stringify({ summary, redirects, entries, reconstructed }, null, 2) + '\n',
);
console.log('MIGRATION_MAP.json written:', entries.length, 'entries');
