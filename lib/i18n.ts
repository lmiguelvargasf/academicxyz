export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export function resolveLocale(value?: string | null): Locale {
  if (value === "es") return "es";
  return "en";
}

export function localeHref(locale: Locale): string {
  return `/?lang=${locale}`;
}
