# PRE-DEPLOYMENT CHECKLIST — DP Services Contact Center

Run before pushing to GitHub and deploying to Cloudflare Pages.

## 1. Automated validation (must be green)

```bash
npm ci            # clean install from package-lock.json
npm run check     # expect: 0 errors, 0 warnings
npm run build     # expect: 79 pages
npm run test      # expect: 35+ tests passed
```

Result: **0 errors / 0 warnings / 79 pages / 35 tests**.

## 2. Secrets & security

- [x] No real secret/credential in the repository (no `GAS_CONTACT_URL` deployment URL,
      no `GAS_CONTACT_SECRET`, no `TURNSTILE_SECRET_KEY`, no `RESEND_API_KEY`).
- [x] `.env.example` and `.dev.vars.example` use explicit placeholders.
- [x] `.gitignore` excludes `.env`, `.env.*`, `.dev.vars`, `node_modules/`, `dist/`,
      `test-results/`, `_legacy/`, `_backup/`.
- [ ] `npm audit` reviewed (4 moderate transitive build-time advisories remain; not a
      runtime risk — see FINAL_SEO_REPORT.md).

## 3. Google Apps Script

- Real Web App URL (the “DP Services Contact API”) is configured **manually** in Cloudflare
  after deploy — it is NOT in the repo.
- Cloudflare Pages env vars to set: `GAS_CONTACT_URL` (the `/exec` URL) and
  `GAS_CONTACT_SECRET` (shared secret, sent as `apiSecret` to GAS). Keep both server-side.

## 4. Cloudflare Pages setup

| Setting | Value |
|---|---|
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node.js version | `22` |
| Functions directory | `functions` (contact form) |

Environment variables (Production):

- `GAS_CONTACT_URL`
- `GAS_CONTACT_SECRET`
- `TURNSTILE_SECRET_KEY`
- `PUBLIC_TURNSTILE_SITE_KEY`
- `CONTACT_ALLOWED_ORIGIN` = `https://www.dpservices.eu`
- Optional: `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`

## 5. Preview indexation protection

- Cloudflare `*.pages.dev` preview URLs are not `noindex` by default.
- **Required:** add a Cloudflare Transform Rule (or a preview-specific `_headers`) sending
  `X-Robots-Tag: noindex, nofollow` for `*.pages.dev` so preview builds are not indexed.

## 6. Left to verify on the first CI run

- Lighthouse CI job (`lighthouserc.cjs`, `npx @lhci/cli autorun`) — not run in this
  environment.
- Lychee link-checker job (vs. local `astro preview`) — confirm the preview server is
  reachable from the lychee container and external-link exclusions are sufficient.

## 7. Verify UTF-8 visually (post build)

- Open `/` (NL), `/fr/` (FR), `/es/` (ES) in a browser and check accented characters,
  apostrophes and the Arabic language label render correctly (no mojibake artifacts).
- `tests/encoding.spec.ts` already guards against mojibake markers and BOMs.

## 8. Post-deployment manual operations

- Configure the GAS URL + secret in Cloudflare Pages (Production).
- Add Turnstile site/secret keys.
- Replace any placeholder OG image tagline if marketing prefers different copy.
- Optionally re-run Lighthouse via CI on the live URL.
