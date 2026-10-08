import type { SiteConfig } from "../types";
import { siteConfig as baseDemoConfigResolved } from "./site";
import { northstarConfig } from "./clients/northstar";
import { ridgelineConfig } from "./clients/ridgeline";

/**
 * ACTIVE CLIENT RESOLUTION (Phase 5B/5U).
 * Vite inlines import.meta.env at build time — no runtime cost, no bundle bloat.
 *   npm run build                 -> flagship demo (NorthStar)
 *   VITE_CLIENT=ridgeline ...     -> second rebrand test client
 *   VITE_CLIENT=base              -> neutral JobBooked Demo Co. config
 * Switching clients is a configuration/env change only. Components never know.
 */
const registry: Record<string, () => SiteConfig> = {
  northstar: () => northstarConfig,
  ridgeline: () => ridgelineConfig,
  base: () => baseDemoConfigResolved,
};

const key = (import.meta.env.VITE_CLIENT ?? "northstar") as string;
const factory = registry[key] ?? registry.northstar;

export const activeClientKey = registry[key] ? key : "northstar";
export const siteConfig: SiteConfig = factory();
