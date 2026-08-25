import type { SVGProps } from "react";

/**
 * Minimal stroke icons for the customer app nav — no icon-library
 * dependency added, matching the marketing site's own inline-SVG
 * convention (see `components/ui/StatedLimit.tsx`). Same stroke weight
 * (1.6) and rounded caps as that component, for visual consistency.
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

/** Flutter bottom-tab "Home" icon — a literal house, not the desktop sidebar's grid glyph (`DashboardIcon`). */
export function HomeTabIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...props}>
      <path d="M4 11.5 12 4l8 7.5" />
      <path d="M6.5 9.5V20h11V9.5" />
      <path d="M10 20v-5.5h4V20" />
    </Icon>
  );
}

export function DashboardIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...props}>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
    </Icon>
  );
}

export function ApplicationsIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...props}>
      <path d="M6 3.5h9l3.5 3.5V20.5H6z" />
      <path d="M15 3.5V7h3.5" />
      <path d="M8.5 12h7M8.5 15.5h7M8.5 8.5h3" />
    </Icon>
  );
}

export function DocumentsIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...props}>
      <path d="M6 3.5h8l4 4v13H6z" />
      <path d="M14 3.5V7.5h4" />
      <path d="M9 13.5h6M9 17h4" />
    </Icon>
  );
}

export function NotificationsIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...props}>
      <path d="M6 10.5a6 6 0 0 1 12 0c0 4 1.5 5.5 1.5 5.5H4.5S6 14.5 6 10.5Z" />
      <path d="M10 19.5a2 2 0 0 0 4 0" />
    </Icon>
  );
}

export function ProfileIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M4.5 20c1.3-3.7 4.3-5.5 7.5-5.5s6.2 1.8 7.5 5.5" />
    </Icon>
  );
}

export function PlusIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...props}>
      <path d="M12 4.5v15M4.5 12h15" />
    </Icon>
  );
}

export function ChevronLeftIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...props}>
      <path d="M15 4.5 7.5 12l7.5 7.5" />
    </Icon>
  );
}

export function SignOutIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...props}>
      <path d="M15 4.5H7a1.5 1.5 0 0 0-1.5 1.5v12A1.5 1.5 0 0 0 7 19.5h8" />
      <path d="M11 12h9.5M17 8.5 20.5 12 17 15.5" />
    </Icon>
  );
}

export function UploadIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...props}>
      <path d="M12 15.5V4.5M8 8.5 12 4.5l4 4" />
      <path d="M5 15.5v3a1.5 1.5 0 0 0 1.5 1.5h11a1.5 1.5 0 0 0 1.5-1.5v-3" />
    </Icon>
  );
}

export function CheckCircleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="12" r="8.25" />
      <path d="m8.5 12.25 2.4 2.4 4.6-5.15" />
    </Icon>
  );
}

export function CloseIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </Icon>
  );
}

/**
 * Loan-category glyphs for the Home dashboard's hero carousel — a
 * simplified stand-in for the Flutter app's elaborate hand-painted
 * `_CardArtPainter` scenes (`apps/customer-app/lib/core/widgets/
 * premium_loan_card.dart`), which draw bespoke per-category vector
 * illustrations (house with a lit window, a car with speed streaks, a
 * growth chart with coins, etc). Reproducing those pixel-for-pixel in
 * CSS/SVG was assessed as disproportionate effort for a badge glyph that
 * renders at ~18px; these mirror the same category set and the same
 * simpler icon choices the Flutter app itself already falls back to
 * elsewhere (`CategoryStyle` in `core/constants/category_style.dart`,
 * used for the Quick Apply row and Loans For You cards) rather than
 * inventing new iconography.
 */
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
