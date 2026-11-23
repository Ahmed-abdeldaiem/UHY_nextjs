import Link from "next/link";
import { officialContact } from "@/data/home";
import { useLanguage } from "@/context/LanguageContext";
import { MaterialIcon } from "@/components/ui/MaterialIcon";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { CompanyProfileLink } from "@/components/ui/CompanyProfileLink";

/**
 * Slim utility bar above the main navigation — Contact Partner CTA + official email + WhatsApp.
 * Layout is locked LTR in both locales: CTA left, contacts right.
 */
export function TopBar() {
  const { t } = useLanguage();

  return (
    <div className="bg-[#3D1A5C] py-1 text-on-primary border-b border-on-primary/10">
      <div
        dir="ltr"
        className="flex items-center justify-between gap-2 sm:gap-4 px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto min-h-9 md:h-10 py-1 md:py-0"
      >
        <Link
          href="/contact"
          aria-label={t.offices.contactPartner}
          className="group shrink-0 inline-flex items-center gap-2 rounded-full border border-on-primary/20 bg-on-primary/5 py-1 pl-1.5 pr-3 backdrop-blur-sm transition-all duration-300 hover:border-secondary-fixed/50 hover:bg-on-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-fixed"
        >
          <span className="flex items-center justify-center w-5 h-5 md:w-6 md:h-6 rounded-full bg-[#ff9100] text-[#3D1A5C] transition-transform duration-300 group-hover:scale-105">
            <MaterialIcon name="support_agent" className="text-[13px] md:text-sm" />
          </span>
          <span className="text-[11px] md:text-xs font-semibold text-surface-white whitespace-nowrap">
            {t.offices.contactPartner}
          </span>
          <MaterialIcon
            name="arrow_forward"
            className="text-sm text-on-primary/70 transition-transform duration-300 group-hover:translate-x-0.5"
          />
        </Link>

        <div className="flex items-center gap-3 sm:gap-4 md:gap-6 min-w-0 overflow-x-auto scrollbar-none">
          {/* Company profile PDF (language-aware) — hidden on very small screens to keep the bar tidy */}
          <CompanyProfileLink
            variant="compact"
            className="hidden sm:inline-flex items-center gap-1.5 shrink-0 text-[11px] md:text-xs font-semibold text-surface-white hover:text-[#ff9100] transition-colors"
            iconClassName="text-sm text-[#ff9100]"
          />

          {/* Official email */}
          <a
            href={`mailto:${officialContact.email}`}
            className="inline-flex items-center gap-1.5 shrink-0 text-[10px] sm:text-[11px] md:text-xs text-on-primary/85 hover:text-surface-white transition-colors"
          >
            <MaterialIcon name="mail" className="text-xs sm:text-sm text-[#ff9100] opacity-95" />
            <span className="font-medium truncate max-w-[10rem] sm:max-w-none">
              {officialContact.email}
            </span>
          </a>

          {/* Official WhatsApp */}
          <a
            href={officialContact.whatsapp.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="inline-flex items-center gap-1.5 shrink-0 text-[10px] sm:text-[11px] md:text-xs text-on-primary/85 hover:text-surface-white transition-colors"
          >
            <BrandIcon platform="whatsapp" className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#25D366]" />
            <span className="font-medium" dir="ltr">
              {officialContact.whatsapp.display}
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
