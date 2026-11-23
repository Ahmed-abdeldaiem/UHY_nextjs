import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  reactStrictMode: true,
  /**
   * Sub-path i18n routing: English at "/about", Arabic at "/ar/about".
   * Each language gets its own crawlable URL (hreflang is emitted in SiteLayout).
   * No automatic Accept-Language redirect — English stays the default at "/".
   */
  i18n: {
    locales: ["en", "ar"],
    defaultLocale: "en",
    localeDetection: false,
  },
  images: {
    // Allow hero/section images hosted on Google CDN
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/**",
      },
    ],
  },
  /** Legacy / placeholder routes → permanent server-side redirects (SEO-safe). */
  async redirects() {
    return [
      { source: "/cookies", destination: "/privacy#cookies", permanent: true },
      { source: "/disclosure", destination: "/privacy#disclosure", permanent: true },
      { source: "/rfp", destination: "/contact", permanent: true },
    ];
  },
  async rewrites() {
    return [
      { source: "/sitemap.xml", destination: "/api/sitemap" },
      { source: "/robots.txt", destination: "/api/robots" },
    ];
  },
};

export default nextConfig;
