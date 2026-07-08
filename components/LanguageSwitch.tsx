import Link from "next/link";
import { localeHref, type Locale } from "@/lib/i18n";
import { getTranslations } from "@/lib/translations";

type LanguageSwitchProps = {
  locale: Locale;
};

export function LanguageSwitch({ locale }: LanguageSwitchProps) {
  const t = getTranslations(locale);

  return (
    <nav aria-label={t.language.label}>
      <div className="inline-flex rounded-md border border-mist bg-paper p-0.5">
        <Link
          href={localeHref("en")}
          hrefLang="en"
          aria-current={locale === "en" ? "true" : undefined}
          className={[
            "rounded px-3 py-1.5 text-sm font-medium transition-colors",
            locale === "en"
              ? "bg-ink text-paper"
              : "text-slate hover:text-ink",
          ].join(" ")}
        >
          <span aria-hidden>🇺🇸</span> {t.language.en}
        </Link>
        <Link
          href={localeHref("es")}
          hrefLang="es"
          aria-current={locale === "es" ? "true" : undefined}
          className={[
            "rounded px-3 py-1.5 text-sm font-medium transition-colors",
            locale === "es"
              ? "bg-ink text-paper"
              : "text-slate hover:text-ink",
          ].join(" ")}
        >
          <span aria-hidden>🇪🇸</span> {t.language.es}
        </Link>
      </div>
    </nav>
  );
}
