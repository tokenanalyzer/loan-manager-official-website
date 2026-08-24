import type { MetadataRoute } from "next";
import { COMPANY } from "@/content/company";

export default function robots(): MetadataRoute.Robots {
  return {
    // /app/** is the authenticated customer Web App — reinforces the
    // per-page `robots: { index: false }` already set in app/app/layout.tsx;
    // neither should ever be indexed.
    rules: { userAgent: "*", allow: "/", disallow: "/app/" },
    sitemap: `${COMPANY.siteUrl}/sitemap.xml`,
  };
}
