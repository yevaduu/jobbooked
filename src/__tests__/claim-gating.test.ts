import { describe, expect, it } from "vitest";
import { siteConfig } from "../config/site";

/** Claim-safety invariants: nothing unverified ships as fact. */
describe("claim gating", () => {
  it("demo site flag is on", () => {
    expect(siteConfig.isDemoSite).toBe(true);
  });

  it("every review is verified OR explicitly demo (never presented as real)", () => {
    for (const r of siteConfig.reviews) expect(r.verified || r.isDemo).toBe(true);
    expect(siteConfig.reviews.every((r) => !r.verified)).toBe(true); // demo ships zero verified reviews
  });

  it("trust badges render only when verified or demo-badged", () => {
    for (const b of siteConfig.trustBadges) expect(b.verified || b.isDemo).toBe(true);
  });

  it("hours claim is not asserted as fact", () => {
    expect(siteConfig.business.hoursSummary.verified).toBe(false);
    expect(siteConfig.business.hoursSummary.isDemo).toBe(true);
  });

  it("no fabricated aggregate rating can be derived", () => {
    const verified = siteConfig.reviews.filter((r) => r.verified);
    expect(verified.length).toBe(0); // JSON-LD omits aggregateRating accordingly
  });

  it("pricing is never invented: estimation disabled", () => {
    expect(siteConfig.quote.priceEstimation).toBe("none");
  });
});
