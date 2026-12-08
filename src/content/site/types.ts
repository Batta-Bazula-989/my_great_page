// Shape of the About page and the three service pages. English lives in ./en.ts; every other language
// mirrors it in ./<locale>.ts (same sections, same block types in the same order, same number of FAQs).
// URL slugs are in ./slugs.ts, and which packages, guides and recent work each service page shows is in
// ./config.ts, so translations only carry text.
import type { Block, Faq } from "../types";

export type ServiceId = "lead" | "crm" | "support";
export const SERVICE_IDS: ServiceId[] = ["lead", "crm", "support"];

export interface SiteSection {
  heading: string; // rendered as <h2>
  anchor?: string; // the <h2>'s id, the same in every language, for links from other pages; else derived from the heading
  blocks: Block[];
}

interface SitePageBase {
  navLabel: string; // footer menu and breadcrumb (≤ 34 chars)
  title: string; // <title> (≤ 60 chars)
  description: string; // meta description (120–160 chars)
  eyebrow: string;
  h1: string;
  intro: string; // answer-first summary under the H1
  sections: SiteSection[];
}

export type ServicePageContent = SitePageBase & {
  faqs: Faq[];
};

export type AboutPageContent = SitePageBase;

export interface SitePages {
  about: AboutPageContent;
  services: Record<ServiceId, ServicePageContent>;
}
