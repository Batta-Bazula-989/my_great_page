// URL slugs of the About page and the service pages in every language. Kept apart from the page text so
// routing and links never wait for a language's content to load. Lowercase ASCII kebab-case, unique in
// the language and never the same as an article slug (the content checks enforce both).
import type { Locale } from "../types";
import type { ServiceId } from "./types";
import { localePath } from "@/i18n/config";

export type SitePageId = "about" | ServiceId;

export const SITE_SLUGS: Record<Locale, Record<SitePageId, string>> = {
  en: { about: "about", lead: "lead-automation", crm: "crm-automation", support: "support-automation" },
  de: { about: "ueber-mich", lead: "lead-automatisierung", crm: "crm-automatisierung", support: "support-automatisierung" },
  fr: { about: "a-propos", lead: "automatisation-leads", crm: "automatisation-crm", support: "automatisation-support-client" },
  es: { about: "sobre-mi", lead: "automatizacion-leads", crm: "automatizacion-crm", support: "automatizacion-atencion-cliente" },
  nl: { about: "over-mij", lead: "leadautomatisering", crm: "crm-automatisering", support: "klantenservice-automatisering" },
  pl: { about: "o-mnie", lead: "automatyzacja-leadow", crm: "automatyzacja-crm", support: "automatyzacja-obslugi-klienta" },
  sv: { about: "om-mig", lead: "leadautomatisering", crm: "crm-automatisering", support: "kundtjanst-automatisering" },
};

export const SITE_PAGE_IDS: SitePageId[] = ["about", "lead", "crm", "support"];

// The page id behind a slug in a language, if it is one of these pages.
export const sitePageBySlug = (locale: Locale, slug: string | undefined): SitePageId | undefined =>
  SITE_PAGE_IDS.find((id) => SITE_SLUGS[locale][id] === slug);

export const sitePagePath = (locale: Locale, id: SitePageId) => localePath(locale, SITE_SLUGS[locale][id]);

// The About section on how the guides are researched, drafted with AI and checked (its `anchor` in every
// language). Every guide links to it next to the byline.
export const GUIDE_POLICY_ANCHOR = "how-i-write-the-guides";
export const guidePolicyPath = (locale: Locale) => `${sitePagePath(locale, "about")}#${GUIDE_POLICY_ANCHOR}`;
