import { companyProfile } from "@/data/home";
import { useLanguage } from "@/context/LanguageContext";
import { MaterialIcon } from "@/components/ui/MaterialIcon";

interface CompanyProfileLinkProps {
  /** "compact" = short label (top bar); "full" = "Download Company Profile" */
  variant?: "compact" | "full";
  className?: string;
  iconClassName?: string;
}

/**
 * Opens the company profile PDF in the visitor's current language
 * (Arabic file when the site is in Arabic, English otherwise).
 */
export function CompanyProfileLink({
  variant = "full",
  className = "",
  iconClassName = "text-base",
}: CompanyProfileLinkProps) {
  const { t, locale } = useLanguage();
  const label = variant === "compact" ? t.companyProfile.label : t.companyProfile.cta;

  return (
    <a
      href={companyProfile[locale]}
      target="_blank"
      rel="noopener noreferrer"
      title={t.companyProfile.hint}
      aria-label={`${t.companyProfile.cta} (${t.companyProfile.hint})`}
      className={className}
    >
      <MaterialIcon name="picture_as_pdf" className={iconClassName} />
      <span>{label}</span>
    </a>
  );
}
