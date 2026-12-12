import { test, expect } from '@playwright/test';

test('homepage renders header, hero and footer', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('header')).toBeVisible();
  await expect(page.locator('footer')).toBeVisible();
});

test('language switcher navigates to French and Spanish homepages', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'nl');

  await page.goto('/fr/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr');

  await page.goto('/es/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
});

test('service page language links are correct', async ({ page }) => {
  await page.goto('/helpdesk-2/');
  const frLink = page.locator('link[hreflang="fr"]').first();
  await expect(frLink).toHaveAttribute('href', 'https://www.dpservices.eu/fr/helpdesk/');
});

test('contact page renders the form', async ({ page }) => {
  await page.goto('/contact-ons/');
  await expect(page.locator('#contact-form')).toBeVisible();
  await expect(page.locator('input[name="name"]')).toBeVisible();
  await expect(page.locator('textarea[name="message"]')).toBeVisible();
});

test('internal nav links do not point to missing pages', async ({ page }) => {
  await page.goto('/');
  const links = await page.locator('a[href^="/"]').evaluateAll((els) =>
    els.map((a) => a.getAttribute('href')).filter((h): h is string => !!h),
  );
  const unique = [...new Set(links)].filter((h) => !h.includes('#'));
  for (const href of unique) {
    const res = await page.request.get(href, { maxRedirects: 5 });
    expect(res.status(), `broken link: ${href}`).toBeLessThan(400);
  }
});
