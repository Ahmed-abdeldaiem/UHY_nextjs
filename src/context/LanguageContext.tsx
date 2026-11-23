import { createContext, useCallback, useContext, useEffect, useMemo, type ReactNode } from "react";
import { useRouter } from "next/router";
import {
  DEFAULT_LOCALE,
  translations,
  type Locale,
  type TranslationKeys,
} from "@/data/i18n/translations";

interface LanguageContextValue {
  locale: Locale;
  t: TranslationKeys;
  isRtl: boolean;
  toggleLanguage: () => void;
  setLocale: (locale: Locale) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function toLocale(value: string | undefined): Locale {
  return value === "ar" ? "ar" : DEFAULT_LOCALE;
}

/**
 * Site-wide language state — driven by the URL (Next.js i18n routing):
 * "/about" is English, "/ar/about" is Arabic. The server renders the right
 * language from the first byte, so crawlers and visitors never see a flash.
 *
 * Switching language is a client-side navigation to the same page in the
 * other locale (no full reload; both translation sets are already bundled).
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const locale = toLocale(router.locale);

  // <html lang/dir> are set on the server in _document; keep them in sync
  // after client-side switches (the document itself is not re-rendered).
  useEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);

  const setLocale = useCallback(
    (next: Locale) => {
      if (next === toLocale(router.locale)) return;
      const { pathname, query, asPath } = router;
      void router.push({ pathname, query }, asPath, { locale: next, scroll: false });
    },
    [router],
  );

  const toggleLanguage = useCallback(() => {
    setLocale(locale === "en" ? "ar" : "en");
  }, [locale, setLocale]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      t: translations[locale] as TranslationKeys,
      isRtl: locale === "ar",
      toggleLanguage,
      setLocale,
    }),
    [locale, toggleLanguage, setLocale],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

/** Access translations and language controls from any component */
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
