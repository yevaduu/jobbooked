/**
 * Future blog architecture — typed contract with a single honest entry.
 * Deliberately NOT a large fake blog. Add MDX/markdown packs later.
 */
export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  industry: string;
  excerpt: string;
  tags: string[];
}

export const posts: BlogPost[] = [
  {
    slug: "why-this-site-exists",
    title: "Why this site exists",
    date: "2026-10-01",
    industry: "general",
    excerpt: "JOBBOOKED is a website system for home-service companies. This post explains the demo and what's real.",
    tags: ["meta", "demo"],
  },
];
