import type { MetadataRoute } from "next";
import { COMPANY, PRODUCTS } from "@/content/company";
import { LEGAL, LEGAL_SLUGS } from "@/content/legal";
import { INSIGHTS } from "@/content/insights";
import { LOCATIONS } from "@/content/locations";

const SITE = COMPANY.siteUrl;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const core: { url: string; priority: number }[] = [
    { url: "/", priority: 1 },
    { url: "/services", priority: 0.9 },
    { url: "/process", priority: 0.9 },
    { url: "/process/documents", priority: 0.9 },
    { url: "/tools/emi", priority: 0.8 },
    { url: "/tools/eligibility", priority: 0.9 },
    { url: "/hi", priority: 0.8 },
    { url: "/hi/process", priority: 0.7 },
    { url: "/hi/services/home-loan", priority: 0.8 },
    { url: "/hi/services/personal-loan", priority: 0.7 },
    { url: "/hi/services/business-loan", priority: 0.7 },
    { url: "/insights", priority: 0.8 },
    { url: "/contact", priority: 0.8 },
    { url: "/about/how-we-are-paid", priority: 0.8 },
    { url: "/about/what-we-do-not-do", priority: 0.8 },
    { url: "/technology", priority: 0.7 },
    { url: "/partners", priority: 0.7 },
    { url: "/about", priority: 0.7 },
    { url: "/about/leadership", priority: 0.6 },
    { url: "/about/careers", priority: 0.5 },
    { url: "/legal", priority: 0.4 },
  ];

  return [
    ...core.map((c) => ({
      url: `${SITE}${c.url}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: c.priority,
    })),
    ...PRODUCTS.map((p) => ({
      url: `${SITE}/services/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: p.priority === 1 ? 0.9 : 0.7,
    })),
    ...LOCATIONS.map((l) => ({
      url: `${SITE}/${l.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...INSIGHTS.map((i) => ({
      url: `${SITE}/insights/${i.slug}`,
      lastModified: new Date(i.reviewed),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    ...LEGAL_SLUGS.map((s) => ({
      url: `${SITE}/legal/${s}`,
      lastModified: new Date(LEGAL[s]!.effective),
      changeFrequency: "yearly" as const,
      priority: 0.4,
    })),
  ];
}
