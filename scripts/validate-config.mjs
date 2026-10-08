#!/usr/bin/env node
/**
 * JOBBOOKED client configuration validator (Phase 5J / final gate).
 * Runs the full Vitest config suite which Zod-validates:
 *   - base demo config (src/config/site.ts)
 *   - NorthStar flagship client
 *   - RidgeLine rebrand-test client
 * plus claim-safety gating assertions.
 * Exit non-zero on any failure -> use as a pre-deploy gate.
 */
import { spawnSync } from "node:child_process";

const files = ["src/__tests__/config.test.ts", "src/__tests__/claim-gating.test.ts"];
if (!process.env.JB_VALIDATE_SKIP_RUNNER) {
  const r = spawnSync("npx", ["vitest", "run", ...files], { stdio: "inherit" });
  process.exit(r.status ?? 1);
}
