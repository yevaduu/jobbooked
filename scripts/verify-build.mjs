#!/usr/bin/env node
/** Production build verification: asset paths, brand purity, no bundle leakage. */
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

const errors = [];
const ok = (m) => console.log("  ✔", m);
const fail = (m) => { errors.push(m); console.log("  ✖", m); };

console.log("[verify-build] checking dist output…");
if (!existsSync("dist/index.html")) fail("dist/index.html missing");
else ok("dist/index.html present");

// 1. No ZIP or bundle tooling inside dist
const distFiles = [];
const walk = (d) => readdirSync(d, { withFileTypes: true }).forEach((e) => {
  const p = join(d, e.name);
  if (e.isDirectory()) walk(p); else distFiles.push(p);
});
if (existsSync("dist")) walk("dist");
if (distFiles.some((f) => f.endsWith(".zip"))) fail("ZIP found inside dist");
else ok("no zip artifacts in dist");

// 2. Brand purity — no unrelated project references anywhere in dist
const forbidden = [/creatorstack/i, /careerforge/i, /nuxova/i];
for (const f of distFiles.filter((x) => /\.(html|js|css|svg|json|txt|xml)$/.test(x))) {
  const content = readFileSync(f, "utf8");
  for (const re of forbidden) if (re.test(content)) fail(`foreign brand "${re}" in ${f}`);
}
ok("brand scan complete (no CreatorStack/CareerForge/Nuxova)");

// 3. index.html references resolve
const html = readFileSync("dist/index.html", "utf8");
const refs = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1]).filter((r) => r.startsWith("/"));
for (const r of refs) {
  const p = join("dist", r);
  if (!existsSync(p)) fail(`broken reference ${r}`);
}
ok(`entry references verified (${refs.length} checked)`);

// 4. Every absolute asset path referenced by app JS must exist in dist
const assetRefs = new Set();
for (const f of distFiles.filter((x) => /\.js$/.test(x))) {
  const c = readFileSync(f, "utf8");
  for (const m of c.matchAll(/"(\/(?:images|icons|patterns)\/[^"$]*?\.(?:svg|png|jpe?g|webp|avif))"/g)) assetRefs.add(m[1]);
}
// dynamic template refs in Projects.tsx: expand known showcase keys × widths
for (const key of ["exterior-evening", "commercial-interior", "plumbing-shop"]) {
  assetRefs.add(`/images/backgrounds/${key}-800.jpg`);
  assetRefs.add(`/images/backgrounds/${key}-1600.jpg`);
}
let assetChecked = 0;
for (const r of assetRefs) {
  assetChecked++;
  if (!existsSync(join("dist", r))) fail(`broken app asset reference: ${r}`);
}
ok(`app asset references verified (${assetChecked} checked)`);

// 5. Public assets used by the app exist in dist
const must = [
  "dist/favicon.svg",
  "dist/images/hero/home-service-hero.svg",
  "dist/images/open-graph/og-1200x630.jpg",
  "dist/patterns/jobbooked-grid.svg",
  "dist/icons/services/hvac.svg",
  "dist/icons/system/phone.svg",
  "dist/sitemap.xml",
  "dist/robots.txt",
];
for (const m of must) if (!existsSync(m)) fail(`missing ${m}`); 
ok("required public assets present");

if (errors.length) { console.error(`[verify-build] FAILED with ${errors.length} error(s)`); process.exit(1); }
console.log("[verify-build] PASS");
