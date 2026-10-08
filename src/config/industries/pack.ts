import type { IndustryId, ServiceItem } from "../../types";

/**
 * Industry pack contract (Phase 5D).
 * A new vertical = a new file exporting an IndustryPack. Core components never change.
 */
export interface IndustryPack {
  id: IndustryId;
  label: string;
  /** Trade-specific vocabulary so copy can vary per industry without JSX edits. */
  vocabulary: Record<string, string>;
  heroCopy: { eyebrow: string; headline: string; supporting: string };
  services: ServiceItem[];
  /** Hub-level FAQ entries shown on the /services page for this trade. */
  faq: { question: string; answer: string }[];
}

export function serviceSlugs(pack: IndustryPack): string[] {
  return pack.services.map((s) => s.slug);
}
