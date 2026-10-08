import { useEffect } from "react";
import { siteConfig } from "../config/active";

interface MetaInput {
  title: string;
  description: string;
  path: string;
  image?: string;
  jsonLd?: Record<string, unknown>[];
  noindex?: boolean;
}

function upsertMeta(attr: "name" | "property", key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

/** Clean route-metadata approach: sets title, canonical, OG/Twitter, JSON-LD per page. */
export function Seo({ title, description, path, image, jsonLd, noindex }: MetaInput): null {
  useEffect(() => {
    const full = title === siteConfig.seo.defaultTitle ? title : `${title} | JOBBOOKED Demo`;
    document.title = full;
    upsertMeta("name", "description", description);
    upsertMeta("name", "robots", noindex ? "noindex,nofollow" : "index,follow");
    upsertMeta("property", "og:title", full);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:type", "website");
    upsertMeta("property", "og:url", `${siteConfig.seo.siteUrl}${path}`);
    upsertMeta("property", "og:image", `${siteConfig.seo.siteUrl}${image ?? siteConfig.seo.ogImage}`);
    upsertMeta("property", "og:site_name", siteConfig.seo.siteName);
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", full);
    upsertMeta("name", "twitter:description", description);

    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = `${siteConfig.seo.siteUrl}${path}`;

    // JSON-LD injection (removed on unmount to avoid stale structured data).
    const nodes: HTMLScriptElement[] = [];
    for (const block of jsonLd ?? []) {
      const s = document.createElement("script");
      s.type = "application/ld+json";
      s.dataset.jbSeo = "1";
      s.textContent = JSON.stringify(block);
      document.head.appendChild(s);
      nodes.push(s);
    }
    return () => {
      for (const n of nodes) n.remove();
    };
  }, [title, description, path, image, noindex, JSON.stringify(jsonLd ?? [])]);
  return null;
}

/** LocalBusiness JSON-LD built strictly from verified config. No fabricated ratings ever emitted. */
export function localBusinessJsonLd(): Record<string, unknown> {
  const b = siteConfig.business;
  const out: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["HVACBusiness", "Plumber"],
    name: b.name,
    slogan: b.tagline,
    telephone: b.phone,
    email: b.email,
    url: siteConfig.seo.siteUrl,
    "@id": `${siteConfig.seo.siteUrl}/#business`,
  };
  if (b.address) out.address = { "@type": "PostalAddress", ...b.address };
  if (b.social.length) out.sameAs = b.social.map((s) => s.url);
  // aggregateRating intentionally NOT emitted: reviews are demo/unverified.
  // priceRange intentionally NOT emitted: pricing not configured/verified.
  if (siteConfig.isDemoSite) out.additionalType = "https://schema.org/WebPage";
  return out;
}

export function serviceJsonLd(slug: string, name: string, description: string): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    provider: { "@id": `${siteConfig.seo.siteUrl}/#business` },
    serviceType: name,
    areaServed: { "@type": "AdministrativeArea", name: siteConfig.areas.map((a) => a.name).join(", ") + " (DEMO AREAS)" },
    url: `${siteConfig.seo.siteUrl}/services/${slug}`,
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function breadcrumbJsonLd(trail: { name: string; path: string }[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: `${siteConfig.seo.siteUrl}${t.path}`,
    })),
  };
}
