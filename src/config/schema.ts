import { z } from "zod";
import type { SiteConfig } from "../types";

const claim = <T extends z.ZodTypeAny>(value: T) =>
  z.object({ verified: z.boolean(), isDemo: z.boolean(), value });

const industryIdSchema = z.enum([
  "hvac", "plumbing", "electrical", "roofing", "pest-control", "garage-door",
  "landscaping", "cleaning", "remodeling", "handyman", "appliance-repair", "commercial-services",
]);

/** Safe slug shape used across services/areas/projects (lowercase, hyphenated). */
const slugSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase-hyphenated");

const seoMetaSchema = z.object({ title: z.string().min(1).optional(), description: z.string().min(1).optional() }).optional();

const businessSchema = z.object({
  name: z.string().min(1),
  legalName: z.string().optional(),
  tagline: z.string().min(1),
  phone: z.string().regex(/^[+\d][\d\s().-]{6,}$/, "Phone must be dialable"),
  email: z.string().email(),
  address: z
    .object({ street: z.string(), city: z.string(), region: z.string(), postalCode: z.string(), country: z.string() })
    .optional(),
  hoursSummary: claim(z.string()),
  yearsInBusiness: claim(z.number().int().nonnegative()).optional(),
  social: z.array(z.object({ label: z.string(), url: z.string().url().or(z.literal("")) })),
});

const serviceSchema = z.object({
  slug: slugSchema,
  name: z.string().min(1),
  icon: z.string().min(1),
  industry: industryIdSchema,
  shortDescription: z.string().min(1),
  problem: z.string().min(1),
  solution: z.string().min(1),
  expectations: z.array(z.string()).min(1),
  process: z.array(z.object({ title: z.string(), detail: z.string() })).min(1),
  faq: z.array(z.object({ question: z.string(), answer: z.string() })),
  related: z.array(z.string()),
  emergencyEligible: z.boolean(),
  featuredOnHome: z.boolean(),
  selectorFeatured: z.boolean().optional(),
  quoteEnabled: z.boolean().optional(),
  bookingEnabled: z.boolean().optional(),
  seo: seoMetaSchema,
});

const areaSchema = z.object({
  slug: slugSchema,
  name: z.string().min(1),
  region: z.string(),
  country: z.string().optional(),
  demo: z.boolean(),
  isServed: z.boolean(),
  blurb: z.string(),
  services: z.array(z.string()).optional(),
  seo: seoMetaSchema,
});

const projectSchema = z.object({
  slug: slugSchema,
  title: z.string().min(1),
  summary: z.string().min(1),
  serviceSlug: z.string().optional(),
  imageSlot: z.string().min(1),
  kind: z.enum(["photo", "before-after"]),
  isDemo: z.boolean(),
});

const reviewSchema = z.object({
  id: z.string(),
  author: z.string(),
  rating: z.number().min(1).max(5),
  text: z.string(),
  service: z.string(),
  verified: z.boolean(),
  isDemo: z.boolean(),
});

const trustBadgeSchema = z.object({
  id: z.string(),
  label: z.string(),
  icon: z.string(),
  verified: z.boolean(),
  isDemo: z.boolean(),
});

const hexColor = z.string().regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, "Must be a #hex color");

export const siteConfigSchema = z
  .object({
    isDemoSite: z.boolean(),
    business: businessSchema,
    seo: z.object({
      siteName: z.string(),
      titleTemplate: z.string(),
      defaultTitle: z.string(),
      description: z.string(),
      siteUrl: z.string(),
      twitter: z.string(),
      ogImage: z.string(),
    }),
    booking: z.object({
      provider: z.enum(["demo", "servicetitan", "housecallpro"]),
      timeWindows: z.array(z.string()).min(1),
      leadTimeHours: z.number().nonnegative(),
      enabled: z.boolean(),
    }),
    quote: z.object({
      allowPhotoUpload: z.boolean(),
      maxSteps: z.number().int().min(3).max(5),
      priceEstimation: z.enum(["none", "configured-ranges"]),
    }),
    analytics: z.object({
      enabled: z.boolean(),
      endpoint: z.string().optional(),
      provider: z.enum(["none", "plausible", "ga4"]),
    }),
    theme: z.object({
      accentPrimary: hexColor,
      accentSecondary: hexColor,
      conversionAccent: hexColor,
      /** Optional background override — applied as runtime CSS token (Phase 7-5G). */
      background: hexColor.optional(),
    }),
    industries: z.array(
      z.object({
        id: industryIdSchema,
        label: z.string(),
        vocabulary: z.record(z.string()),
        serviceSlugs: z.array(z.string()),
        heroCopy: z.object({ eyebrow: z.string(), headline: z.string(), supporting: z.string() }),
      }),
    ),
    services: z.array(serviceSchema).min(1),
    areas: z.array(areaSchema).min(1),
    reviews: z.array(reviewSchema),
    trustBadges: z.array(trustBadgeSchema),
    projects: z.array(projectSchema),
    faq: z.array(z.object({ question: z.string(), answer: z.string() })),
    legal: z.object({ privacyIntro: z.string().min(1), termsIntro: z.string().min(1) }),
    locale: z.object({
      locale: z.string().min(2),
      timezone: z.string().min(1),
      currency: z.string().length(3),
      phoneCountryCode: z.string().startsWith("+"),
    }),
    ctas: z.object({
      primary: z.string().min(1),
      secondary: z.string().min(1),
      call: z.string().min(1),
      emergency: z.string().min(1),
    }),
    media: z.record(
      z.object({
        desktop: z.string().min(1),
        tablet: z.string().optional(),
        mobile: z.string().optional(),
        thumbnail: z.string().optional(),
        alt: z.string().min(1),
        caption: z.string().optional(),
        industry: industryIdSchema.optional(),
        focalPoint: z
          .string()
          .regex(/^0(\.\d+)?,0(\.\d+)?$/, 'focalPoint must be "0–1 x,0–1 y" e.g. "0.7,0.4"')
          .optional(),
        isDemo: z.boolean(),
      }),
    ),
    brandAssets: z
      .object({ symbol: z.string().min(1), logo: z.string().min(1), favicon: z.string().min(1) })
      .optional(),
    demoRequest: z
      .object({
        enabled: z.boolean(),
        /** When true, intake copy must stay honest: submissions are simulated locally. */
        demoMode: z.boolean().optional(),
        headline: z.string().min(1),
        supporting: z.string().min(1),
        primaryCta: z.string().min(1),
        secondaryCta: z.string().min(1),
      })
      .optional(),
    features: z.object({
      quoteEnabled: z.boolean(),
      bookingEnabled: z.boolean(),
      emergencyEnabled: z.boolean(),
      reviewsEnabled: z.boolean(),
      financingEnabled: z.boolean(),
      maintenancePlansEnabled: z.boolean(),
      projectsEnabled: z.boolean(),
      teamEnabled: z.boolean(),
    }),
  })
  .superRefine((cfg, ctx) => {
    // Claim safety: unverified, non-demo facts are allowed structurally but flagged.
    for (const r of cfg.reviews) {
      if (!r.verified && !r.isDemo) {
        ctx.addIssue({ code: "custom", message: `Review ${r.id} is neither verified nor marked demo` });
      }
    }
    for (const b of cfg.trustBadges) {
      if (!b.verified && !b.isDemo) {
        ctx.addIssue({ code: "custom", message: `Trust badge ${b.id} is neither verified nor marked demo` });
      }
    }
    if (!cfg.business.hoursSummary.verified && !cfg.business.hoursSummary.isDemo) {
      ctx.addIssue({ code: "custom", message: "hoursSummary must be verified or explicitly demo" });
    }
    // Demo-mode integrity: fictional entries must never masquerade as real coverage.
    for (const a of cfg.areas) {
      if (!cfg.isDemoSite && a.demo) {
        ctx.addIssue({ code: "custom", message: `Area ${a.slug} is marked demo but DEMO_MODE is off — remove it or enable demo mode` });
      }
    }
    for (const p of cfg.projects) {
      if (!cfg.isDemoSite && p.isDemo) {
        ctx.addIssue({ code: "custom", message: `Project ${p.slug} is demo artwork but DEMO_MODE is off` });
      }
    }
    const slugs = new Set(cfg.services.map((s) => s.slug));
    for (const s of cfg.services) {
      for (const rel of s.related) {
        // "emergency" is a reserved id resolving to the /emergency flow page.
        if (rel === "emergency") continue;
        if (!slugs.has(rel)) ctx.addIssue({ code: "custom", message: `Service ${s.slug} references unknown related slug ${rel}` });
      }
    }
    for (const a of cfg.areas) {
      for (const svc of a.services ?? []) {
        if (!slugs.has(svc)) ctx.addIssue({ code: "custom", message: `Area ${a.slug} references unknown service slug ${svc}` });
      }
    }
    for (const p of cfg.projects) {
      if (!(p.imageSlot in cfg.media)) {
        ctx.addIssue({ code: "custom", message: `Project ${p.slug} references unknown media slot "${p.imageSlot}"` });
      }
    }
  });

export function validateSiteConfig(raw: unknown): SiteConfig {
  return siteConfigSchema.parse(raw) as SiteConfig;
}
