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
      <div className="inline-flex rounded-full border border-stone-300/80 bg-white/80 p-0.5 shadow-sm backdrop-blur-sm">
        <Link
          href={localeHref("en")}
          hrefLang="en"
          aria-current={locale === "en" ? "true" : undefined}
          className={[
            "rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
            locale === "en"
              ? "bg-stone-900 text-white"
              : "text-stone-600 hover:text-stone-900",
          ].join(" ")}
        >
          <span aria-hidden>🇺🇸</span> {t.language.en}
        </Link>
        <Link
          href={localeHref("es")}
          hrefLang="es"
          aria-current={locale === "es" ? "true" : undefined}
          className={[
            "rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
            locale === "es"
              ? "bg-stone-900 text-white"
              : "text-stone-600 hover:text-stone-900",
          ].join(" ")}
        >
          <span aria-hidden>🇪🇸</span> {t.language.es}
        </Link>
      </div>
    </nav>
  );
}
