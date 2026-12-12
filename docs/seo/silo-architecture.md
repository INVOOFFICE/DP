# SILO Architecture & Internal Linking

## Structure

The site is organized into three language silos (NL root, `/fr/`, `/es/`). Within each
silo, content follows a hub-and-spoke (pillar + cluster) structure:

```
Home
 └─ Diensten/Services (pillar)
     ├─ Réception d'appel (inbound)          ← parent of
     │    ├─ Klantenservice / Service client
     │    ├─ Helpdesk
     │    └─ Televentes inbound
     ├─ Émission d'appel (outbound)          ← parent of
     │    ├─ Televente outbound
     │    ├─ Prise de rendez-vous
     │    ├─ Génération de leads
     │    ├─ Étude de marché
     │    └─ Rétention
     └─ Autres services
          ├─ Email / chat / social media
          ├─ Data entry / backoffice
          ├─ Modération / enrichissement
          ├─ Appeler les débiteurs
          └─ Assistance personnelle
```

## Rules

1. **Every service page links up** to its parent pillar and to the home page via the
   breadcrumb and global navigation.
2. **Siblings interlink** within the same category (the `ServicePage` component already
   lists related services).
3. **Pillar pages link down** to all child services in their category.
4. **Cross-language alternates** are declared in `<head>` via `hreflang` (see
   `international-seo.md`) — they are not crawlable internal links.

## Implementation notes

- Navigation is centralized in `src/data/nav.ts` (`buildNav`) and rendered by
  `src/components/Header.astro` / `Footer.astro`.
- Breadcrumb + Service JSON-LD are emitted per service page in
  `src/pages/[slug].astro` (NL), `src/pages/fr/[service].astro`,
  `src/pages/es/[service].astro`.
- Internal-link integrity is verified by the Playwright test
  `tests/navigation.spec.ts` (`internal nav links do not point to missing pages`) and
  by the Lychee job in CI.

## Known gaps

- Category pages (`/diensten/`, `/fr/services/`, `/es/servicios/`) currently list all
  services; ensure the link anchor text carries the locale keyword (e.g.
  "Réception d'appel" not "receptie-dappel").
- There is no cross-linking from blog posts to service pages yet; a future improvement
  is to link each article to its related service pillar.
