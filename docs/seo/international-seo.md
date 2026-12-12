# International SEO (hreflang / canonical)

## Locale structure

| Locale | hreflang | URL prefix | Example |
|---|---|---|---|
| NL | `nl` | (root) | `/diensten/` |
| FR | `fr` | `/fr/` | `/fr/services/` |
| ES | `es` | `/es/` | `/es/servicios/` |

Configuration lives in `src/data/site.ts` (`locales`, `localeMeta`).

## hreflang

- Each page declares its alternates via the `alternates` prop passed to `Base` →
  `Seo` (`src/components/Seo.astro`).
- For every page, `<link rel="alternate" hreflang="nl|fr|es">` plus
  `hreflang="x-default"` are emitted.
- `x-default` points to the NL (root) version.
- The XML sitemap also carries `xhtml:link` hreflang alternates for the three
  homepages (added via `astro.config.mjs` `sitemap.i18n`). Full per-page hreflang is
  delivered in the HTML head because slugs differ per locale.

## Canonical

- `canonicalPath` is set per page and rendered as an absolute `link rel="canonical"`
  (`https://www.dpservices.eu/...`).
- There is exactly one canonical per page (enforced by `tests/seo.spec.ts`).

## Rules for new pages

1. Add the page for all three locales (or explicitly set the missing locale to `null`).
2. Pass `canonicalPath` and `alternates` to `Base`.
3. Add UI strings to `src/i18n/ui.ts`.
4. Ensure the `lang` attribute (`<html lang="...">`) matches the locale.

## Verification

- `tests/seo.spec.ts` asserts hreflang alternates and `x-default` on `/fr/`.
- `tests/navigation.spec.ts` asserts the `lang` attribute per locale.
