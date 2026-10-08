import { defineClient } from "../client";
import { plumbingPack } from "../industries/plumbing";
import type { MediaSlot } from "../../types";

/** RidgeLine rebrand uses the same artwork slots with its own alt/caption voice. */
const ridgeMedia: Record<string, MediaSlot> = {
  "hero-main": {
    desktop: "/images/hero/home-service-hero-1920.webp",
    mobile: "/images/hero/home-service-hero.svg",
    alt: "Illustration of a modern home served by a plumbing company",
    caption: "Interim design-system artwork — not photography",
    isDemo: true,
  },
  "hero-plumbing": {
    desktop: "/images/backgrounds/plumbing-shop-1600.jpg",
    tablet: "/images/backgrounds/plumbing-shop-800.jpg",
    alt: "Workshop bench with pipes and fittings",
    industry: "plumbing",
    isDemo: true,
  },
  emergency: {
    desktop: "/images/backgrounds/hero-dark-grid-1600.jpg",
    tablet: "/images/backgrounds/hero-dark-grid-800.jpg",
    alt: "Dark technical grid backdrop used behind the emergency panel",
    isDemo: true,
  },
  "project-commercial": {
    desktop: "/images/backgrounds/commercial-interior-1600.jpg",
    tablet: "/images/backgrounds/commercial-interior-800.jpg",
    alt: "Commercial interior with mechanical access",
    isDemo: true,
  },
};

/**
 * REBRANDING TEST CLIENT — "RidgeLine Plumbing" (Phase 5U). DEMO ONLY.
 * Proves the engine switches brand, colors, locale, services, areas, hero copy and
 * CTA wording through configuration alone — zero component edits.
 */
export const ridgelineConfig = defineClient({
  isDemoSite: true,

  business: {
    name: "RidgeLine Plumbing",
    legalName: "RidgeLine Plumbing (fictional demo brand)",
    tagline: "Clean work. Honest answers.",
    phone: "+44-20-5550-1180", // UK-style fictional number (020 5550 1180 range)
    email: "service@ridgeline-demo.example",
    address: undefined,
    hoursSummary: { verified: false, isDemo: true, value: "Typical demo schedule: Mon–Fri, 8am–6pm" },
    yearsInBusiness: { verified: false, isDemo: true, value: 7 },
    social: [],
  },

  seo: {
    siteName: "RidgeLine Plumbing",
    titleTemplate: "%s | RidgeLine Demo",
    defaultTitle: "RidgeLine Plumbing — Leaks cleared. Days saved.",
    description:
      "Second JOBBOOKED demo client proving full rebranding through configuration: different trade mix, colors, locale and copy.",
    siteUrl: "https://ridgeline.demo.jobbooked.example",
    twitter: "",
    ogImage: "/images/open-graph/og-1200x630.jpg",
  },

  // Deliberately non-US to prove shared components carry no US assumptions (Phase 5O).
  locale: { locale: "en-GB", timezone: "Europe/London", currency: "GBP", phoneCountryCode: "+44" },

  // Different CTA wording — rendered straight from config (Phase 5G).
  ctas: { primary: "Request an Estimate", secondary: "Schedule a Visit", call: "Call the Team", emergency: "Get Urgent Help" },

  booking: { provider: "demo", timeWindows: ["8am – 10am", "10am – 1pm", "2pm – 4pm", "4pm – 6pm"], leadTimeHours: 4, enabled: true },
  quote: { allowPhotoUpload: true, maxSteps: 5, priceEstimation: "none" },
  analytics: { enabled: false, provider: "none" },

  // Warm copper palette over the same dark shell — token-driven theming.
  theme: { accentPrimary: "#F2A65A", accentSecondary: "#FFD08A", conversionAccent: "#7FD8BE" },

  industries: [
    {
      id: plumbingPack.id,
      label: plumbingPack.label,
      vocabulary: plumbingPack.vocabulary,
      serviceSlugs: plumbingPack.services.map((s) => s.slug),
      heroCopy: {
        eyebrow: "RESIDENTIAL PLUMBING",
        headline: "Leaks cleared. Days saved.",
        supporting: "A second demo brand showing the same JobBooked engine under completely different branding — configuration only.",
      },
    },
  ],

  // Plumbing-only catalog: HVAC services simply don't exist for this client.
  services: plumbingPack.services,

  areas: [
    { slug: "demo-ridgeway", name: "Ridgeway", region: "North Hills", country: "UK", demo: true, isServed: true, blurb: "Fictional hillside suburb demonstrating area pages for a different market." },
    { slug: "demo-canal-side", name: "Canal Side", region: "Old Quarter", country: "UK", demo: true, isServed: true, blurb: "Fictional older housing district — lead-pipe and low-pressure story template." },
    { slug: "demo-ferry-quay", name: "Ferry Quay", region: "Harbour District", country: "UK", demo: true, isServed: true, blurb: "Fictional waterfront area demonstrating hard-water and drainage content." },
  ],

  reviews: [
    { id: "rl-demo-1", author: "Demo Customer R1", rating: 5, text: "Sample review text for the RidgeLine demo layout. Not a real customer.", service: "leak-repair", verified: false, isDemo: true },
  ],

  trustBadges: [
    { id: "fixed-price", label: "Fixed-price options", icon: "quote", verified: false, isDemo: true },
    { id: "make-good", label: "Leave-no-trace cleanup", icon: "check", verified: false, isDemo: true },
  ],

  projects: [
    { slug: "bathroom-refresh", title: "Bathroom supply refresh", summary: "Demo project card for fixture and pipework upgrades.", imageSlot: "hero-plumbing", kind: "before-after", isDemo: true },
    { slug: "harbour-drainage", title: "Harbour-side drainage upgrade", summary: "Demo showcase of the coastal drainage story template.", imageSlot: "project-commercial", kind: "photo", isDemo: true },
  ],

  faq: [
    { question: "Is RidgeLine a real company?", answer: "No — RidgeLine Plumbing is a fictional demo brand used to prove configuration-driven rebranding in the JOBBOOKED system." },
    { question: "Why does this look different from the other demo?", answer: "Same engine, different configuration: brand, colors, locale, services, areas and CTA wording all come from one client config file." },
    { question: "Do you charge call-out fees?", answer: "This demo configuration publishes no prices. Companies configure whether fee information appears." },
  ],

  legal: {
    privacyIntro: "Demonstration privacy policy for the RidgeLine demo. A real deployment replaces this with its own reviewed policy.",
    termsIntro: "Demonstration terms for the RidgeLine demo. A real deployment replaces this with its own reviewed terms.",
  },

  media: ridgeMedia,

  demoRequest: {
    enabled: true,
    demoMode: true,
    headline: "Want this for your business?",
    supporting:
      "Tell us about your plumbing company and we will prepare a custom preview of how a JobBooked website would present your trade. This intake form runs in demo mode — submissions are captured locally and are not sent to a real CRM or inbox.",
    primaryCta: "Request a Demo",
    secondaryCta: "Get a Custom Preview",
  },

  features: {
    quoteEnabled: true,
    bookingEnabled: true,
    emergencyEnabled: true,
    reviewsEnabled: true,
    financingEnabled: false, // RidgeLine ships without financing — flag hides nav + sections
    maintenancePlansEnabled: true,
    projectsEnabled: true,
    teamEnabled: false, // small-team brand: team page disabled via config
  },
});
