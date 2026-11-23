import Head from "next/head";
import { useRouter } from "next/router";
import { type ReactNode } from "react";
import { assets } from "@/data/home";
import { useLanguage } from "@/context/LanguageContext";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import {
  absoluteAssetUrl,
  localizedUrl,
  SITE_LOCALES,
  buildOrganizationJsonLd,
  buildWebSiteJsonLd,
} from "@/lib/seo";

interface SiteLayoutProps {
  children: ReactNode;
  /** Page <title> — pass translated string from useLanguage().t */
  title?: string;
  /** Meta description for SEO */
  description?: string;
  /**
   * Canonical path (e.g. "/about"). Defaults to the current router pathname
   * so every page gets a correct absolute canonical automatically.
   */
  path?: string;
  /** Optional Open Graph / Twitter image path — defaults to assets.ogDefault (1200×630) */
  ogImage?: string;
  /** Hide page from search engines (placeholders / drafts) */
  noIndex?: boolean;
  /** Extra JSON-LD objects (Article, BreadcrumbList, …) */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

function imageMimeType(assetPath: string): string {
  const lower = assetPath.toLowerCase();
  if (lower.endsWith(".png")) return "image/png";
  if (lower.endsWith(".webp")) return "image/webp";
  if (lower.endsWith(".gif")) return "image/gif";
  return "image/jpeg";
}

/**
 * Shared page shell: navbar + main + footer, with brand SEO defaults.
 * Favicon uses logos.share; default OG card is assets.ogDefault (1200×630). UI keeps logos.icon.
 */
export function SiteLayout({
  children,
  title,
  description,
  path,
  ogImage,
  noIndex = false,
  jsonLd,
}: SiteLayoutProps) {
  const router = useRouter();
  const { t, locale } = useLanguage();
  const siteName = t.meta.siteName;
  const pageTitle = title ?? t.meta.homeTitle;
  const pageDescription = description ?? t.meta.homeDescription;
  const ogLocale = locale === "ar" ? "ar_EG" : "en_US";
  const altLocale = locale === "ar" ? "en_US" : "ar_EG";

  const resolvedPath =
    path ??
    (typeof router.asPath === "string"
      ? router.asPath.split("?")[0].split("#")[0]
      : "/");
  const pagePath = resolvedPath === "" ? "/" : resolvedPath;
  // Each language is its own canonical URL; hreflang links the pair together.
  const canonical = localizedUrl(pagePath, locale);
  const sharePath = ogImage ?? assets.ogDefault;
  const shareImage = absoluteAssetUrl(sharePath);
  const shareMime = imageMimeType(sharePath);
  const isDefaultShare = !ogImage;

  const structuredData = [
    buildOrganizationJsonLd(siteName),
    buildWebSiteJsonLd(siteName),
    ...(jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : []),
  ];

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="application-name" content={siteName} />
        <meta name="author" content={siteName} />
        <meta
          name="robots"
          content={noIndex ? "noindex, nofollow" : "index, follow, max-image-preview:large"}
        />
        <link rel="canonical" href={canonical} />
        {SITE_LOCALES.map((code) => (
          <link key={code} rel="alternate" hrefLang={code} href={localizedUrl(pagePath, code)} />
        ))}
        <link rel="alternate" hrefLang="x-default" href={localizedUrl(pagePath, "en")} />

        {/* Favicon + manifest are declared once in _document.tsx (stable ICO/PNG). */}

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={siteName} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={canonical} />
        <meta property="og:locale" content={ogLocale} />
        <meta property="og:locale:alternate" content={altLocale} />
        <meta property="og:image" content={shareImage} />
        <meta property="og:image:type" content={shareMime} />
        {isDefaultShare ? (
          <>
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />
          </>
        ) : null}
        <meta property="og:image:alt" content={siteName} />

        {/* Twitter / X */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={shareImage} />
        <meta name="twitter:image:alt" content={siteName} />

        {structuredData.map((data, index) => (
          <script
            // eslint-disable-next-line react/no-danger
            key={`ld-json-${index}`}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
          />
        ))}
      </Head>
      <SiteHeader />
      <main style={{ paddingTop: "var(--site-header-height)" }}>{children}</main>
      <Footer />
      <FloatingActions />
    </>
  );
}
