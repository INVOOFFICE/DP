# DP Services Contact Center — Website

Corporate website for **DP Services Contact Center**, an offshore call-center / BPO
provider based in Tangier (Morocco) serving the Dutch, Belgian, French and Spanish markets.

Rebuilt from the legacy WordPress site as a **static, multilingual (NL/FR/ES) site** using
[Astro](https://astro.build), TypeScript and Tailwind CSS, ready for **Cloudflare Pages**.

---

## Stack

- **Astro** (static output) + **TypeScript**
- **Tailwind CSS v4** (via `@tailwindcss/vite`)
- **@lucide/astro** icons
- Self-hosted fonts (`@fontsource-variable/inter` + `@fontsource-variable/sora`)
- **sharp** for image optimization (build time)
- **Playwright** for end-to-end tests
- **Cloudflare Pages Functions** for the contact form

---

## Getting started

### Prerequisites

- Node.js **22 LTS** or newer (tested on 24)
- npm 9+

### Install

```bash
npm install      # first time / after package.json changes
npm ci           # clean, reproducible install (used by CI)
```

### Local development

```bash
npm run dev
```

The site runs at `http://localhost:4321`.

### Type-check

```bash
npm run check
```

### Build

```bash
npm run build
```

Output goes to `dist/`.

### Preview the production build

```bash
npm run preview
```

### Tests

```bash
npx playwright install chromium
npm run test
```

### Full validation (pre-deploy / CI)

```bash
npm ci
npm run check    # 0 errors, 0 warnings expected
npm run build    # 79 pages expected
npm run test     # 35+ tests expected
```

---

## Project structure

```
src/
  assets/            # optimized source images (brand, photos, clients, blog)
  components/        # reusable Astro components (Header, Footer, Seo, etc.)
  data/              # centralized content (services, pages, blog, nav, vacatures, site)
  i18n/              # UI translation strings (nl / fr / es)
  layouts/           # Base layout (html skeleton, header, footer)
  lib/               # helpers (JSON-LD, etc.)
  pages/             # routes — root = NL, /fr/ = French, /es/ = Spanish
  styles/            # global.css (Tailwind + design tokens)
public/              # static files (robots.txt, _redirects, _headers, favicon)
functions/           # Cloudflare Pages Functions (contact form API)
scripts/             # build/asset utilities
tests/               # Playwright tests
MIGRATION_MAP.json   # old URL → new URL correspondence
```

---

## Editing content

All content is centralized in `src/data/`:

| File | Purpose |
| --- | --- |
| `src/data/site.ts` | Company name, contact details, social links, locales |
| `src/data/nav.ts` | Navigation menus per language |
| `src/data/services.ts` | The full service catalog (per-language slug, title, content) |
| `src/data/pages.ts` | About/approach/personnel/resources/outsourcing content, values, FAQ |
| `src/data/blog.ts` | News articles |
| `src/data/vacatures.ts` | Job openings |
| `src/i18n/ui.ts` | UI strings (buttons, labels, form texts) per language |

### Adding a page

1. Create an `.astro` file in `src/pages/` (NL), `src/pages/fr/` or `src/pages/es/`.
2. Use the `Base` layout and pass SEO metadata (`title`, `description`, `canonicalPath`, `alternates`).
3. Add the page to `src/data/nav.ts` if it should appear in the menu.

### Managing languages

- The default language is **NL** (served from the site root `/`).
- **French** lives under `/fr/`, **Spanish** under `/es/`.
- Each page declares its `alternates` (hreflang) so the language switcher can link to
  the equivalent page in the other languages.
- UI strings are added to `src/i18n/ui.ts` under the `nl`, `fr` and `es` keys.

### Editing images

- Source images live in `src/assets/` and are optimized automatically by Astro at build time.
- Replace a file with the same name, or update the import in the component/page.
- Regenerate derived assets (logos, favicon) with:

```bash
node scripts/prepare-assets.mjs
```

---

## SEO

SEO is centralized and multilingual (NL/FR/ES):

- **Meta** — `src/components/Seo.astro` emits `<title>`, description, canonical,
  hreflang alternates + `x-default`, Open Graph (with image dimensions) and Twitter
  card metadata, plus JSON-LD.
- **Structured data** — `src/lib/jsonld.ts` provides `Organization` (with `@id`,
  `contactPoint`, `areaServed`, `sameAs`), `WebSite`, `FAQPage`, `Service`,
  `ContactPage`, `BreadcrumbList` and `Article`. Wired per page.
- **Sitemap** — `@astrojs/sitemap` (see `astro.config.mjs`) with `i18n` hreflang
  alternates. Excludes `/404`.
- **Robots / headers** — `public/robots.txt` and `public/_headers` (CSP, security).
- **Redirects** — `public/_redirects` (legacy URL 301s).
- **Audit docs** — `docs/seo/` (keyword map, silo architecture, international SEO, schema)
  and `FINAL_SEO_REPORT.md`.

### UTF-8 rules

- All source is **UTF-8 without BOM** and uses typographic characters where appropriate
  (e.g. `’`, `é`, `—`). Do not run global encoding "fixes" (`ftfy`, etc.) and do not
  convert typographic apostrophes to ASCII — that breaks single-quoted TS/Astro strings.
- `tests/encoding.spec.ts` guards against mojibake markers and BOMs.

---

## Contact form

The contact form (NL/FR/ES) posts to the Cloudflare Pages Function `POST /api/contact`
(`functions/api/contact.ts`). The function validates the request server-side, verifies
Cloudflare Turnstile, then forwards the submission to Google Apps Script (Google Sheets).
The browser never calls Google Apps Script directly.

### Required server variables

| Variable | Description |
| --- | --- |
| `GAS_CONTACT_URL` | Google Apps Script Web App URL (server-side only) |
| `GAS_CONTACT_SECRET` | Shared secret sent as `apiSecret` to GAS (server-side only) |
| `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile secret key (server-side verification) |

### Optional variables

| Variable | Description |
| --- | --- |
| `PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare Turnstile site key (public, used by frontend) |
| `RESEND_API_KEY` | Optional Resend API key for notification email (best-effort, after GAS success) |
| `CONTACT_TO_EMAIL` | Notification recipient (e.g. `info@dpservices.eu`) |
| `CONTACT_FROM_EMAIL` | Notification sender address |
| `CONTACT_ALLOWED_ORIGIN` | Comma-separated allowed origins for `/api/contact` CORS/origin check |

### Local test configuration

1. Copy `.dev.vars.example` to `.dev.vars` (for Cloudflare Pages local dev) and fill secrets.
2. Copy `.env.example` to `.env` for Astro/public values if needed.
3. Run the site/API locally with a Cloudflare Pages-compatible dev flow (the Pages Function needs
   Cloudflare env bindings). For frontend-only checks, `npm run dev` still works but `/api/contact`
   will not execute the Pages Function.

`.dev.vars` is gitignored; never commit secrets.

### Cloudflare Pages configuration

In **Cloudflare Dashboard -> Pages -> your project -> Settings -> Environment variables**,
add the variables for **Production** (and Preview if needed):

- `GAS_CONTACT_URL` = the deployed Google Apps Script Web App URL
- `GAS_CONTACT_SECRET` = the shared secret (same value as `API_SECRET` in the Apps Script)
- `TURNSTILE_SECRET_KEY` = Turnstile secret key
- `PUBLIC_TURNSTILE_SITE_KEY` = Turnstile site key
- `CONTACT_ALLOWED_ORIGIN` = `https://www.dpservices.eu` (add preview domains only if required)
- Optional email notification: `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`

After saving variables, redeploy the Pages project so Functions receive the new values.

### API payload sent to Google Apps Script

The Pages Function sends this JSON structure to GAS:

```json
{
  "apiSecret": "SECRET_CLOUDFLARE",
  "requestId": "UUID_UNIQUE",
  "name": "",
  "company": "",
  "email": "",
  "phone": "",
  "subject": "",
  "message": "",
  "language": "fr",
  "source": "/fr/contact/"
}
```

Notes:
- `name`, `email`, `message`, `language`, `requestId` are required.
- `language` must be `fr`, `nl`, or `es`.
- The function verifies Turnstile server-side, applies rate limiting and input validation/size limits.
- GAS redirects to `script.googleusercontent.com` are followed without retransmitting the secret.
- The JSON response body is verified; HTTP 200 is not treated as success unless it contains `ok: true` and the matching `id`.
- The frontend shows success only when the API confirms `ok: true` with the same `requestId`.

---

## Deployment to Cloudflare Pages

1. Push the repository to GitHub (`main` branch).
2. In the Cloudflare dashboard, create a new **Pages** project and connect the GitHub repo.
3. Use these build settings:
   - **Framework preset**: Astro
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Node.js version**: `22` (or newer LTS)
4. Add the environment variables from `.env.example`.
5. Deploy.

The `public/_redirects` file defines permanent 301 redirects (legacy duplicate URLs), and
`public/_headers` sets the security headers. Both are applied automatically by Cloudflare Pages.

> **Preview indexation:** Cloudflare Pages `*.pages.dev` preview deployments are not
> served with a `noindex` by default. To prevent preview URLs from being indexed, add a
> `_headers` rule for preview environments (e.g. a separate `_headers` under a preview
> branch or a Cloudflare Transform Rule adding `X-Robots-Tag: noindex` on `*.pages.dev`).
> See `PRE_DEPLOYMENT_CHECKLIST.md`.

### Connecting the domain www.dpservices.eu

1. In the Cloudflare Pages project, go to **Custom domains**.
2. Add `dpservices.eu` and `www.dpservices.eu`.
3. Follow the DNS instructions to point the domain to Cloudflare (or verify ownership).

---

## Security

- `public/_headers` sets `Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options`,
  `Referrer-Policy` and `Permissions-Policy`.
- The contact form uses a honeypot + Cloudflare Turnstile + server-side validation.
- Run `npm audit` to review dependencies.

## License

All rights reserved — DP Services Contact Center.
