# JOBBOOKED — Deployment Guide

The site is a client-side React SPA (Vite). All routes are served from `index.html`,
so every host needs an SPA rewrite: unknown paths fall back to `/index.html`.

Build output: `dist/` (static files, no server runtime required).

## Environment configuration

| Variable | Purpose | Default |
|---|---|---|
| `PUBLIC_SITE_URL` | Absolute base URL used by `scripts/generate-sitemap.mjs` at build time. Set per environment. | Falls back to `seo.siteUrl` in `src/config/site.ts` (demo `.example` placeholder). |

Never hard-code a real production domain into business config; set `PUBLIC_SITE_URL`
in the hosting dashboard instead. Lead endpoints/API keys must only be referenced via
serverless functions or proxied APIs — never bundled into client code.

## Vercel — `vercel.json`
```json
{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
```

## Netlify — `public/_redirects`
```
/*  /index.html  200
```

## Cloudflare Pages
Build command `npm run build`, output `dist`. SPA fallback is automatic
(or add `_redirects` with `/* /index.html 200`). Set `PUBLIC_SITE_URL` in Pages settings → Environment variables.

## GitHub Pages (subpath `/repo-name/`)
Set `base: "/repo-name/"` in `vite.config.ts`, and add a 404 fallback:
copy `dist/index.html` to `dist/404.html`. Deep links then recover on refresh.

## Nginx / static hosts
```nginx
location / {
  try_files $uri $uri/ /index.html;
}
# Static asset caching
location ~* \.(svg|png|jpg|webp|avif|woff2)$ {
  expires 30d; add_header Cache-Control "public, immutable";
}
```

## Post-deploy checklist
1. `curl -s https://your-domain/sitemap.xml` returns absolute URLs for your domain.
2. Refresh any deep route (e.g. `/services/ac-repair`) → 200, not 404.
3. Confirm claim-safety flags for the real client (`verified` fields in `src/config/site.ts`).
4. Replace demo phone/email/address with verified client data before go-live.
