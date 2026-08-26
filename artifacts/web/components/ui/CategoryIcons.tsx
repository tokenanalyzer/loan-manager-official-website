import type { SVGProps } from "react";

/**
 * CATEGORY ICONS
 *
 * The same simple stroke icon language already built for the Customer Web
 * App's loan-category badges (`components/app/icons.tsx`'s `Category*Icon`
 * set, itself matching the Flutter app's own `CategoryStyle` fallback
 * icons) — reproduced here rather than imported across the `app/`↔`ui/`
 * boundary, so the marketing site's service cards read as the same product
 * ecosystem a customer sees again once they sign into the portal, without
 * this file depending on anything under `components/app/`. Same stroke
 * weight (1.6) and rounded caps as `components/ui/StatedLimit.tsx`'s own
 * inline icon, for visual consistency with the rest of this site.
 */
function Icon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    />
  );
}

export function CategoryPersonIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M4.5 20c1.3-3.7 4.3-5.5 7.5-5.5s6.2 1.8 7.5 5.5" />
    </Icon>
  );
}

export function CategoryHomeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...props}>
      <path d="M4 11.5 12 4l8 7.5" />
      <path d="M6.5 9.5V20h11V9.5" />
      <path d="M10 20v-5.5h4V20" />
    </Icon>
  );
}

export function CategoryBusinessIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...props}>
      <path d="M4 9.5 12 6l8 3.5V20H4z" />
      <path d="M4 9.5v10.5M20 9.5v10.5" />
      <path d="M9.5 20v-4.5h5V20" />
      <path d="M8.5 11h1M14.5 11h1M8.5 13.5h1M14.5 13.5h1" />
    </Icon>
  );
}

export function CategoryEducationIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...props}>
      <path d="M3 8.5 12 4l9 4.5-9 4.5-9-4.5Z" />
      <path d="M7 10.7v4.3c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5v-4.3" />
      <path d="M20 8.5v6" />
    </Icon>
  );
}

export function CategoryVehicleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...props}>
      <path d="M4.5 15.5 6 10a2 2 0 0 1 2-1.5h8a2 2 0 0 1 2 1.5l1.5 5.5" />
      <path d="M3.5 15.5h17v3a1 1 0 0 1-1 1H17a1 1 0 0 1-1-1v-1H8v1a1 1 0 0 1-1 1H4.5a1 1 0 0 1-1-1v-3Z" />
      <circle cx="7.5" cy="15.5" r="1.4" />
      <circle cx="16.5" cy="15.5" r="1.4" />
    </Icon>
  );
}

export function CategoryPropertyIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...props}>
      <path d="M6.5 20V5.5A1.5 1.5 0 0 1 8 4h5a1.5 1.5 0 0 1 1.5 1.5V20" />
      <path d="M14.5 10.5H17a1.5 1.5 0 0 1 1.5 1.5v8" />
      <path d="M9 7.5h2M9 11h2M9 14.5h2M4.5 20h15" />
    </Icon>
  );
}

/** Maps a `PRODUCTS` slug (content/company.ts) to its category icon. `balance-transfer` has none — it's a request type inside other categories' wizards, not a category itself, matching the same omission already established for the Customer Web App's own category map. */
export const CATEGORY_ICON_BY_SLUG: Record<string, (props: SVGProps<SVGSVGElement>) => React.JSX.Element> = {
  "home-loan": CategoryHomeIcon,
  "loan-against-property": CategoryPropertyIcon,
  "business-loan": CategoryBusinessIcon,
  "personal-loan": CategoryPersonIcon,
  "education-loan": CategoryEducationIcon,
  "vehicle-loan": CategoryVehicleIcon,
};
