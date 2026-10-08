#!/usr/bin/env node
/**
 * Image pipeline hook. When derivatives exist, generate AVIF/WebP + srcset widths.
 * Usage: node scripts/optimize-images.mjs [--check]
 * Requires optional dev tooling (sharp) — skipped gracefully if absent to keep deps minimal.
 */
import { existsSync, readdirSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const SRC = "public/images";
let sharp;
try { sharp = (await import("sharp")).default; } catch {
  console.log("[optimize-images] 'sharp' not installed — skipping raster derivatives.");
  console.log("[optimize-images] Install as a DEV-only dependency when real photography is added: npm i -D sharp");
  process.exit(0);
}
const WIDTHS = [480, 768, 1280, 1920];
const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((d) => d.isDirectory() ? walk(join(dir, d.name)) : [join(dir, d.name)]);
for (const file of walk(SRC).filter((f) => /\.(jpe?g|png)$/i.test(f))) {
  const outDir = join(file, "..");
  mkdirSync(outDir, { recursive: true });
  for (const w of WIDTHS) {
    await sharp(file).resize({ width: w, withoutEnlargement: true }).avif({ quality: 55 }).toFile(file.replace(/\.\w+$/, `-${w}.avif`));
    await sharp(file).resize({ width: w, withoutEnlargement: true }).webp({ quality: 65 }).toFile(file.replace(/\.\w+$/, `-${w}.webp`));
  }
  console.log("[optimize-images]", file, "->", WIDTHS.map((w) => `${w}px avif/webp`).join(", "));
}
