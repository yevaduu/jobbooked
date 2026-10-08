import { describe, expect, it } from "vitest";
import { contactSchema } from "../lib/leads";
import { initialQuote, QUOTE_STEPS } from "../hooks/useQuoteState";
import { demoBookingProvider } from "../hooks/useBooking";
import { getService, siteConfig } from "../config/site";

describe("form validation", () => {
  it("accepts valid contact info", () => {
    expect(contactSchema.safeParse({ name: "Jo Smith", phone: "+1 555 010 2400", email: "" }).success).toBe(true);
  });
  it("rejects short names and junk phones", () => {
    expect(contactSchema.safeParse({ name: "J", phone: "abc", email: "" }).success).toBe(false);
    expect(contactSchema.safeParse({ name: "Jo", phone: "12345", email: "" }).success).toBe(false);
  });
  it("email optional but validated when present", () => {
    expect(contactSchema.safeParse({ name: "Jo", phone: "555-010-2400", email: "nope" }).success).toBe(false);
    expect(contactSchema.safeParse({ name: "Jo", phone: "555-010-2400", email: "a@b.co" }).success).toBe(true);
  });
});

describe("quote flow", () => {
  it("has exactly 5 steps (max allowed)", () => {
    expect(QUOTE_STEPS).toHaveLength(5);
    expect(siteConfig.quote.maxSteps).toBeLessThanOrEqual(5);
  });
  it("initial state is step 0 with nothing selected", () => {
    expect(initialQuote.step).toBe(0);
    expect(initialQuote.serviceSlug).toBeNull();
    expect(initialQuote.submitted).toBe(false);
  });
  it("service selection resolves against config packs", () => {
    expect(getService("ac-repair")?.industry).toBe("hvac");
    expect(getService("drain-cleaning")?.industry).toBe("plumbing");
    expect(getService("teleportation")).toBeUndefined();
  });
  it("urgency includes an emergency short-circuit option", () => {
    const emergencyServices = siteConfig.services.filter((s) => s.emergencyEligible);
    expect(emergencyServices.length).toBeGreaterThan(0);
  });
});

describe("booking flow", () => {
  it("demo adapter returns slots without a real provider", async () => {
    const slots = await demoBookingProvider.availability("ac-repair", new Date());
    expect(slots.length).toBeGreaterThan(0);
    expect(slots.every((s) => /^\d{4}-\d{2}-\d{2}$/.test(s.date))).toBe(true);
  });
  it("reserve returns a confirmation reference", async () => {
    const r = await demoBookingProvider.reserve({ date: "2026-10-10", window: "1pm – 3pm" }, { name: "Jo", phone: "5550102400" });
    expect(r.ok).toBe(true);
    expect(r.ref).toMatch(/^BK-/);
  });
});
