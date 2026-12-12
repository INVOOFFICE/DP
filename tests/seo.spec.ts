import { test, expect } from '@playwright/test';

test('homepage has title, description, canonical and robots directive', async ({ page }) => {
  await page.goto('/');
  expect(await page.title()).toBe('DP Services Contact Center');
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.+/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://www.dpservices.eu/');
  await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
});

test('homepage exposes Open Graph and Twitter card metadata', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /.+/);
  await expect(page.locator('meta[property="og:description"]')).toHaveAttribute('content', /.+/);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /https:\/\/www\.dpservices\.eu\/og-default\.jpg/);
  await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute('content', '1200');
  await expect(page.locator('meta[property="og:image:height"]')).toHaveAttribute('content', '630');
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'nl');
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
  await expect(page.locator('meta[name="twitter:url"]')).toHaveAttribute('content', 'https://www.dpservices.eu/');
});

test('multilingual pages declare hreflang alternates and x-default', async ({ page }) => {
  await page.goto('/fr/');
  const hreflangs = page.locator('link[rel="alternate"][hreflang]');
  await expect(hreflangs).toHaveCount(4); // nl, fr, es, x-default
  await expect(page.locator('link[hreflang="fr"]')).toHaveAttribute('href', 'https://www.dpservices.eu/fr/');
  await expect(page.locator('link[hreflang="es"]')).toHaveAttribute('href', 'https://www.dpservices.eu/es/');
  await expect(page.locator('link[hreflang="x-default"]')).toHaveAttribute('href', 'https://www.dpservices.eu/');
});

test('homepage includes Organization, WebSite and FAQPage JSON-LD', async ({ page }) => {
  await page.goto('/');
  const scripts = await page.locator('script[type="application/ld+json"]').allTextContents();
  const merged = scripts.join('\n');
  expect(merged).toContain('"@type":"Organization"');
  expect(merged).toContain('"@type":"WebSite"');
  expect(merged).toContain('"@type":"FAQPage"');
});

test('service page includes Service JSON-LD', async ({ page }) => {
  await page.goto('/receptie-dappel/');
  const scripts = await page.locator('script[type="application/ld+json"]').allTextContents();
  expect(scripts.join('\n')).toContain('"@type":"Service"');
});

test('contact page includes ContactPage JSON-LD', async ({ page }) => {
  await page.goto('/contact-ons/');
  const scripts = await page.locator('script[type="application/ld+json"]').allTextContents();
  expect(scripts.join('\n')).toContain('"@type":"ContactPage"');
});

test('sitemap index and sitemap entries include hreflang alternates', async ({ request }) => {
  const index = await request.get('/sitemap-index.xml');
  expect(index.status()).toBe(200);
  const body = await index.text();
  const match = body.match(/<loc>(?:https:\/\/www\.dpservices\.eu\/)?(sitemap-\d+\.xml)<\/loc>/);
  expect(match).toBeTruthy();
  const sitemap = await request.get(`/${match![1]}`);
  const sitemapBody = await sitemap.text();
  expect(sitemapBody).toContain('hreflang="nl-NL"');
  expect(sitemapBody).toContain('hreflang="fr-FR"');
  expect(sitemapBody).toContain('hreflang="es-ES"');
});

test('robots.txt references the sitemap and disallows /api/', async ({ request }) => {
  const res = await request.get('/robots.txt');
  expect(res.status()).toBe(200);
  const body = await res.text();
  expect(body).toContain('Sitemap: https://www.dpservices.eu/sitemap-index.xml');
  expect(body).toContain('Disallow: /api/');
});

test('every built page has exactly one canonical and one h1', async ({ page }) => {
  for (const path of ['/', '/diensten/', '/fr/services/', '/es/servicios/', '/over/']) {
    await page.goto(path);
    await expect(page.locator('link[rel="canonical"]'), path).toHaveCount(1);
    await expect(page.locator('h1'), path).toHaveCount(1);
  }
});
