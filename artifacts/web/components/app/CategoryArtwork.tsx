import type { SVGProps } from "react";

/**
 * Large per-category illustrations for the Home dashboard's hero
 * carousel cards (`LoanCategoryHero.tsx`) — hand-authored inline SVG,
 * not stock photography or a generated asset, in the same spirit as the
 * Flutter app's own hand-painted `_CardArtPainter`
 * (`apps/customer-app/lib/core/widgets/premium_loan_card.dart`) that
 * these visually stand in for on web. Each one uses a small, deliberate
 * palette chosen to read clearly against that specific category's own
 * gradient background (`CATEGORY_GRADIENTS` in `lib/app/constants.ts`)
 * rather than a single shared monochrome treatment, matching the
 * colorful, composed-illustration direction of the reference design
 * (as opposed to a literal pixel copy of it — there is no licensed or
 * sourced image here, only original vector shapes).
 *
 * All six share a `viewBox="0 0 200 200"` so they drop into the same
 * absolutely-positioned slot in `HeroCard` without per-category sizing
 * math.
 */

export function PersonWithPhoneArt(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 200" fill="none" {...props}>
      <ellipse cx="100" cy="190" rx="56" ry="8" fill="#000" opacity="0.16" />
      {/* torso / shirt — flat cream, same body tone as the other five
          illustrations, so it reads clearly against the personal
          gradient's dark indigo-to-violet range. */}
      <path d="M58 200v-46c0-24 19-42 42-42s42 18 42 42v46Z" fill="#FBF8F2" />
      <path
        d="M100 112c-10 0-19 4-26 10 6 10 16 16 26 16s20-6 26-16c-7-6-16-10-26-10Z"
        fill="#FFE9B8"
        opacity="0.85"
      />
      {/* head */}
      <circle cx="100" cy="78" r="28" fill="#F2C79E" />
      {/* hair */}
      <path
        d="M72 74c-2-19 12-34 28-34s30 15 28 34c0-6-5-9-9-7-3-9-13-13-19-13s-15 4-18 13c-5-2-9 1-10 7Z"
        fill="#2B2140"
      />
      {/* arms */}
      <path d="M60 168c-6 12-6 26 2 34" stroke="#F2C79E" strokeWidth="15" strokeLinecap="round" fill="none" />
      <path d="M140 168c6 12 6 26-2 34" stroke="#F2C79E" strokeWidth="15" strokeLinecap="round" fill="none" />
      {/* phone — light body + a mid-blue screen, deliberately far
          lighter than the card's own dark gradient stops so it doesn't
          blend into the background the way a dark phone body would. */}
      <rect x="78" y="152" width="44" height="64" rx="8" fill="#FFFFFF" opacity="0.94" />
      <rect x="83" y="159" width="34" height="44" rx="3" fill="#5B7FE0" opacity="0.9" />
      <circle cx="100" cy="209" r="2.6" fill="#C9BFEF" />
    </svg>
  );
}

export function HouseArt(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 200" fill="none" {...props}>
      <ellipse cx="102" cy="182" rx="80" ry="10" fill="#000" opacity="0.14" />
      {/* roof */}
      <path d="M40 96 100 52l60 44v10H40Z" fill="#DCE3F0" />
      <path d="M40 96 100 52l60 44" stroke="#AEB9D6" strokeWidth="2" opacity="0.5" />
      {/* body */}
      <rect x="52" y="104" width="96" height="76" rx="4" fill="#FBF8F2" />
      {/* windows */}
      <rect x="64" y="118" width="26" height="26" rx="3" fill="#FFE9B8" />
      <rect x="110" y="118" width="26" height="26" rx="3" fill="#8FB7EE" opacity="0.85" />
      <line x1="77" y1="118" x2="77" y2="144" stroke="#C79A3D" strokeWidth="1.6" />
      <line x1="64" y1="131" x2="90" y2="131" stroke="#C79A3D" strokeWidth="1.6" />
      {/* door */}
      <rect x="90" y="154" width="20" height="26" rx="2" fill="#7C5A3A" />
      <circle cx="106" cy="167" r="1.6" fill="#F4E3C1" />
      {/* bushes */}
      <circle cx="46" cy="176" r="12" fill="#7FBF8F" />
      <circle cx="60" cy="180" r="9" fill="#67AC79" />
      <circle cx="154" cy="176" r="12" fill="#7FBF8F" />
      <circle cx="140" cy="180" r="9" fill="#67AC79" />
    </svg>
  );
}

export function StorefrontArt(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 200" fill="none" {...props}>
      <ellipse cx="100" cy="184" rx="80" ry="9" fill="#000" opacity="0.14" />
      {/* building */}
      <rect x="48" y="96" width="104" height="84" rx="4" fill="#FBF3E8" />
      {/* awning */}
      <path d="M42 96 158 96 150 72H50Z" fill="#E4572E" />
      {Array.from({ length: 6 }).map((_, i) => (
        <path
          key={i}
          d={`M${50 + i * 18} 72 ${58 + i * 18} 72 ${64 + i * 18} 96 ${44 + i * 18} 96Z`}
          fill={i % 2 === 0 ? "#FBF3E8" : "#E4572E"}
          opacity={i % 2 === 0 ? 0.92 : 1}
        />
      ))}
      {/* sign */}
      <rect x="78" y="102" width="44" height="14" rx="3" fill="#2B2140" opacity="0.85" />
      {/* window */}
      <rect x="60" y="126" width="34" height="34" rx="3" fill="#8FB7EE" opacity="0.85" />
      <rect x="106" y="126" width="34" height="34" rx="3" fill="#8FB7EE" opacity="0.85" />
      {/* door */}
      <rect x="92" y="150" width="16" height="30" rx="2" fill="#7C5A3A" />
      <circle cx="105" cy="165" r="1.4" fill="#F4E3C1" />
    </svg>
  );
}

export function EducationArt(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 200" fill="none" {...props}>
      <ellipse cx="104" cy="180" rx="70" ry="9" fill="#000" opacity="0.14" />
      {/* book stack */}
      <rect x="52" y="150" width="96" height="16" rx="3" fill="#F4E3C1" />
      <rect x="58" y="134" width="84" height="16" rx="3" fill="#EADAF7" />
      <rect x="64" y="118" width="72" height="16" rx="3" fill="#C9E6F2" />
      {/* diploma scroll */}
      <rect x="126" y="96" width="46" height="12" rx="6" fill="#FBF3E8" transform="rotate(18 149 102)" />
      <path d="M150 92c6 0 8 4 6 10" stroke="#D4A94A" strokeWidth="2" opacity="0.7" fill="none" />
      {/* mortarboard */}
      <path d="M100 78 150 96l-50 18-50-18Z" fill="#2B2140" />
      <rect x="94" y="94" width="12" height="26" rx="2" fill="#2B2140" />
      <circle cx="100" cy="120" r="4" fill="#D4A94A" />
      <path d="M138 90v18c0 4-38 4-38 0V90" stroke="#2B2140" strokeWidth="0" fill="none" />
      <circle cx="150" cy="96" r="3" fill="#2B2140" />
      <path d="M150 96 152 122" stroke="#2B2140" strokeWidth="2" />
      <circle cx="152" cy="126" r="4" fill="#D4A94A" />
    </svg>
  );
}

export function VehicleArt(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 200" fill="none" {...props}>
      <ellipse cx="100" cy="176" rx="76" ry="9" fill="#000" opacity="0.16" />
      {/* body */}
      <path
        d="M36 156c-2-8 2-16 10-18l10-24c4-8 12-13 21-13h46c9 0 17 5 21 13l10 24c8 2 12 10 10 18v8H36Z"
        fill="#FBF8F2"
      />
      {/* cabin glass */}
      <path d="M76 102h48c6 0 10 4 12 10l4 12H60l4-12c2-6 6-10 12-10Z" fill="#2B2140" opacity="0.85" />
      <path d="M80 106h18v14H76Z" fill="#8FB7EE" opacity="0.6" />
      <path d="M102 106h20l4 14h-24Z" fill="#8FB7EE" opacity="0.6" />
      {/* stripe */}
      <rect x="36" y="150" width="128" height="6" fill="#E4572E" opacity="0.9" />
      {/* wheels */}
      <circle cx="70" cy="166" r="16" fill="#2B2140" />
      <circle cx="70" cy="166" r="7" fill="#DCE3F0" />
      <circle cx="130" cy="166" r="16" fill="#2B2140" />
      <circle cx="130" cy="166" r="7" fill="#DCE3F0" />
      {/* headlight */}
      <circle cx="158" cy="148" r="4.5" fill="#FFE9B8" />
    </svg>
  );
}

export function PremiumPropertyArt(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 200" fill="none" {...props}>
      <ellipse cx="100" cy="184" rx="80" ry="9" fill="#000" opacity="0.16" />
      {/* rear block */}
      <rect x="112" y="90" width="52" height="90" rx="3" fill="#EDEBF7" opacity="0.9" />
      {/* front block */}
      <rect x="44" y="112" width="80" height="68" rx="4" fill="#FBF8F2" />
      {/* rear windows (lit) */}
      {[0, 1, 2].map((row) =>
        [0, 1].map((col) => (
          <rect
            key={`${row}-${col}`}
            x={120 + col * 22}
            y={98 + row * 22}
            width="14"
            height="14"
            rx="2"
            fill="#FFE9B8"
            opacity={0.55 + (row + col) * 0.08}
          />
        )),
      )}
      {/* front balcony */}
      <rect x="44" y="140" width="80" height="8" fill="#C9BFEF" opacity="0.6" />
      {Array.from({ length: 9 }).map((_, i) => (
        <line key={i} x1={50 + i * 9} y1="140" x2={50 + i * 9} y2="148" stroke="#8A7FC0" strokeWidth="1.4" opacity="0.6" />
      ))}
      {/* front windows */}
      <rect x="54" y="152" width="24" height="20" rx="2" fill="#8FB7EE" opacity="0.85" />
      <rect x="90" y="152" width="24" height="20" rx="2" fill="#FFE9B8" opacity="0.85" />
      {/* door */}
      <rect x="98" y="164" width="14" height="16" rx="2" fill="#7C5A3A" />
    </svg>
  );
}
