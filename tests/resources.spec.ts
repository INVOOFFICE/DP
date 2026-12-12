import { test, expect } from '@playwright/test';

const pages = ['/', '/diensten/', '/over/', '/contact-ons/', '/fr/', '/es/', '/vacatures-callcenter/'];

for (const path of pages) {
  test(`no missing resources on ${path}`, async ({ page }) => {
    const failed: string[] = [];
    page.on('response', (res) => {
      if (res.status() >= 400) failed.push(`${res.status()} ${res.url()}`);
    });
    await page.goto(path, { waitUntil: 'networkidle' });
    expect(failed, `missing resources:\n${failed.join('\n')}`).toEqual([]);
  });
}

test('images have explicit dimensions or loading strategy on homepage', async ({ page }) => {
  await page.goto('/');
  const imgs = page.locator('img');
  const count = await imgs.count();
  expect(count).toBeGreaterThan(0);
  for (let i = 0; i < count; i++) {
    const img = imgs.nth(i);
    const hasSize = (await img.getAttribute('width')) !== null || (await img.getAttribute('height')) !== null;
    const hasAlt = (await img.getAttribute('alt')) !== null;
    // Every image must have an alt attribute (even if empty for decorative).
    expect(hasAlt, `img #${i} missing alt`).toBe(true);
    // At least one dimension must be present.
    expect(hasSize, `img #${i} missing dimensions`).toBe(true);
  }
});
