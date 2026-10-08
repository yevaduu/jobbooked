# JOBBOOKED

**Get found. Get trusted. Get booked.**

JobBooked is a premium, conversion-first website product for local home-service businesses (HVAC, Plumbing; architecture supports Electrical, Roofing and other trades through configuration + content packs).

## Stack
Vite · React · TypeScript · Tailwind CSS · react-router-dom · zod. No UI kit, no animation library, minimal JS payload.

## Setup
```bash
npm install
npm run dev            # development server
npm run build          # typecheck + vite build + sitemap + verify-build
npm run preview        # serve the production dist
```

## Scripts
| Command | Purpose |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Production build (tsc → vite → sitemap → verify-build) |
| `npm run typecheck` | Strict TypeScript check |
| `npm test` | Vitest unit tests |
| `npm run validate-config` | Zod validation of all client configs |
| `npm run verify-build` | Asset/brand/claim-safety/zip-artifact checks on dist |
| `npm run test:e2e` | Playwright visual matrix (Python, see e2e/) |

## Configuration architecture
All business data lives in typed, Zod-validated config — never in components:
- `src/config/schema.ts` — BusinessConfig, BrandConfig, IndustryConfig, ServiceConfig, ServiceAreaConfig, TrustConfig, SEOConfig, BookingConfig, QuoteConfig, AnalyticsConfig, MediaConfig, FeatureFlags, DemoRequestConfig
- `src/config/site.ts` — base/default config
- `src/config/clients/northstar.ts`, `ridgeline.ts` — demo client packs
- `src/config/active.ts` — selects client via `VITE_CLIENT` env at build time
- `src/config/industries/{hvac,plumbing}/` — industry packs (services, FAQ, terminology)

Switch clients with zero component edits: `VITE_CLIENT=ridgeline npm run build`.

## Theming / branding
Design tokens: `config/design-tokens/tokens.json` (source of truth) → `scripts/generate-tokens.mjs` → `src/styles/theme.css` → Tailwind preset. Colors, radius, spacing are token-driven; per-client theme overrides live in `BrandConfig`.

## Adding services / areas
Add entries to the industry pack (`src/config/industries/<pack>/`) or client config. Slugs must be unique; pages `/services/:slug` and `/service-areas/:slug` generate from config automatically.

## Claim safety
Sensitive claims require `{ verified, source, isDemo }` metadata. Unverified ratings/licenses/response-times cannot render as fact; demo mode visibly labels fictional data. Enforced by `verify-build` claim scan + unit tests.

## Media system
18-slot responsive media registry (`src/config/media.ts`): desktop/tablet/mobile/thumb + alt/caption/focalPoint/isDemo. Replace imagery by editing config paths under `public/images/` — no component changes. Interim artwork is bundle design art, explicitly labeled demo. Photorealistic swap-in prompts: `docs/media-prompts/` + `JOBBOOKED-BUNDLE/ai-image-prompts/`.

## Integrations (adapter pattern)
`BookingProvider` / `LeadProvider` / `AnalyticsProvider` / `FileUploader` interfaces in `src/lib/`. Demo implementations only; future adapters (ServiceTitan, Housecall Pro, CRM webhooks) plug in without UI changes. Never expose API keys client-side; lead posts go through `VITE_LEAD_ENDPOINT` proxy.

## SEO
Route metadata, canonical/OG/Twitter tags, robots.txt, absolute sitemap.xml from `PUBLIC_SITE_URL`, JSON-LD (LocalBusiness/Service/FAQPage/BreadcrumbList) emitted only from verified config — no fabricated aggregate ratings.

## Deployment
Static hosting with SPA rewrites. See `docs/deployment.md` (Vercel, Netlify, Cloudflare Pages, GitHub Pages, Nginx). Set `PUBLIC_SITE_URL` and `VITE_CLIENT` per client.

## Docs
`docs/deployment.md` · `docs/client-onboarding*` workflow docs · `JOBBOOKED-BUNDLE/docs/` (brand guide, components, site map, claim checklist, frontend notes).
