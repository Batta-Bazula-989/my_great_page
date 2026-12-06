// URLs of the case studies, kept apart from their text (caseStudies.ts) so the menus, in-text links and
// "Recent work" cards that point at them don't download it. The content checks keep the two in step.
// Case studies are English only: every language links to the English pages.

export const CASE_STUDIES_PATH = "case-studies";

export const CASE_STUDY_SLUGS = ["crm-call-meeting-reply-logging", "fulfilment-center-dashboard"] as const;
export type CaseStudySlug = (typeof CASE_STUDY_SLUGS)[number];

// "/case-studies/" (the list, a folder page like /tools/) or "/case-studies/<slug>"
export const caseStudyPath = (slug?: string) => (slug ? `/${CASE_STUDIES_PATH}/${slug}` : `/${CASE_STUDIES_PATH}/`);

export const isCaseStudySlug = (slug: string): slug is CaseStudySlug => (CASE_STUDY_SLUGS as readonly string[]).includes(slug);

// Link text on English pages that point here (homepage and service page "Recent work" cards, the footer).
export const CASE_STUDY_LINKS = { index: "Case studies", one: "Read the case study" };
