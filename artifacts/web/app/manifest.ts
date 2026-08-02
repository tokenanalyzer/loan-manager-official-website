import type { MetadataRoute } from "next";
import { COMPANY } from "@/content/company";

/**
 * Web app manifest — served at /manifest.webmanifest. Reuses the existing
 * favicon and the frozen theme tokens (--color-blue-500, --color-abyss)
 * rather than authoring new colours or icon artwork.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${COMPANY.brand} — ${COMPANY.tagline}`,
    short_name: COMPANY.brand,
    description: COMPANY.promise,
    start_url: "/",
    display: "standalone",
    background_color: "#04061a",
    theme_color: "#1d6ff2",
    icons: [
      { src: "/brand/favicon.png", sizes: "256x286", type: "image/png" },
    ],
  };
}
