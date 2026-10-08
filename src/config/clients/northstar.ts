import { defineClient } from "../client";
import { hvacPack } from "../industries/hvac";
import { plumbingPack } from "../industries/plumbing";
import { defaultMedia } from "../media";

/**
 * FLAGSHIP DEMO CLIENT — "NorthStar HVAC & Plumbing" (Phase 5S).
 * Fictional company used to demonstrate the product to prospective clients.
 * isDemoSite=true: every fictional fact renders with a visible DEMO marker,
 * and the validator refuses to let demo areas/projects ship as real claims.
 */
export const northstarConfig = defineClient({
  isDemoSite: true,

  business: {
    name: "NorthStar HVAC & Plumbing",
    legalName: "NorthStar HVAC & Plumbing (fictional demo brand)",
    tagline: "Get found. Get trusted. Get booked.",
    phone: "+1-555-010-2400", // 555 range = reserved for fictional use
    email: "hello@northstar-demo.example",
    address: undefined,
    hoursSummary: { verified: false, isDemo: true, value: "Typical demo schedule: Mon–Sat, 7am–7pm" },
    yearsInBusiness: { verified: false, isDemo: true, value: 12 },
    social: [], // no fake social URLs — empty means links are not rendered
  },

  seo: {
    siteName: "NorthStar HVAC & Plumbing",
    titleTemplate: "%s | NorthStar Demo",
    defaultTitle: "NorthStar HVAC & Plumbing — Fast help. Clear next steps.",
    description:
      "Flagship JOBBOOKED demo: how a premium HVAC and plumbing company turns local visitors into calls, quote requests and booked appointments.",
    siteUrl: "https://demo.jobbooked.example",
    twitter: "",
    ogImage: "/images/open-graph/og-1200x630.jpg",
  },

  locale: { locale: "en-US", timezone: "America/Chicago", currency: "USD", phoneCountryCode: "+1" },

  ctas: { primary: "Get a Quote", secondary: "Book Service", call: "Call Now", emergency: "Request Emergency Help" },

  booking: { provider: "demo", timeWindows: ["8am – 10am", "10am – 12pm", "1pm – 3pm", "3pm – 5pm"], leadTimeHours: 2, enabled: true },
  quote: { allowPhotoUpload: true, maxSteps: 5, priceEstimation: "none" },
  analytics: { enabled: false, provider: "none" },

  theme: { accentPrimary: "#28B8FF", accentSecondary: "#57D8FF", conversionAccent: "#FFB84D" },

  industries: [
    { id: hvacPack.id, label: hvacPack.label, vocabulary: hvacPack.vocabulary, serviceSlugs: hvacPack.services.map((s) => s.slug), heroCopy: hvacPack.heroCopy },
    { id: plumbingPack.id, label: plumbingPack.label, vocabulary: plumbingPack.vocabulary, serviceSlugs: plumbingPack.services.map((s) => s.slug), heroCopy: plumbingPack.heroCopy },
  ],

  services: [...hvacPack.services, ...plumbingPack.services],

  areas: [
    { slug: "demo-riverbend", name: "Riverbend", region: "Demo Metro", demo: true, isServed: true, blurb: "Fictional neighborhood used to demonstrate area-page templates." },
    { slug: "demo-oakhollow", name: "Oak Hollow", region: "Demo Metro", demo: true, isServed: true, blurb: "Fictional suburb with typical single-family housing stock." },
    { slug: "demo-maplecrest", name: "Maple Crest", region: "Demo Metro", demo: true, isServed: true, blurb: "Fictional area used to show older-home service considerations." },
    { slug: "demo-northgate", name: "Northgate", region: "Demo Metro", demo: true, isServed: true, blurb: "Fictional district demonstrating commercial-residential mix content." },
  ],

  reviews: [
    { id: "demo-1", author: "Demo Customer A", rating: 5, text: "Sample review text used only to demonstrate layout. Not a real customer.", service: "ac-repair", verified: false, isDemo: true },
    { id: "demo-2", author: "Demo Customer B", rating: 5, text: "Placeholder copy for the review card component. Not a real endorsement.", service: "drain-cleaning", verified: false, isDemo: true },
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
    { question: "Is this a real company?", answer: "No — NorthStar HVAC & Plumbing is a fictional demo brand for the JOBBOOKED website system. All business data shown is labeled demo content." },
    { question: "How does the quote process work?", answer: "You select a service, describe the problem, set urgency and location, then leave contact details. The request would route to the company's inbox or CRM." },
    { question: "Do you publish prices online?", answer: "This configuration has price estimation disabled, so no prices are invented. Companies can enable configured ranges when they're ready to publish them." },
    { question: "What happens after I book online?", answer: "A booking adapter confirms the selected time window. In production this connects to the company's scheduling system (e.g., ServiceTitan or Housecall Pro)." },
    { question: "Can I upload a photo?", answer: "Yes — during the quote flow you can attach a photo of the problem, which helps technicians bring the right parts." },
  ],

  legal: {
    privacyIntro: "Demonstration privacy policy for the JOBBOOKED website system. A real client deployment replaces this with its own reviewed policy.",
    termsIntro: "Demonstration terms for the JOBBOOKED website system. A real client deployment replaces this with its own reviewed terms.",
  },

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
    financingEnabled: true,
    maintenancePlansEnabled: true,
    projectsEnabled: true,
    teamEnabled: true,
  },
});
