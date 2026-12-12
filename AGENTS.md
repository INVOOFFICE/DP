# AGENTS.md — guidance for agents working on this repository

## Commands

```bash
npm install          # install dependencies
npm run dev          # start the local dev server (http://localhost:4321)
npm run check        # type-check (Astro + TypeScript)
npm run build        # production build → dist/
npm run preview      # serve the production build
npm run test         # run Playwright tests
```

## Rules

- **Static site, no server runtime.** Output is `static`; do not add SSR adapters unless a
  concrete dynamic feature requires them. The only dynamic part is the contact form
  (`functions/api/contact.ts`) running as a Cloudflare Pages Function.
- **Three languages**: NL (root), FR (`/fr/`), ES (`/es/`). Every new page must declare its
  `alternates` (hreflang) in the `Base` layout and add its UI strings to `src/i18n/ui.ts`.
- **Centralize content.** Do not duplicate content across pages; put it in `src/data/`.
- **Do not invent commercial claims.** Only use facts present in the legacy site
  (`MIGRATION_MAP.json` documents provenance). No fabricated statistics or testimonials.
- **Preserve URLs.** The legacy URL structure is preserved; changes require a 301 in
  `public/_redirects` and an entry in `MIGRATION_MAP.json`.
- **Never commit secrets.** `.env` and `.env.*` are gitignored; only `.env.example` is tracked.
- After editing, run `npm run check` and `npm run build` before committing.

## Image handling

Source images live in `src/assets/` and are optimized by Astro at build time (WebP output,
responsive `srcset`). To regenerate derived brand assets, run `node scripts/prepare-assets.mjs`.
That script (and `scripts/generate-migration-map.mjs`) reads the legacy WordPress export from
`_legacy/www.dpservices.eu/` (extract the original archive there; the folder is gitignored).
