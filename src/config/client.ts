import { z } from "zod";
import type { SiteConfig } from "../types";
import { siteConfigSchema, validateSiteConfig } from "./schema";

/**
 * Client configuration factory (Phase 5B/5I).
 * One entry point per client: `createClientConfig(<raw>)` validates with Zod and
 * returns a fully-typed SiteConfig. A new client = a new file in src/config/clients/.
 */
export function defineClient(raw: unknown): SiteConfig {
  return validateSiteConfig(raw);
}

/** Re-exported so tools/tests can validate arbitrary JSON without importing schema internals. */
export const configValidator = siteConfigSchema;
export { z };
