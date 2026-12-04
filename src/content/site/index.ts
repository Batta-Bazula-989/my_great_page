// Text of the About page and the service pages: one download per language, loaded when one of those pages
// is first shown (route-loading.ts preloads it before the first render). Build-time code gets every
// language at once from ./all.ts.
import type { Locale } from "../types";
import type { SitePages } from "./types";
import { suspend } from "@/lib/suspend";

const loaders: Record<Locale, () => Promise<{ default: SitePages }>> = {
  en: () => import("./en"),
  de: () => import("./de"),
  fr: () => import("./fr"),
  es: () => import("./es"),
  it: () => import("./it"),
  nl: () => import("./nl"),
  pl: () => import("./pl"),
  sv: () => import("./sv"),
};

const loaded: Partial<Record<Locale, SitePages>> = {};
const pending: Partial<Record<Locale, Promise<void>>> = {};

export const loadSitePages = (locale: Locale): Promise<void> =>
  (pending[locale] ??= loaders[locale]().then((m) => {
    loaded[locale] = m.default;
  }));

// Used by ./all.ts, so build-time code never waits.
export const registerSitePages = (all: Record<Locale, SitePages>) => {
  Object.assign(loaded, all);
  for (const locale of Object.keys(all) as Locale[]) pending[locale] ??= Promise.resolve();
};

// A language's About and service page text. Suspends until it has loaded.
export const sitePages = (locale: Locale): SitePages => loaded[locale] ?? suspend(loadSitePages(locale));

// Source file of a language's site pages, relative to the project root (the pre-renderer preloads it).
export const sitePagesFile = (locale: Locale) => `src/content/site/${locale}.ts`;
