import type { MetadataRoute } from "next";
import { COMPANY } from "@/content/company";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // /app/** is the authenticated customer Web App — reinforces the
      // per-page `robots: { index: false }` already set in app/app/layout.tsx;
      // neither should ever be indexed.
      { userAgent: "*", allow: "/", disallow: "/app/" },
      // Answer-engine/search-adjacent AI crawlers — explicitly allowed.
      { userAgent: "GPTBot", allow: "/" },
      { userAgent: "ClaudeBot", allow: "/" },
      { userAgent: "Google-Extended", allow: "/" },
      { userAgent: "PerplexityBot", allow: "/" },
      // Bulk training-only scrapers — explicitly disallowed.
      { userAgent: "Bytespider", disallow: "/" },
      { userAgent: "CCBot", disallow: "/" },
    ],
    sitemap: `${COMPANY.siteUrl}/sitemap.xml`,
  };
}
