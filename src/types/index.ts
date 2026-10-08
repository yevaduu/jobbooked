/** Shared domain types for the JOBBOOKED website system. */

export type IndustryId =
  | "hvac"
  | "plumbing"
  | "electrical"
  | "roofing"
  | "pest-control"
  | "garage-door"
  | "landscaping"
  | "cleaning"
  | "remodeling"
  | "handyman"
  | "appliance-repair"
  | "commercial-services";

export interface Claim<T = unknown> {
  /** Only render as fact when true. When false but isDemo true, render with a visible DEMO badge. */
  verified: boolean;
  isDemo: boolean;
  value: T;
}

export interface BusinessConfig {
  name: string;
  legalName?: string;
  tagline: string;
  phone: string;
  email: string;
  address?: { street: string; city: string; region: string; postalCode: string; country: string };
  hoursSummary: Claim<string>;
  yearsInBusiness?: Claim<number>;
  social: { label: string; url: string }[];
}

export type IconKey = string;

/** Optional per-service overrides for search-engine metadata. Falls back to shortDescription. */
export interface ServiceSeo {
  title?: string;
  description?: string;
}

export interface ServiceItem {
  slug: string;
  name: string;
  icon: IconKey;
  industry: IndustryId;
  shortDescription: string;
  problem: string;
  solution: string;
  expectations: string[];
  process: { title: string; detail: string }[];
  faq: { question: string; answer: string }[];
  related: string[];
  emergencyEligible: boolean;
  featuredOnHome: boolean;
  /** Appears in the "What do you need help with?" service-match grid (Phase 5E). */
  selectorFeatured?: boolean;
  quoteEnabled?: boolean;
  bookingEnabled?: boolean;
  seo?: ServiceSeo;
}

export interface ServiceArea {
  slug: string;
  name: string;
  region: string;
  country?: string;
  /** True when this entry is fictional demonstration data (never a real coverage claim). */
  demo: boolean;
  /** True when the business actually serves this area. Production pages render only served areas. */
  isServed: boolean;
  blurb: string;
  services?: string[];
  seo?: ServiceSeo;
}

export interface ReviewEntry {
  id: string;
  author: string;
  rating: number;
  text: string;
  service: string;
  verified: boolean;
  isDemo: boolean;
}

export interface TrustBadge {
  id: string;
  label: string;
  icon: IconKey;
  verified: boolean;
  isDemo: boolean;
}

/** Project / before-after showcase entry. Demo projects must be labeled as demo artwork. */
export interface ProjectEntry {
  slug: string;
  title: string;
  summary: string;
  serviceSlug?: string;
  /** Media slot key (see src/config/media.ts). Resolved to responsive derivatives at render. */
  imageSlot: string;
  kind: "photo" | "before-after";
  /** True when imagery is procedural/demo artwork, never real job photography. */
  isDemo: boolean;
}

/** FAQ entry used on hub pages (services keep their own per-service faq). */
export interface FaqEntry {
  question: string;
  answer: string;
}

/** Legal page copy — configuration-driven so each client ships its own policies. */
export interface LegalConfig {
  privacyIntro: string;
  termsIntro: string;
}

/** Feature flags gate whole experiences without touching components (Phase 5B). */
export interface FeatureFlags {
  quoteEnabled: boolean;
  bookingEnabled: boolean;
  emergencyEnabled: boolean;
  reviewsEnabled: boolean;
  financingEnabled: boolean;
  maintenancePlansEnabled: boolean;
  projectsEnabled: boolean;
  teamEnabled: boolean;
}

/** Locale / currency support so shared components make no US assumptions (Phase 5O). */
export interface LocaleConfig {
  locale: string; // e.g. "en-US"
  timezone: string; // IANA, e.g. "America/Chicago"
  currency: string; // ISO 4217, e.g. "USD" | "GBP" | "AUD" | "INR" | "AED"
  phoneCountryCode: string; // e.g. "+1", "+44", "+91"
}

export interface SEOConfig {
  siteName: string;
  titleTemplate: string;
  defaultTitle: string;
  description: string;
  siteUrl: string;
  twitter: string;
  ogImage: string;
}

export interface BookingConfig {
  provider: "demo" | "servicetitan" | "housecallpro";
  timeWindows: string[];
  leadTimeHours: number;
  enabled: boolean;
}

export interface QuoteConfig {
  allowPhotoUpload: boolean;
  maxSteps: number;
  priceEstimation: "none" | "configured-ranges";
}

export interface AnalyticsConfig {
  enabled: boolean;
  endpoint?: string;
  provider: "none" | "plausible" | "ga4";
}

export interface ThemeConfig {
  accentPrimary: string;
  accentSecondary: string;
  conversionAccent: string;
  /** Optional background override applied at runtime (Phase 7). */
  background?: string;
}

export interface IndustryProfile {
  id: IndustryId;
  label: string;
  vocabulary: Record<string, string>;
  serviceSlugs: string[];
  heroCopy: { eyebrow: string; headline: string; supporting: string };
}

/** CTA labels are configurable so wording can change per client without code edits (Phase 5G). */
export interface CtaLabels {
  primary: string; // e.g. "Get a Quote"
  secondary: string; // e.g. "Book Service"
  call: string; // e.g. "Call Now"
  emergency: string; // e.g. "Request Emergency Help"
}

/** Media slots map semantic image roles to concrete asset paths (Phase 5L / 7-2,3). */
export interface MediaSlot {
  desktop: string;
  tablet?: string;
  mobile?: string;
  thumbnail?: string;
  alt: string;
  caption?: string;
  industry?: IndustryId;
  /** Focal point for crops, "0–1 x,0–1 y" e.g. "0.7,0.4". Guides object-position on swap-in. */
  focalPoint?: string;
  /** True when the artwork is procedural/interim rather than real photography. */
  isDemo: boolean;
}

/** Configurable brand lockup assets (Phase 7). Defaults preserve JobBooked branding. */
export interface BrandAssetsConfig {
  symbol: string;
  logo: string;
  favicon: string;
}

export interface SiteConfig {
  /** Global demo switch (Phase 5C). When true, fictional content is visibly labeled DEMO. */
  isDemoSite: boolean;
  business: BusinessConfig;
  seo: SEOConfig;
  booking: BookingConfig;
  quote: QuoteConfig;
  analytics: AnalyticsConfig;
  theme: ThemeConfig;
  industries: IndustryProfile[];
  services: ServiceItem[];
  areas: ServiceArea[];
  reviews: ReviewEntry[];
  trustBadges: TrustBadge[];
  projects: ProjectEntry[];
  faq: FaqEntry[];
  legal: LegalConfig;
  locale: LocaleConfig;
  ctas: CtaLabels;
  media: Record<string, MediaSlot>;
  features: FeatureFlags;
  /** Optional brand lockup override — defaults keep JobBooked branding (Phase 7). */
  brandAssets?: BrandAssetsConfig;
  /** Product-level demo-request capture (flagship sales demo only). */
  demoRequest?: DemoRequestConfig;
}

/** Prospect-conversion configuration for the JOBBOOKED flagship demo (Phase 7-5). */
export interface DemoRequestConfig {
  enabled: boolean;
  /** When true, intake copy must stay honest: submissions are simulated locally. */
  demoMode?: boolean;
  headline: string;
  supporting: string;
  primaryCta: string;   // e.g. "Request a Demo"
  secondaryCta: string; // e.g. "Get a Custom Preview"
}

export type QuoteUrgency = "emergency" | "today" | "this-week" | "flexible";

export interface QuoteState {
  step: number;
  serviceSlug: string | null;
  description: string;
  urgency: QuoteUrgency | null;
  areaSlug: string | null;
  name: string;
  phone: string;
  email: string;
  photoName: string | null;
  submitted: boolean;
}

export type LeadKind = "quote" | "booking" | "contact" | "emergency" | "demo-request";

export interface LeadPayload {
  kind: LeadKind;
  serviceSlug?: string;
  urgency?: QuoteUrgency;
  areaSlug?: string;
  description?: string;
  contact: { name: string; phone: string; email?: string };
  booking?: { date: string; window: string };
  hasPhoto: boolean;
  submittedAt: string;
}
