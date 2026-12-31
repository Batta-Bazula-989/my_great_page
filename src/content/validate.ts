// Content checks run at build time (scripts/prerender.mjs) and by scripts/check-content.mjs.
// Translations must mirror the English page exactly in structure and sources, so a translation
// can't silently drop or add a fact.
import { englishPage, rawPagesByLocale as pagesByLocale } from "./all";
import type { Block, Locale, TranslatedPage } from "./types";
import { PACKAGES } from "@/lib/pricing";
import { dictionaries } from "@/i18n/all";
import { TOOL_IDS } from "@/tools/ids";
import { sitePagesByLocale } from "./site/all";
import { RECENT_WORK_GUIDES, SERVICE_CONFIG } from "./site/config";
import { GUIDE_POLICY_ANCHOR, SITE_PAGE_IDS, SITE_SLUGS } from "./site/slugs";
import { SERVICE_IDS, type SiteSection } from "./site/types";
import { BLOG_PATH } from "@/i18n/config";
import { hasBrokenLinkSyntax, inlineLinkTargets, linkableStrings } from "./inlineLinks";
import { CASE_STUDIES, CASE_STUDY_INDEX } from "./caseStudies";
import { CASE_STUDY_SLUGS, isCaseStudySlug } from "./caseStudyPaths";

const priceTokens = (p: TranslatedPage) => (JSON.stringify(p).match(/\{\{price:\w+\}\}/g) ?? []).sort();

const blockShape = (b: Block) => {
  switch (b.type) {
    case "ul":
    case "ol":
      return `${b.type}:${b.items.length}`;
    case "table":
      return `table:${b.head.length}x${b.rows.length}:${b.rows.map((r) => r.length).join(",")}:${b.caption ? "c" : ""}`;
    default:
      return b.type;
  }
};

// In-text links (src/content/inlineLinks.ts) must point at a page that exists, and appear only where the
// renderer turns them into links; anywhere else the reader would see the raw brackets.
const linkTargetOk = (target: string, self?: string) => {
  if (target.startsWith("tool:")) return (TOOL_IDS as string[]).includes(target.slice(5));
  if (target.startsWith("site:")) return (SITE_PAGE_IDS as string[]).includes(target.slice(5));
  if (target.startsWith("case:")) return isCaseStudySlug(target.slice(5)) && target !== self;
  return !!englishPage(target) && target !== self;
};

const inlineLinkProblems = (blocks: Block[], self?: string): string[] => {
  const problems: string[] = [];
  for (const b of blocks) {
    for (const text of linkableStrings(b)) {
      for (const target of inlineLinkTargets(text))
        if (!linkTargetOk(target, self))
          problems.push(
            `bad in-text link target: ${target} (use another page's English slug, tool:<id>, site:<about|lead|crm|support> or case:<slug>)`,
          );
      if (hasBrokenLinkSyntax(text)) problems.push(`broken in-text link syntax: ${text.slice(0, 80)}`);
    }
    if (b.type === "table")
      for (const text of [b.caption ?? "", ...b.head])
        if (text.includes("](")) problems.push(`links don't work in a table caption or header: ${text.slice(0, 60)}`);
  }
  return problems;
};

const pageProblems = (locale: Locale, p: TranslatedPage, slugs: Set<string>, keys: Set<string>): string[] => {
  const problems: string[] = [];
  const where = `[${locale}/${p.slug}]`;
  if (slugs.has(p.slug)) problems.push(`${where} duplicate slug`);
  slugs.add(p.slug);
  if (keys.has(p.key)) problems.push(`${where} duplicate key ${p.key}`);
  keys.add(p.key);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug)) problems.push(`${where} slug must be lowercase ASCII kebab-case`);
  if (p.title.length > 60) problems.push(`${where} title is ${p.title.length} chars (max 60)`);
  if (p.description.length < 120 || p.description.length > 160)
    problems.push(`${where} description is ${p.description.length} chars (want 120–160)`);
  if (p.navLabel.length > 34) problems.push(`${where} navLabel is ${p.navLabel.length} chars (max 34)`);
  if (p.sources.length === 0) problems.push(`${where} has no sources`);
  for (const s of p.sources) if (!/^https:\/\//.test(s.url)) problems.push(`${where} source is not https: ${s.url}`);
  if (p.faqs.length === 0) problems.push(`${where} has no FAQs`);
  for (const r of p.related)
    if (!englishPage(r) || r === p.key) problems.push(`${where} bad related key: ${r} (use English slugs)`);

  // Published dates and section links live on the English page; translations inherit both.
  const sectionLinks = p.sections.flatMap((s) => s.links ?? []);
  if (locale === "en") {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(p.published ?? ""))
      problems.push(`${where} needs published: "YYYY-MM-DD" (the day the page first went live)`);
    for (const link of sectionLinks) {
      const tool = link.startsWith("tool:") ? link.slice(5) : null;
      const ok = tool ? (TOOL_IDS as string[]).includes(tool) : !!englishPage(link) && link !== p.key;
      if (!ok) problems.push(`${where} bad section link: ${link} (use an English slug or tool:${TOOL_IDS.join("|tool:")})`);
    }
  } else {
    if (p.published) problems.push(`${where} remove published: translations use the English page's date`);
    if (sectionLinks.length) problems.push(`${where} remove section links: translations use the English page's links`);
  }

  for (const token of priceTokens(p))
    if (!PACKAGES.some((pkg) => token === `{{price:${pkg.id}}}`)) problems.push(`${where} unknown price token ${token}`);

  for (const problem of inlineLinkProblems(p.sections.flatMap((s) => s.blocks), p.key)) problems.push(`${where} ${problem}`);
  const plainFields = [p.title, p.description, p.navLabel, p.h1, p.intro, ...p.keyFacts, ...p.sections.map((s) => s.heading), ...p.faqs.flatMap((f) => [f.q, f.a])];
  for (const text of plainFields)
    if (text.includes("](")) problems.push(`${where} in-text links only work in section blocks: ${text.slice(0, 60)}`);

  if (locale === "en") return problems;

  const en = englishPage(p.key);
  if (!en) return [...problems, `${where} key "${p.key}" is not an English slug`];
  const must = (ok: boolean, msg: string) => ok || problems.push(`${where} ${msg}`);
  must(p.category === en.category, `category must be "${en.category}"`);
  must(p.updated === en.updated, `updated must be "${en.updated}"`);
  must(p.related.join() === en.related.join(), `related must be unchanged: ${en.related.join(", ")}`);
  must(p.keyFacts.length === en.keyFacts.length, `keyFacts: ${p.keyFacts.length}, English has ${en.keyFacts.length}`);
  must(p.faqs.length === en.faqs.length, `faqs: ${p.faqs.length}, English has ${en.faqs.length}`);
  must(
    p.sources.map((s) => s.url).join() === en.sources.map((s) => s.url).join(),
    "sources must have the same URLs in the same order as English",
  );
  must(priceTokens(p).join() === priceTokens(en).join(), "price tokens must match English");
  must(p.sections.length === en.sections.length, `sections: ${p.sections.length}, English has ${en.sections.length}`);
  p.sections.forEach((s, i) => {
    const e = en.sections[i];
    if (!e) return;
    const got = s.blocks.map(blockShape).join(" ");
    const want = e.blocks.map(blockShape).join(" ");
    must(got === want, `section ${i + 1} blocks differ from English.\n      got:  ${got}\n      want: ${want}`);
  });
  return problems;
};

// Tool pages: URL-safe, unique slugs and search-snippet-sized titles and descriptions in every language.
const toolProblems = (locale: Locale): string[] => {
  const problems: string[] = [];
  const t = dictionaries[locale].tools;
  const slugs = new Set<string>();
  for (const page of [t.hub, ...TOOL_IDS.map((id) => t[id])]) {
    const where = `[${locale}/tools/${page.slug}]`;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(page.slug)) problems.push(`${where} slug must be lowercase ASCII kebab-case`);
    if (slugs.has(page.slug)) problems.push(`${where} duplicate slug`);
    slugs.add(page.slug);
    if (page.metaTitle.length > 60) problems.push(`${where} metaTitle is ${page.metaTitle.length} chars (max 60)`);
    if (page.metaDescription.length < 120 || page.metaDescription.length > 160)
      problems.push(`${where} metaDescription is ${page.metaDescription.length} chars (want 120–160)`);
  }
  return problems;
};

// About and service pages: snippet-sized titles and descriptions, URL-safe slugs that don't clash with
// articles, and translations that mirror the English structure (sections, block types, FAQs, prices).
const sectionShape = (sections: SiteSection[]) =>
  sections.map((s) => `${s.anchor ? `#${s.anchor} ` : ""}${s.blocks.map(blockShape).join(" ")}`).join(" | ");
const sitePageProblems = (locale: Locale): string[] => {
  const problems: string[] = [];
  const pages = sitePagesByLocale[locale];
  const en = sitePagesByLocale.en;
  const articleSlugs = new Set(pagesByLocale[locale].map((p) => p.slug));
  const seen = new Set<string>();
  for (const id of SITE_PAGE_IDS) {
    const where = `[${locale}/${SITE_SLUGS[locale][id]}]`;
    const slug = SITE_SLUGS[locale][id];
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) problems.push(`${where} slug must be lowercase ASCII kebab-case`);
    if (seen.has(slug) || articleSlugs.has(slug) || slug === BLOG_PATH || slug === dictionaries[locale].tools.hub.slug)
      problems.push(`${where} slug clashes with another page`);
    seen.add(slug);
    const page = id === "about" ? pages.about : pages.services[id];
    const english = id === "about" ? en.about : en.services[id];
    if (page.title.length > 60) problems.push(`${where} title is ${page.title.length} chars (max 60)`);
    if (page.description.length < 120 || page.description.length > 160)
      problems.push(`${where} description is ${page.description.length} chars (want 120–160)`);
    if (page.navLabel.length > 34) problems.push(`${where} navLabel is ${page.navLabel.length} chars (max 34)`);
    for (const s of page.sections) for (const problem of inlineLinkProblems(s.blocks)) problems.push(`${where} ${problem}`);
    if (id === "about" && !page.sections.some((s) => s.anchor === GUIDE_POLICY_ANCHOR))
      problems.push(`${where} no section has the anchor "${GUIDE_POLICY_ANCHOR}", which every guide links to`);
    const tokens = (x: unknown) => (JSON.stringify(x).match(/\{\{price:\w+\}\}/g) ?? []).sort().join();
    for (const token of JSON.stringify(page).match(/\{\{price:\w+\}\}/g) ?? [])
      if (!PACKAGES.some((pkg) => token === `{{price:${pkg.id}}}`)) problems.push(`${where} unknown price token ${token}`);
    if (locale === "en") continue;
    if (tokens(page) !== tokens(english)) problems.push(`${where} price tokens must match English`);
    if (sectionShape(page.sections) !== sectionShape(english.sections))
      problems.push(
        `${where} sections differ from English.\n      got:  ${sectionShape(page.sections)}\n      want: ${sectionShape(english.sections)}`,
      );
    const faqCount = (x: object) => ("faqs" in x && Array.isArray(x.faqs) ? x.faqs.length : 0);
    if (faqCount(page) !== faqCount(english))
      problems.push(`${where} faqs: ${faqCount(page)}, English has ${faqCount(english)}`);
  }
  return problems;
};

// Case studies (English only): snippet-sized titles and descriptions, one page per slug in caseStudyPaths.ts,
// and in-text links that resolve.
const caseStudyProblems = (): string[] => {
  const problems: string[] = [];
  const slugs = CASE_STUDIES.map((c) => c.slug);
  if (slugs.join() !== CASE_STUDY_SLUGS.join())
    problems.push(`[case studies] slugs must match CASE_STUDY_SLUGS in caseStudyPaths.ts, in the same order: ${slugs.join(", ")}`);
  const pages = [{ slug: "", ...CASE_STUDY_INDEX }, ...CASE_STUDIES];
  for (const c of pages) {
    const where = `[case-studies/${c.slug}]`;
    if (c.title.length > 60) problems.push(`${where} title is ${c.title.length} chars (max 60)`);
    if (c.description.length < 120 || c.description.length > 160)
      problems.push(`${where} description is ${c.description.length} chars (want 120–160)`);
    if (c.navLabel.length > 34) problems.push(`${where} navLabel is ${c.navLabel.length} chars (max 34)`);
  }
  for (const c of CASE_STUDIES) {
    const where = `[case-studies/${c.slug}]`;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(c.published)) problems.push(`${where} published must be "YYYY-MM-DD"`);
    const blocks = [...c.sections.flatMap((s) => s.blocks), ...c.help];
    for (const problem of inlineLinkProblems(blocks, `case:${c.slug}`)) problems.push(`${where} ${problem}`);
    for (const text of [c.title, c.description, c.h1, c.intro, ...c.facts.flatMap((f) => [f.label, f.value]), ...c.sections.map((s) => s.heading)])
      if (text.includes("](")) problems.push(`${where} in-text links only work in section blocks: ${text.slice(0, 60)}`);
  }
  return problems;
};

// Links in the service page config must point at English article slugs or calculators.
const configProblems = (): string[] => {
  const ok = (link: string) => (link.startsWith("tool:") ? (TOOL_IDS as string[]).includes(link.slice(5)) : !!englishPage(link));
  const links = [...SERVICE_IDS.flatMap((id) => [...SERVICE_CONFIG[id].guides, ...SERVICE_CONFIG[id].homeGuides]), ...RECENT_WORK_GUIDES.filter((g) => g !== undefined)];
  return links.filter((link) => !ok(link)).map((link) => `[site config] unknown guide link: ${link}`);
};

export const contentProblems = (only?: Locale): string[] => {
  const problems: string[] = only ? [] : [...configProblems(), ...caseStudyProblems()];
  for (const locale of Object.keys(pagesByLocale) as Locale[]) {
    if (only && locale !== only) continue;
    problems.push(...toolProblems(locale));
    problems.push(...sitePageProblems(locale));
    const meta = dictionaries[locale].meta;
    if (meta.homeTitle.length > 60) problems.push(`[${locale}/home] title is ${meta.homeTitle.length} chars (max 60)`);
    if (meta.homeDescription.length < 120 || meta.homeDescription.length > 160)
      problems.push(`[${locale}/home] description is ${meta.homeDescription.length} chars (want 120–160)`);
  }
  for (const locale of Object.keys(pagesByLocale) as Locale[]) {
    if (only && locale !== only) continue;
    const slugs = new Set<string>();
    const keys = new Set<string>();
    for (const p of pagesByLocale[locale]) problems.push(...pageProblems(locale, p, slugs, keys));
    if (locale !== "en")
      for (const en of pagesByLocale.en)
        if (!keys.has(en.key)) problems.push(`[${locale}] missing translation of ${en.key}`);
  }
  return problems;
};
