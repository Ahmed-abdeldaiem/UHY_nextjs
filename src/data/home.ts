/**
 * Structural site data — URLs, icons, images, IDs
 * Text content is in src/data/i18n/translations.ts
 */

// ---------------------------------------------------------------------------
// Brand assets
// ---------------------------------------------------------------------------

export const assets = {
  logos: {
    /** Navbar brand mark */
    navbar: "/logopng-1.png",
    /** Footer brand mark */
    footer: "/logowhite-1.png",
    /** Compact square icon (dark) — used in page UI / design only */
    icon: "/logo-icon-1.png",
    /** Compact square icon (white, for dark backgrounds) — UI only */
    iconWhite: "/logo-icon-white-1.png",
    /**
     * Lightweight mark for favicon, Google Search, WhatsApp / social link previews.
     * Do not use this in page design — keep `icon` / `iconWhite` for UI.
     */
    share: "/logo-icon-2.jpg",
  },
  /** Default 1200×630 social share card — regenerate with scripts/generate-og-image.mjs */
  ogDefault: "/og-image.jpg",
  images: {
    /** Branded background used behind the site footer */
    footerBackground: "/footer.jpg",
    /** Contact page hero background */
    contactHero: "/images/contact/welcome-wide-ltr.jpg",
    /** Services page hero background */
    servicesHero: "/service.jpg",
    /** Locations page hero background */
    locationsHero: "/images/office/reception-wide-ltr.jpg",
    /** Expertise page hero background */
    expertiseHero: "/images/expertise/team-meeting.jpg",
    /** Insights page hero background */
    insightsHero: "/insights.jpg",
    /** Success Partners page hero background */
    partnersHero: "/success.jpg",
  },
} as const;

// ---------------------------------------------------------------------------
// Navigation (labels come from translations)
// ---------------------------------------------------------------------------

export const SERVICES_PAGE_HREF = "/services";

/**
 * Company profile (PDF on Google Drive) — the button opens the file matching
 * the visitor's current language. Replace the IDs here to update the files.
 */
export const companyProfile = {
  en: "https://drive.google.com/file/d/1qrY42HoxZz9-m1dz94SDg-P_nc4Rmt9X/view",
  ar: "https://drive.google.com/file/d/1iygALP7HOg6Ng4yiPln5i5TtjXwrRf9H/view",
} as const;

/** Official BOKS International global website */
export const BOKS_INTERNATIONAL_URL = "https://boks-international.com/";

export const navLinks = [
  { key: "home" as const, href: "/" },
  { key: "about" as const, href: "/about" },
  { key: "expertise" as const, href: "/expertise" },
  { key: "partners" as const, href: "/partners" },
  { key: "locations" as const, href: "/locations" },
  { key: "insights" as const, href: "/insights" },
] as const;

export type NavLinkKey = (typeof navLinks)[number]["key"];

/** Services dropdown is rendered immediately after this link in the navbar */
export const servicesNavAfter: NavLinkKey = "about";

export const navServices = [
  { key: "auditAndReview", slug: "audit-and-review" },
  { key: "bookkeeping", slug: "bookkeeping" },
  { key: "taxAndInternationalTax", slug: "tax" },
  { key: "transferPricing", slug: "transfer-pricing" },
  { key: "internalAudit", slug: "internal-audit" },
  { key: "fraudExamination", slug: "fraud-examination" },
  { key: "financialAssessment", slug: "financial-assessment" },
  { key: "feasibilityStudies", slug: "feasibility-studies" },
  { key: "managementConsulting", slug: "management-consulting" },
  { key: "corporateGovernance", slug: "corporate-governance" },
  { key: "contractConsulting", slug: "contract-consulting" },
] as const;

export type NavServiceKey = (typeof navServices)[number]["key"];

/**
 * Single official contact used site-wide (top bar, floating buttons, footer).
 * `whatsapp.link` uses the international wa.me format (country code, no "+"/spaces).
 */
export const officialContact = {
  email: "info@wmcpa-eg.com",
  whatsapp: {
    /** Human-readable number shown in the UI */
    display: "+2 011 1117 4241",
    /** Egypt (+20) mobile 011 1117 4241 → 20 111 117 4241 */
    link: "https://wa.me/201111174241",
  },
} as const;

// ---------------------------------------------------------------------------
// Hero carousel (team photos — branch tied via `branch` field)
// ---------------------------------------------------------------------------

export interface HeroSlide {
  id: "oneTeam" | "alexLeadership" | "alexExcellence" | "ourTeam";
  /** Wide image (desktop). For portrait photos this is a composite with the subject on the right. */
  image: string;
  /** Same composite with the subject on the left — used in Arabic instead of mirroring the photo */
  imageRtl?: string;
  /** Original portrait photo for phones & tablets (below the lg breakpoint) */
  mobileImage?: string;
  branch: "cairo" | "alexandria";
  /**
   * object-position focus so faces stay in frame while cropping.
   * For composites use "right …" — it flips to "left …" automatically in Arabic.
   */
  focus: string;
  /** object-position for mobileImage */
  mobileFocus?: string;
  /**
   * Mirror the photo in Arabic so the subject sits opposite the RTL text.
   * Off for photos with readable signs/books (they would read backwards).
   */
  mirrorInRtl?: boolean;
}

export const heroSlides: HeroSlide[] = [
  { id: "alexLeadership", image: "/T3.jpeg", branch: "alexandria", focus: "center top" },
  {
    id: "oneTeam",
    image: "/images/hero/arafa-desk-wide-ltr.jpg",
    imageRtl: "/images/hero/arafa-desk-wide-rtl.jpg",
    mobileImage: "/images/hero/arafa-desk.jpg",
    branch: "cairo",
    focus: "right 30%",
    mobileFocus: "center 40%",
  },
  {
    id: "alexExcellence",
    image: "/images/hero/mounir-desk-wide-ltr.jpg",
    imageRtl: "/images/hero/mounir-desk-wide-rtl.jpg",
    mobileImage: "/images/hero/mounir-desk.jpg",
    branch: "alexandria",
    focus: "right 30%",
    mobileFocus: "60% 45%",
  },
  {
    id: "ourTeam",
    image: "/images/hero/team-line.jpg",
    branch: "cairo",
    focus: "center 40%",
    mirrorInRtl: false,
  },
];

// ---------------------------------------------------------------------------
// Goal / Vision / Mission pillars (gradients defined in globals.css)
// ---------------------------------------------------------------------------

export const pillarKeys = ["goal", "vision", "mission"] as const;
export type PillarKey = (typeof pillarKeys)[number];

export const pillarGradients: Record<PillarKey, "dark" | "bright" | "accent"> = {
  goal: "dark",
  vision: "bright",
  mission: "accent",
};

// ---------------------------------------------------------------------------
// Partnership
// ---------------------------------------------------------------------------

export const partnershipImage = {
  src: "/BOKS1.jpg",
};

export const partnershipStats = [
  { value: "120+", key: "memberFirms" as const },
  { value: "70+", key: "countries" as const },
];

// ---------------------------------------------------------------------------
// Offices (non-translatable contact data)
// ---------------------------------------------------------------------------

export interface OfficeData {
  id: "cairo" | "alexandria";
  icon: string;
  /** Landline for this office */
  phone: string;
  /** Shared mobile for both offices (same as official WhatsApp) */
  mobile: string;
  email: string;
  /** Opens Google Maps directions to this office */
  directionsUrl: string;
  /** Google Maps embed URL for the locations page */
  mapEmbedUrl: string;
}

/** Shared contact partner for both offices — WhatsApp opens the shared mobile. */
export const contactPartner = {
  name: "Waled Mounir",
  email: "waled.mounir@wmcpa-eg.com",
  whatsappLink: officialContact.whatsapp.link,
} as const;

const SHARED_MOBILE = officialContact.whatsapp.display;
const SHARED_EMAIL = officialContact.email;

export const offices: OfficeData[] = [
  {
    id: "alexandria",
    icon: "location_city",
    phone: "+20 3 424 3371",
    mobile: SHARED_MOBILE,
    email: SHARED_EMAIL,
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=38%20El-Prince%20Ibrahim%20Street%2C%20Ezbet%20Saad%2C%20Smouha%2C%20Alexandria%2C%20Egypt&travelmode=driving",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d218387.62980564873!2d29.64322709453125!3d31.21223079999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14f5c49700000001%3A0x3a2f0adb98a5d690!2sUHY%20EGYPT!5e0!3m2!1sen!2seg!4v1785088858927!5m2!1sen!2seg",
  },
  {
    id: "cairo",
    icon: "location_on",
    phone: "+20 2 3827 7021",
    mobile: SHARED_MOBILE,
    email: SHARED_EMAIL,
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Eastlane%20Mall%2C%2090th%20Street%2C%20Fifth%20Settlement%2C%20New%20Cairo%2C%20Egypt&travelmode=driving",
    mapEmbedUrl:
      "https://www.google.com/maps?q=Eastlane%20Mall%2C%2090th%20Street%2C%20Fifth%20Settlement%2C%20New%20Cairo%2C%20Egypt&output=embed",
  },
];

// ---------------------------------------------------------------------------
// Global reach stats
// ---------------------------------------------------------------------------

export const globalReachStats = [
  { value: "235", key: "globalOffices" as const, icon: "public" },
  { value: "75", key: "countries" as const, icon: "flag" },
];

// ---------------------------------------------------------------------------
// Team strength — expertise & track record (branded showcase)
// ---------------------------------------------------------------------------

export const teamStrength = {
  /** Branded banner — wide for desktop, square for small screens */
  image: {
    wide: "/wmcpa.jpg",
    square: "/wmcpa2.jpg",
  },
  /** Brand slogan mirrored on the banner (labels translated in i18n) */
  features: [
    { key: "megaProjects", icon: "apartment" },
    { key: "regionalReach", icon: "travel_explore" },
    { key: "eliteTeam", icon: "diversity_3" },
    { key: "trackRecord", icon: "military_tech" },
  ],
} as const;

export type TeamStrengthFeatureKey = (typeof teamStrength.features)[number]["key"];

// ---------------------------------------------------------------------------
// About page
// ---------------------------------------------------------------------------

export const aboutImages = {
  partnershipBackground: "/footer.jpg",
} as const;

/** Headline stats shown as a band under the story section */
export const aboutStats = [
  { value: "25+", key: "years" as const, icon: "workspace_premium" },
  { value: "2", key: "offices" as const, icon: "apartment" },
  { value: "235", key: "globalOffices" as const, icon: "public" },
  { value: "75", key: "countries" as const, icon: "flag" },
];

/** BOKS International global network figures (parent company infographic) */
export const boksStats = [
  { value: "123", key: "members" as const, icon: "groups" },
  { value: "235", key: "offices" as const, icon: "business" },
  { value: "75", key: "countries" as const, icon: "public" },
  { value: "5.1k", key: "employees" as const, icon: "badge" },
  { value: "$598m", key: "feeIncome" as const, icon: "payments" },
  { value: "698", key: "partners" as const, icon: "handshake" },
];

/** "What sets us apart" value cards */
export const aboutValues = [
  { key: "integrity" as const, icon: "verified_user" },
  { key: "excellence" as const, icon: "diamond" },
  { key: "clientFocus" as const, icon: "diversity_3" },
  { key: "globalReach" as const, icon: "language" },
];

/**
 * Founding partners — translations live under about.leadership.partners[key].
 * `image` is the portrait photo; `icon` reflects each partner's focus.
 */
export const foundingPartners = [
  {
    key: "walidMounir" as const,
    image: "/walid.jpeg",
    icon: "account_balance",
  },
  {
    key: "mohamedArafa" as const,
    image: "/mohamed.jpeg",
    icon: "fact_check",
  },
];

// ---------------------------------------------------------------------------
// Success partners (client logos)
// ---------------------------------------------------------------------------

/**
 * Featured success-partner logos — single source of truth for:
 *   • Home + Expertise teaser (`SuccessPartnersTeaser`)
 *   • Dedicated Partners page (`/partners`)
 *
 * 👉 To add / replace / remove a logo: edit this array only.
 *    - `id`   → stable key (any unique string)
 *    - `src`  → path under /public (any format: .jpeg .png .webp .svg …)
 *    - `alt`  → optional; falls back to the generic i18n label + id
 */
export interface SuccessPartnerLogo {
  id: string;
  src: string;
  alt?: string;
}

export const successPartnerLogos: SuccessPartnerLogo[] = [
  { id: "1", src: "/partners/1-1.jpeg" },
  { id: "2", src: "/partners/2-1.jpeg" },
  { id: "3", src: "/partners/3-1.jpeg" },
  { id: "4", src: "/partners/4-1.jpeg" },
  { id: "5", src: "/partners/5-1.jpeg" },
  { id: "6", src: "/partners/6-1.jpeg" },
  { id: "7", src: "/partners/7-1.jpeg" },
  { id: "8", src: "/partners/8-1.jpeg" },
  { id: "10", src: "/partners/10-1.jpeg" },
  { id: "11", src: "/partners/11-1.jpeg" },
  { id: "12", src: "/partners/12-1.jpeg" },
  { id: "13", src: "/partners/13-1.jpeg" },
  { id: "14", src: "/partners/14-1.jpeg" },
  { id: "15", src: "/partners/15-1.jpeg" },
  { id: "16", src: "/partners/16-1.jpeg" },
  { id: "17", src: "/partners/17-1.jpeg" },
  { id: "18", src: "/partners/18-1.jpeg" },
  { id: "19", src: "/partners/19-1.jpeg" },
  { id: "20", src: "/partners/20-1.jpeg" },
  { id: "21", src: "/partners/21-1.jpeg" },
  { id: "22", src: "/partners/22-1.jpeg" },
  { id: "23", src: "/partners/23-1.jpeg" },
  { id: "24", src: "/partners/24-1.jpeg" },
  { id: "25", src: "/partners/25-1.jpeg" },
  { id: "26", src: "/partners/p26.png" },
  { id: "27", src: "/partners/p27.jpeg" },
  { id: "28", src: "/partners/p28.jpeg" },
];

/** Approximate total success partners (logos above are a featured selection) */
export const SUCCESS_PARTNERS_TOTAL = 50;

/**
 * Strategic partners — shown on the Partners page only.
 * Folder on disk: /public/statigic-partners (keep filenames in sync when editing).
 *
 * 👉 To add / replace / remove: edit this array only (same shape as successPartnerLogos).
 */
export type StrategicPartnerLogo = SuccessPartnerLogo;

export const strategicPartnerLogos: StrategicPartnerLogo[] = [
  { id: "sp1", src: "/statigic-partners/sp1.jpg" },
  {
    id: "sp2",
    src: "/statigic-partners/sp2.png",
    alt: "AL BATEL Consulting (Egypt) — الباتل للاستشارات (مصر)",
  },
  {
    id: "sp6",
    src: "/statigic-partners/sp6.png",
    alt: "AlBatel & Co. Professional Services (Saudi Arabia) — الباتل وشركاه للاستشارات المهنية (السعودية)",
  },
  { id: "sp3", src: "/statigic-partners/sp3.png" },
  { id: "sp4", src: "/statigic-partners/sp4.png" },
  { id: "sp5", src: "/statigic-partners/sp5.png" },
];

// ---------------------------------------------------------------------------
// Expertise page — publications & professional presence
// ---------------------------------------------------------------------------

/** Four highlight cards under the Expertise hero — copy in `t.expertisePage.strengths`. */
export const expertiseStrengths = [
  { key: "experience" as const, icon: "workspace_premium" },
  { key: "multidisciplinary" as const, icon: "groups" },
  { key: "regional" as const, icon: "public" },
  { key: "thoughtLeadership" as const, icon: "auto_stories" },
] as const;

export type ExpertiseStrengthKey = (typeof expertiseStrengths)[number]["key"];

export type ExpertisePublicationKey =
  | "footballEconomics"
  | "internalAuditCoso"
  | "corruptionSports"
  | "auditingFraudCases";

export const expertisePublications: {
  key: ExpertisePublicationKey;
  image: string;
  /** External details URL — null means the CTA is disabled */
  href: string | null;
}[] = [
  {
    key: "footballEconomics",
    image: "/Li1.png",
    href: "https://www.albatel-research.org/publications/football-economics",
  },
  {
    key: "internalAuditCoso",
    image: "/Li2.png",
    href: "https://www.albatel-research.org/publications/internal-audit",
  },
  {
    key: "corruptionSports",
    image: "/Li3.jpeg",
    href: "https://www.albatel-research.org/publications/corruption",
  },
  {
    key: "auditingFraudCases",
    image: "/Li4.jpeg",
    href: null,
  },
];

export type ExpertiseGalleryKey = "cairoFair" | "jarir" | "riyadhFair" | "universities";

export const expertiseGalleries: {
  key: ExpertiseGalleryKey;
  images: string[];
}[] = [
  {
    key: "cairoFair",
    images: ["/Cairo2.jpg", "/Cairo3.jpg", "/Cairo4.jpg"],
  },
  {
    key: "jarir",
    images: ["/Jarir.jpg"],
  },
  {
    key: "riyadhFair",
    images: ["/Riyad1.jpg", "/Riyad2.jpg", "/Riyad3.jpg", "/Riyad4.jpg"],
  },
  {
    key: "universities",
    images: [
      "/college1.jpg",
      "/college2.jpg",
      "/college3.jpg",
      "/college4.jpeg",
      "/college5.jpeg",
      "/college6.jpeg",
      "/college7.jpeg",
      "/college8.png",
    ],
  },
];

/**
 * Field moments with success partners — captions live under
 * `t.expertisePage.partnerMoments.captions[key]` when `captionKey` is set.
 */
export const expertisePartnerMoments: {
  src: string;
  captionKey?: "ahly" | "arkas" | "rastamani";
}[] = [
  { src: "/p1.jpeg", captionKey: "ahly" },
  { src: "/p2.jpeg", captionKey: "arkas" },
  { src: "/p3.jpeg", captionKey: "rastamani" },
  { src: "/p4.jpeg" },
  { src: "/p5.jpeg" },
  { src: "/p6.jpeg" },
  { src: "/p7.jpeg" },
  { src: "/p8.jpeg" },
  { src: "/p9.jpeg" },
  { src: "/p10.jpeg" },
  { src: "/p11.jpeg" },
];

// ---------------------------------------------------------------------------
// Services (bento grid layout config)
// ---------------------------------------------------------------------------

export type ServiceVariant = "default" | "primary" | "wide";

export interface ServiceConfig {
  id: "audit" | "tax" | "advisory" | "finance";
  icon: string;
  backgroundIcon?: string;
  variant: ServiceVariant;
  colSpan: 4 | 8;
}

export const services: ServiceConfig[] = [
  { id: "audit", icon: "verified", backgroundIcon: "finance_mode", variant: "wide", colSpan: 8 },
  { id: "tax", icon: "receipt_long", variant: "primary", colSpan: 4 },
  { id: "advisory", icon: "insights", variant: "default", colSpan: 4 },
  { id: "finance", icon: "account_balance", backgroundIcon: "monetization_on", variant: "wide", colSpan: 8 },
];

/** Icons for each navigable service (titles in `t.serviceItems`). */
const serviceIcons: Record<NavServiceKey, string> = {
  auditAndReview: "fact_check",
  bookkeeping: "menu_book",
  taxAndInternationalTax: "receipt_long",
  transferPricing: "compare_arrows",
  internalAudit: "policy",
  fraudExamination: "gavel",
  financialAssessment: "monitoring",
  feasibilityStudies: "query_stats",
  managementConsulting: "insights",
  corporateGovernance: "assured_workload",
  contractConsulting: "handshake",
};

/**
 * Full list of professional offerings for the Services page & detail routes.
 * Titles: `t.serviceItems` · short copy: `t.servicesPage.details` ·
 * long copy: `t.servicesPage.pages[key]`.
 */
export const serviceOfferings = navServices.map((service) => ({
  key: service.key,
  slug: service.slug,
  icon: serviceIcons[service.key],
  href: `${SERVICES_PAGE_HREF}/${service.slug}` as const,
}));

/** Featured corporate / institutional offering (also has its own detail page). */
export const corporateService = {
  key: "corporate" as const,
  slug: "corporate-institutions",
  icon: "domain",
  href: `${SERVICES_PAGE_HREF}/corporate-institutions` as const,
};

export type ServicePageKey = NavServiceKey | typeof corporateService.key;

export function getServiceBySlug(slug: string) {
  const offering = serviceOfferings.find((s) => s.slug === slug);
  if (offering) return offering;
  if (slug === corporateService.slug) return corporateService;
  return null;
}

export function getAllServiceSlugs(): string[] {
  return [...serviceOfferings.map((s) => s.slug), corporateService.slug];
}

// ---------------------------------------------------------------------------
// Sectors
// ---------------------------------------------------------------------------

export const sectors = [
  {
    id: "manufacturing" as const,
    image: {
      src: "/indust1.jpg",
    },
  },
  {
    id: "energy" as const,
    image: {
      src: "/indust2.jpg",
    },
  },
  {
    id: "realEstate" as const,
    image: {
      src: "/indust3.jpg",
    },
  },
];

/**
 * Industry sectors for the Services page carousel — content lives under
 * `t.servicesPage.sectorItems[key]`. Icon-led cards keep the brand identity
 * consistent regardless of imagery availability.
 */
export type ServiceSectorKey =
  | "manufacturing"
  | "energy"
  | "realEstate"
  | "financialServices"
  | "healthcare"
  | "retail"
  | "technology"
  | "hospitality"
  | "agriculture"
  | "publicSector"
  | "transport"
  | "education";

export const serviceSectors: { key: ServiceSectorKey; icon: string }[] = [
  { key: "manufacturing", icon: "factory" },
  { key: "energy", icon: "bolt" },
  { key: "realEstate", icon: "apartment" },
  { key: "financialServices", icon: "account_balance" },
  { key: "healthcare", icon: "local_hospital" },
  { key: "retail", icon: "shopping_bag" },
  { key: "technology", icon: "memory" },
  { key: "hospitality", icon: "hotel" },
  { key: "agriculture", icon: "agriculture" },
  { key: "publicSector", icon: "corporate_fare" },
  { key: "transport", icon: "local_shipping" },
  { key: "education", icon: "school" },
];

// ---------------------------------------------------------------------------
// Insights articles
// ---------------------------------------------------------------------------

export type InsightArticleId =
  | "thirdPartyRisk"
  | "meahcoRevenue"
  | "securitizationBubble"
  | "ias15Revenue";

export interface InsightArticleConfig {
  id: InsightArticleId;
  slug: string;
  image: string;
  icon: string;
  /** ISO date (YYYY-MM-DD) for Article schema + sitemap — edit to the real publish date */
  publishedAt: string;
}

/**
 * Insights articles — titles/excerpts/body live under `t.insights.articles[id]`.
 * Homepage shows the first two; the Insights page lists all.
 */
export const insightArticles: InsightArticleConfig[] = [
  {
    id: "thirdPartyRisk",
    slug: "third-party-risk-assessment-ey-breach",
    image: "/service.jpg",
    icon: "security",
    publishedAt: "2026-04-01",
  },
  {
    id: "meahcoRevenue",
    slug: "meahco-revenue-recognition-case",
    image: "/egypt.jpg",
    icon: "gavel",
    publishedAt: "2026-07-27",
  },
  {
    id: "securitizationBubble",
    slug: "egypt-real-estate-securitization",
    image: "/indust3.jpg",
    icon: "apartment",
    publishedAt: "2026-07-27",
  },
  {
    id: "ias15Revenue",
    slug: "ias-15-revenue-from-contracts",
    image: "/indust1.jpg",
    icon: "receipt_long",
    publishedAt: "2026-07-27",
  },
];

export function getInsightBySlug(slug: string) {
  return insightArticles.find((article) => article.slug === slug) ?? null;
}

export function getAllInsightSlugs() {
  return insightArticles.map((article) => article.slug);
}

// ---------------------------------------------------------------------------
// Footer links (labels from translations)
// ---------------------------------------------------------------------------

/**
 * Top services shown in the footer Quick Links column.
 * Labels come from `t.serviceItems[key]`.
 */
export const footerQuickServiceLinks = [
  { key: "auditAndReview" as const, href: "/services/audit-and-review" },
  { key: "taxAndInternationalTax" as const, href: "/services/tax" },
  { key: "corporateGovernance" as const, href: "/services/corporate-governance" },
  { key: "transferPricing" as const, href: "/services/transfer-pricing" },
  { key: "internalAudit" as const, href: "/services/internal-audit" },
] as const;

/** Legal footer links — Disclosure & Cookies anchor into the Privacy page. */
export const footerLegalLinks = [
  { key: "disclosure" as const, href: "/privacy#disclosure" },
  { key: "privacy" as const, href: "/privacy" },
  { key: "cookies" as const, href: "/privacy#cookies" },
];

export type SocialPlatform =
  | "linkedin"
  | "instagram"
  | "facebook"
  | "x"
  | "youtube"
  | "tiktok"
  | "whatsapp";

export interface SocialLink {
  platform: SocialPlatform;
  href: string;
}

/**
 * Unified social media accounts — one set shared across all branches.
 *
 * 👉 TO ADD SOCIAL MEDIA LINKS: paste each page URL into the matching `href`
 *    below (e.g. facebook: "https://www.facebook.com/your-page").
 *    While `href` is an empty string, the icon is shown but not clickable.
 */
export const socialLinks: SocialLink[] = [
  { platform: "facebook", href: "" },
  { platform: "instagram", href: "" },
  { platform: "x", href: "" },
  { platform: "youtube", href: "" },
  { platform: "tiktok", href: "" },
  { platform: "linkedin", href: "" },
];
