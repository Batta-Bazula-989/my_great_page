import type { Locale } from "@/content/types";

export interface LocaleInfo {
  code: Locale;
  name: string; // native name, shown in the language switcher
  dateLocale: string; // BCP 47 tag for dates and <html lang>
  ogLocale: string;
}

// English stays at the root; other languages live under /<code>/.
export const LOCALES: LocaleInfo[] = [
  { code: "en", name: "English", dateLocale: "en-US", ogLocale: "en_US" },
  { code: "de", name: "Deutsch", dateLocale: "de-DE", ogLocale: "de_DE" },
  { code: "fr", name: "Français", dateLocale: "fr-FR", ogLocale: "fr_FR" },
  { code: "es", name: "Español", dateLocale: "es-ES", ogLocale: "es_ES" },
  { code: "it", name: "Italiano", dateLocale: "it-IT", ogLocale: "it_IT" },
  { code: "nl", name: "Nederlands", dateLocale: "nl-NL", ogLocale: "nl_NL" },
  { code: "pl", name: "Polski", dateLocale: "pl-PL", ogLocale: "pl_PL" },
  { code: "sv", name: "Svenska", dateLocale: "sv-SE", ogLocale: "sv_SE" },
];

export const DEFAULT_LOCALE: Locale = "en";

// Languages whose blog guides (and blog index) are in Google's index. The guides are translated from English
// with AI, and Google expects a person to review a translation before it is published for search. Add a
// language here only after a native speaker has reviewed its guides. Until then they stay on the site for
// readers, but are marked noindex and left out of the sitemap and the hreflang links (scripts/prerender.mjs).
// The homepage, service pages, About page and calculators are indexed in every language.
export const INDEXED_GUIDE_LOCALES: readonly Locale[] = ["en"];
export const guidesIndexed = (locale: Locale) => INDEXED_GUIDE_LOCALES.includes(locale);

// The article index, at /blog and /<locale>/blog. It was /resources until November 2026; the server redirects the old URLs.
export const BLOG_PATH = "blog";

export const localeInfo = (code: Locale) => LOCALES.find((l) => l.code === code)!;

// "/" + optional locale prefix + path. Locale homes end with a slash (/de/) so static hosting
// serves dist/de/index.html without a redirect.
export const localePath = (locale: Locale, path = "") => {
  const clean = path.replace(/^\/+/, "");
  if (locale === DEFAULT_LOCALE) return `/${clean}`;
  return clean ? `/${locale}/${clean}` : `/${locale}/`;
};

// Locale from a URL path ("/de/..." → "de"); anything without a known prefix is English.
export const localeFromPath = (pathname: string): Locale => {
  const first = pathname.split("/")[1];
  return LOCALES.find((l) => l.code === first && l.code !== DEFAULT_LOCALE)?.code ?? DEFAULT_LOCALE;
};
