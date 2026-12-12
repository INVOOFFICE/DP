import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const map = JSON.parse(readFileSync(resolve(process.cwd(), 'MIGRATION_MAP.json'), 'utf8'));
const entries: { oldUrl: string; newUrl: string; status: string }[] = map.entries;
const redirects: Record<string, string> = map.redirects;

test('all migrated legacy URLs resolve with HTTP 200', async ({ request }) => {
  const migrated = entries.filter((e) => e.status === '200');
  expect(migrated.length).toBeGreaterThan(0);
  for (const entry of migrated) {
    const res = await request.get(entry.oldUrl, { maxRedirects: 0 });
    expect(res.status(), `${entry.oldUrl} should return 200`).toBe(200);
  }
});

test('legacy duplicate URLs are declared as 301 redirects in _redirects', async () => {
  const content = readFileSync(resolve(process.cwd(), 'public', '_redirects'), 'utf8');
  for (const [from, to] of Object.entries(redirects)) {
    expect(content, `missing redirect for ${from}`).toContain(from);
    expect(content, `redirect target missing for ${from}`).toContain(to);
  }
});

test('sitemap and robots are served', async ({ request }) => {
  expect((await request.get('/sitemap-index.xml')).status()).toBe(200);
  expect((await request.get('/robots.txt')).status()).toBe(200);
});

test('404 page is served for unknown routes', async ({ request }) => {
  const res = await request.get('/does-not-exist/');
  expect(res.status()).toBe(404);
});
