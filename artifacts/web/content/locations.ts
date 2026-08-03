import type { ProductSlug } from "./company";

/**
 * LOCATION LANDING PAGES
 *
 * Each entry is a genuinely distinct page, not one template with a city name
 * swapped in — the local note and FAQs differ by what is actually true and
 * relevant to that city, not by find-and-replace. Where a fact is specific
 * to the company (e.g. the registered office), it is stated once, honestly,
 * and never implied to mean a branch or presence in every city.
 */

export type City = "Thane" | "Mumbai" | "Navi Mumbai";

export interface LocationPage {
  slug: string;
  productSlug: ProductSlug;
  productName: string;
  city: City;
  h1: string;
  lede: string;
  localNote: string;
  faqs: { q: string; a: string }[];
}

const CITY_NOTE: Record<City, string> = {
  Thane:
    "Thane is where Loan Manager is registered and operated from — our office sits on the Pune–Mumbai Road, in the MEK Company Industrial Area. If your file is based in Thane, this is quite literally where it gets prepared, not a branch of somewhere else.",
  Mumbai:
    "Mumbai's applicants split fairly evenly between salaried professionals working in the city's business districts and self-employed traders and business owners across its commercial pockets — two genuinely different files, read differently by the same lender. We prepare each to the standard its category is actually assessed against, from our Thane office across the creek.",
  "Navi Mumbai":
    "A meaningful share of residential and commercial property in Navi Mumbai sits on CIDCO-allotted leasehold land rather than freehold title — a distinction that changes which title documents a lender will ask for, particularly for a Loan Against Property. Knowing this before you start collecting paperwork saves a round trip. We serve Navi Mumbai from our Thane office, a short distance away.",
};

const ENTRIES: Omit<LocationPage, "slug" | "localNote">[] = [
  // Home Loan
  {
    productSlug: "home-loan",
    productName: "Home Loan",
    city: "Thane",
    h1: "Home Loan facilitation in Thane",
    lede: "For buying, building or transferring a home in Thane — prepared by the company registered and operating in the city.",
    faqs: [
      { q: "Do I need to visit your office in person?", a: "No. Documents can be shared digitally, though being based in Thane means an in-person conversation is easy to arrange if you would rather have one." },
      { q: "Do you cover housing societies across Thane, including newer developments on Ghodbunder Road?", a: "Yes — property location within Thane does not change how a file is prepared, though a newer development may mean the lender asks for occupancy or completion certificates a resale flat would not need." },
      { q: "Is a home loan in Thane assessed differently from one in Mumbai?", a: "The underlying criteria are set by the lender, not by city. What differs locally is typically the property's valuation and the paperwork a specific building or society can readily provide." },
    ],
  },
  {
    productSlug: "home-loan",
    productName: "Home Loan",
    city: "Mumbai",
    h1: "Home Loan facilitation in Mumbai",
    lede: "For buying, building or transferring a home in Mumbai — including redevelopment and resale flats, prepared to the standard the lender expects.",
    faqs: [
      { q: "Do you handle redevelopment properties, common across Mumbai?", a: "Yes, though redevelopment files typically need additional documentation — the development agreement, society NOC and, in some cases, the builder's own approvals — which we account for during preparation." },
      { q: "I work in Mumbai but my registered address is elsewhere. Is that a problem?", a: "Not by itself. Lenders read income documentation and property location; a mismatch between work city and registered address is common and does not disqualify a file on its own." },
      { q: "Are older buildings in South Mumbai harder to finance?", a: "Building age can affect a lender's valuation and, for very old structures, its willingness to finance at all. This is assessed case by case, and we will tell you plainly if a specific property is likely to be a constraint." },
    ],
  },
  {
    productSlug: "home-loan",
    productName: "Home Loan",
    city: "Navi Mumbai",
    h1: "Home Loan facilitation in Navi Mumbai",
    lede: "For buying or building a home in Navi Mumbai, where CIDCO-leasehold title is common and worth understanding before you apply.",
    faqs: [
      { q: "Does CIDCO-leasehold property need different documents than freehold?", a: "Yes — typically the CIDCO allotment letter, lease deed and any transfer permission, in place of a freehold sale deed chain. We flag exactly which apply to your specific property." },
      { q: "Are new developments in Navi Mumbai's growth corridors financeable?", a: "Generally yes, provided the project has the approvals a lender requires — occupancy certificate for a ready property, or RERA registration for an under-construction one." },
      { q: "Does a leasehold flat reduce the loan amount a lender will offer?", a: "It can affect the lender's valuation and appetite, since leasehold carries different resale and transfer conditions than freehold. This is the lender's call, made case by case." },
    ],
  },
  // Loan Against Property
  {
    productSlug: "loan-against-property",
    productName: "Loan Against Property",
    city: "Thane",
    h1: "Loan Against Property facilitation in Thane",
    lede: "Raising funds against property you already own in Thane — including residential and commercial premises across the city.",
    faqs: [
      { q: "Do you handle both residential and commercial property in Thane?", a: "Yes. Terms differ between the two, and the receiving lender determines what it will accept — we prepare the file to match either category." },
      { q: "Does an old Thane Municipal Corporation approval affect eligibility?", a: "It can. Lenders check that the building plan and any extensions match TMC-approved records — a common source of delay when an addition was never regularised." },
      { q: "Can I raise a loan against property held jointly with family in Thane?", a: "Yes, provided every owner named on the title is party to the application. This is one of the most common reasons a file stalls, regardless of city." },
    ],
  },
  {
    productSlug: "loan-against-property",
    productName: "Loan Against Property",
    city: "Mumbai",
    h1: "Loan Against Property facilitation in Mumbai",
    lede: "Raising funds against Mumbai property — frequently the right route for self-employed borrowers whose income does not fit a salary slip.",
    faqs: [
      { q: "Does a Mumbai property's high market value mean a larger loan?", a: "Not automatically. The lender's own valuation, not market perception, sets the base the sanction is calculated from — and that valuation can differ from what a broker or neighbour quotes." },
      { q: "Is a chawl or older tenanted building financeable?", a: "This depends heavily on the specific title and occupancy structure, and many lenders decline such properties outright. We will tell you early if a property is unlikely to qualify rather than let the file proceed." },
      { q: "Can NRIs with Mumbai property apply?", a: "Some lenders accept NRI applicants against Mumbai property, with additional documentation. Which lenders and on what terms is decided by the institution, not by us." },
    ],
  },
  {
    productSlug: "loan-against-property",
    productName: "Loan Against Property",
    city: "Navi Mumbai",
    h1: "Loan Against Property facilitation in Navi Mumbai",
    lede: "Raising funds against Navi Mumbai property, where CIDCO leasehold status is the single biggest factor in how a file gets prepared.",
    faqs: [
      { q: "Can I get a Loan Against Property on CIDCO-leasehold land?", a: "Many lenders finance against leasehold property, though the process and permitted loan-to-value can differ from freehold. The lender's own policy on leasehold determines this." },
      { q: "Do I need CIDCO's transfer permission before applying?", a: "Often yes, for a mortgage to be created on leasehold land. We identify this requirement early so it does not surface as a delay after submission." },
      { q: "Is commercial property in Navi Mumbai's business nodes accepted?", a: "Many partner institutions accept commercial property in developed business nodes, subject to the same valuation and title checks as residential." },
    ],
  },
  // Business Loan
  {
    productSlug: "business-loan",
    productName: "Business Loan",
    city: "Thane",
    h1: "Business Loan facilitation in Thane",
    lede: "Working capital and expansion funding for businesses operating in Thane, including its industrial estates.",
    faqs: [
      { q: "Do you work with businesses in Thane's industrial estates, like Wagle Estate?", a: "Yes. Manufacturing and industrial businesses are assessed on the same banking, GST and vintage criteria as any other business loan applicant." },
      { q: "Does a Thane-registered business need a Thane bank account?", a: "No. Lenders read banking conduct and turnover wherever the account is held; registration location and banking location do not need to match." },
      { q: "Can a trading business in Thane's commercial markets apply?", a: "Yes, provided there is a documented operating history and banking that reflects genuine trading activity — the same standard applied to any business loan file." },
    ],
  },
  {
    productSlug: "business-loan",
    productName: "Business Loan",
    city: "Mumbai",
    h1: "Business Loan facilitation in Mumbai",
    lede: "Working capital and expansion funding for businesses across Mumbai's commercial and business districts.",
    faqs: [
      { q: "Do lenders treat a business registered in a Mumbai commercial hub differently?", a: "Location itself is not the determining factor — banking conduct, GST filings and vintage are. A registered address in a well-known commercial area does not substitute for that documentation." },
      { q: "Can a service business without physical inventory apply?", a: "Yes. Service and trading businesses are assessed on banking turnover and tax filings rather than stock, which is common across Mumbai's commercial economy." },
      { q: "Are multiple GST registrations across Mumbai a problem?", a: "Not inherently, but every registration relevant to the business should be disclosed and reconciled — an incomplete picture is treated more cautiously than a fully disclosed one." },
    ],
  },
  {
    productSlug: "business-loan",
    productName: "Business Loan",
    city: "Navi Mumbai",
    h1: "Business Loan facilitation in Navi Mumbai",
    lede: "Working capital and expansion funding for businesses in Navi Mumbai's planned commercial and industrial zones.",
    faqs: [
      { q: "Do you work with businesses in Navi Mumbai's MIDC or commercial complexes?", a: "Yes. MIDC-based manufacturing units and commercial-complex businesses are assessed on the same vintage, banking and GST criteria as any other applicant." },
      { q: "Does a business operating on CIDCO-leasehold commercial premises face extra checks?", a: "If the premises themselves are offered as security, leasehold status is examined the same way it would be for a Loan Against Property. It does not affect an unsecured business loan assessment." },
      { q: "Can a newer business in Navi Mumbai's growing commercial nodes apply?", a: "Most lenders expect at least a year of continuous, documented trading regardless of location — a newer business is unlikely to be considered until it has that history." },
    ],
  },
];

export const LOCATIONS: LocationPage[] = ENTRIES.map((e) => ({
  ...e,
  slug: `${e.productSlug}-${e.city.toLowerCase().replace(/\s+/g, "-")}`,
  localNote: CITY_NOTE[e.city],
}));

export const CITIES: City[] = ["Thane", "Mumbai", "Navi Mumbai"];

export function locationsByCity(): { city: City; pages: LocationPage[] }[] {
  return CITIES.map((city) => ({
    city,
    pages: LOCATIONS.filter((l) => l.city === city),
  }));
}
