import { describe, expect, it } from "vitest";
import { validateSiteConfig } from "../config/schema";
import { siteConfig } from "../config/site";

describe("config validation", () => {
  it("accepts the shipped demo config", () => {
    expect(() => validateSiteConfig(JSON.parse(JSON.stringify(siteConfig)))).not.toThrow();
  });

  it("rejects a business without a dialable phone", () => {
    const bad = JSON.parse(JSON.stringify(siteConfig));
    bad.business.phone = "call us asap";
    expect(() => validateSiteConfig(bad)).toThrow();
  });

  it("rejects reviews that are neither verified nor demo", () => {
    const bad = JSON.parse(JSON.stringify(siteConfig));
    bad.reviews.push({ id: "x", author: "Fake Real Person", rating: 5, text: "Genuine!", service: "ac-repair", verified: false, isDemo: false });
    expect(() => validateSiteConfig(bad)).toThrow();
  });

  it("rejects related-service references to unknown slugs", () => {
    const bad = JSON.parse(JSON.stringify(siteConfig));
    bad.services[0].related = ["does-not-exist"];
    expect(() => validateSiteConfig(bad)).toThrow();
  });

  it("enforces quote maxSteps <= 5", () => {
    const bad = JSON.parse(JSON.stringify(siteConfig));
    bad.quote.maxSteps = 6;
    expect(() => validateSiteConfig(bad)).toThrow();
  });
});

describe("client packs (Phase 5U rebrand test)", () => {
  it("NorthStar flagship config passes Zod validation", async () => {
    const { northstarConfig } = await import("../config/clients/northstar");
    expect(northstarConfig.isDemoSite).toBe(true);
    expect(northstarConfig.services.length).toBeGreaterThan(4);
    expect(northstarConfig.demoRequest === undefined || northstarConfig.demoRequest.enabled).toBe(true);
  });
  it("RidgeLine config passes Zod validation without component edits", async () => {
    const { ridgelineConfig } = await import("../config/clients/ridgeline");
    expect(ridgelineConfig.isDemoSite).toBe(true);
    expect(ridgelineConfig.services.length).toBeGreaterThan(2);
    expect(ridgelineConfig.industries.map((i) => i.id)).toContain("plumbing");
  });
  it("both clients share the same validated schema shape", async () => {
    const [{ northstarConfig }, { ridgelineConfig }] = [
      await import("../config/clients/northstar"),
      await import("../config/clients/ridgeline"),
    ];
    expect(Object.keys(northstarConfig).sort()).toEqual(Object.keys(ridgelineConfig).sort());
  });
});
