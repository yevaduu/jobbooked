import type { ServiceItem, SiteConfig } from "../types";
import { validateSiteConfig } from "./schema";
import { hvacPack } from "./industries/hvac";
import { plumbingPack } from "./industries/plumbing";
import { defaultMedia } from "./media";

/**
 * BASE DEMO configuration for a fictional HVAC + Plumbing company.
 * Every business fact here is demo data: verified=false, isDemo=true.
 * Rebranding = swapping client packs in src/config/clients/, never components.
 */
const allServices: ServiceItem[] = [...hvacPack.services, ...plumbingPack.services];

export const baseDemoConfig: Record<string, unknown> = {
  isDemoSite: true,

  business: {
    name: "JobBooked Demo Co.",
    legalName: "JobBooked Demo Co. (fictional)",
    tagline: "Get found. Get trusted. Get booked.",
    phone: "+1-555-010-2400", // 555 range = reserved for fictional use
    email: "hello@jobbooked.example",
    address: undefined,
    hoursSummary: { verified: false, isDemo: true, value: "Typical demo schedule: Mon–Sat, 7am–7pm" },
    yearsInBusiness: { verified: false, isDemo: true, value: 12 },
    // No fake social URLs — empty means links are not rendered.
    social: [],
  },

  seo: {
    siteName: "JOBBOOKED",
    titleTemplate: "%s | JOBBOOKED Demo",
    defaultTitle: "JOBBOOKED — Get found. Get trusted. Get booked.",
    description:
      "A premium demo website system for local HVAC and plumbing companies: instant quotes, online booking and emergency help.",
    siteUrl: "https://demo.jobbooked.example",
    twitter: "",
    ogImage: "/images/open-graph/og-1200x630.jpg",
  },

  booking: {
    provider: "demo",
    timeWindows: ["8am – 10am", "10am – 12pm", "1pm – 3pm", "3pm – 5pm"],
    leadTimeHours: 2,
    enabled: true,
  },

  quote: {
    allowPhotoUpload: true,
    maxSteps: 5,
    priceEstimation: "none", // never fabricate prices
  },

  analytics: {
    enabled: false, // privacy-aware default; opt in via config
    provider: "none",
  },

  theme: {
    accentPrimary: "#28B8FF",
    accentSecondary: "#57D8FF",
    conversionAccent: "#FFB84D",
  },

  industries: [
    {
      id: hvacPack.id,
      label: hvacPack.label,
      vocabulary: hvacPack.vocabulary,
      serviceSlugs: hvacPack.services.map((s) => s.slug),
      heroCopy: hvacPack.heroCopy,
    },
    {
      id: plumbingPack.id,
      label: plumbingPack.label,
      vocabulary: plumbingPack.vocabulary,
      serviceSlugs: plumbingPack.services.map((s) => s.slug),
      heroCopy: plumbingPack.heroCopy,
    },
  ],

  services: allServices,

  areas: [
    { slug: "demo-riverbend", name: "Riverbend", region: "Demo Metro", demo: true, isServed: true, blurb: "Fictional neighborhood used to demonstrate area-page templates." },
    { slug: "demo-oakhollow", name: "Oak Hollow", region: "Demo Metro", demo: true, isServed: true, blurb: "Fictional suburb with typical single-family housing stock." },
    { slug: "demo-maplecrest", name: "Maple Crest", region: "Demo Metro", demo: true, isServed: true, blurb: "Fictional area used to show older-home service considerations." },
    { slug: "demo-northgate", name: "Northgate", region: "Demo Metro", demo: true, isServed: true, blurb: "Fictional district demonstrating commercial-residential mix content." },
  ],

  // No fabricated customer reviews ship as real. These are explicitly demo samples.
  reviews: [
    {
      id: "demo-1",
      author: "Demo Customer A",
      rating: 5,
      text: "Sample review text used only to demonstrate layout. Not a real customer.",
      service: "ac-repair",
      verified: false,
      isDemo: true,
    },
    {
      id: "demo-2",
      author: "Demo Customer B",
      rating: 5,
      text: "Placeholder copy for the review card component. Not a real endorsement.",
      service: "drain-cleaning",
      verified: false,
      isDemo: true,
    },
  ],

  trustBadges: [
    { id: "background-checks", label: "Background-checked technicians", icon: "shield", verified: false, isDemo: true },
    { id: "upfront-pricing", label: "Upfront, approval-first pricing", icon: "quote", verified: false, isDemo: true },
    { id: "clean-premises", label: "Protective floor coverings & cleanup", icon: "check", verified: false, isDemo: true },
    { id: "response-time", label: "Priority emergency dispatch", icon: "clock", verified: false, isDemo: true },
  ],

  projects: [
    { slug: "whole-home-changeout", title: "Whole-home cooling changeout", summary: "Demo project card showing how a replacement story is presented — scope, process and outcome format.", imageSlot: "hero-hvac", kind: "before-after", isDemo: true },
    { slug: "commercial-rooftop", title: "Commercial rooftop service", summary: "Demo showcase of the commercial-service template using interim artwork.", imageSlot: "project-commercial", kind: "photo", isDemo: true },
    { slug: "tankless-conversion", title: "Tankless water-heater conversion", summary: "Demo before/after entry for plumbing upgrade storytelling.", imageSlot: "hero-plumbing", kind: "before-after", isDemo: true },
  ],
  faq: [
    { question: "How do I get a quote?", answer: "Use the instant-quote flow — five short steps, no obligation. You will receive a clear next step, not a sales spiral." },
    { question: "Do you offer emergency service?", answer: "Emergency availability depends on what the company verifies in its configuration. Unverified hours are never claimed on this demo." },
    { question: "What areas do you serve?", answer: "Service-area pages are generated only from the configured coverage list. On this demo, every area is fictional and labeled DEMO." },
  ],

  legal: {
    privacyIntro: "This is a demonstration website. No real customer data is collected or stored by the demo form handlers.",
    termsIntro: "All content on this site is fictional demo material owned by JOBBOOKED for product demonstration purposes.",
  },

  locale: { locale: "en-US", timezone: "America/Chicago", currency: "USD", phoneCountryCode: "+1" },

  ctas: { primary: "Get a Quote", secondary: "Book Service", call: "Call Now", emergency: "Request Emergency Help" },

  media: defaultMedia,

  demoRequest: {
    enabled: true,
    demoMode: true,
    headline: "Want this for your business?",
    supporting:
      "Tell us about your company and we will prepare a custom preview of how a JobBooked website would present your trade. This intake form runs in demo mode — submissions are captured locally and are not sent to a real CRM or inbox.",
    primaryCta: "Request a Demo",
    secondaryCta: "Get a Custom Preview",
  },

  features: {
    quoteEnabled: true,
    bookingEnabled: true,
    emergencyEnabled: true,
    reviewsEnabled: true,
    financingEnabled: true, // page exists but makes NO terms claims until verified
    maintenancePlansEnabled: true,
    projectsEnabled: true,
    teamEnabled: true,
  },
};

export const siteConfig: SiteConfig = validateSiteConfig(baseDemoConfig);

export function getService(slug: string) {
  return siteConfig.services.find((s) => s.slug === slug);
}

/**
 * Resolve a `related` reference. Most references are service slugs; the reserved
 * id "emergency" points at the cross-trade emergency flow page (/emergency).
 */
export type RelatedTarget =
  | { kind: "service"; service: ServiceItem }
  | { kind: "emergency-page" };

export function getRelated(slug: string): RelatedTarget | undefined {
  if (slug === "emergency") return { kind: "emergency-page" };
  const service = getService(slug);
  return service ? { kind: "service", service } : undefined;
}
export function getArea(slug: string) {
  return siteConfig.areas.find((a) => a.slug === slug);
}
export function featuredServices() {
  return siteConfig.services.filter((s) => s.featuredOnHome);
}
export function industryFor(id: string) {
  return siteConfig.industries.find((i) => i.id === id);
}
