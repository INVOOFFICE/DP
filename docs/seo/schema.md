# Schema.org & JSON-LD

Structured data is centralized in `src/lib/jsonld.ts` and rendered by
`src/components/Seo.astro` (via `<script type="application/ld+json">`).

## Entities emitted

| Entity | Helper | Where | `@type` |
|---|---|---|---|
| Organization | `organizationLd` | every page (via Base) | `Organization` |
| WebSite | `websiteLd` | home (`/`) | `WebSite` |
| FAQPage | `faqPageLd` | home NL (`/`) | `FAQPage` |
| Service | `serviceLd` | each service page | `Service` |
| BreadcrumbList | `breadcrumbLd` | service/contact pages | `BreadcrumbList` |
| ContactPage | `contactPageLd` | contact pages | `ContactPage` |
| Article | `articleLd` | blog articles | `Article` |

## Facts used (single source of truth)

All values derive from `src/data/site.ts` (`name`, `url`, `email`, `phone`, `address`,
`socials`, `languages`). The Organization node carries:

- `@id` (`https://www.dpservices.eu/#organization`) so `Service.provider` and
  `ContactPage.about` can reference it by ID.
- `address` (19 Ave Mohammed V, 90000 Tanger, MA).
- `contactPoint` with `availableLanguage` from `site.languages`.
- `areaServed` (`NL`, `BE`, `FR`, `ES`, `GB`).
- `sameAs` (LinkedIn, Facebook, Instagram).

No ratings, reviews, opening hours or other unverified claims are added (see
`AGENTS.md`: "Do not invent commercial claims").

## Wiring

- `src/pages/index.astro` — Organization + WebSite + FAQPage.
- `src/pages/[slug].astro`, `src/pages/fr/[service].astro`,
  `src/pages/es/[service].astro` — Organization + Breadcrumb + Service.
- `src/pages/contact-ons.astro`, `src/pages/fr/contact.astro`,
  `src/pages/es/contactenos.astro` — Organization + Breadcrumb + ContactPage.

## Verification

- `tests/seo.spec.ts` asserts Organization/WebSite/FAQPage on home, Service on a
  service page, and ContactPage on the contact page.
- Validate visually with Google's Rich Results Test after deployment.
