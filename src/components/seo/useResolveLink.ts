import { pageByKey } from "@/content";
import type { Locale } from "@/content/types";
import { useDict } from "@/i18n";
import { localePath } from "@/i18n/config";
import { TOOL_IDS, toolPath, type ToolId } from "@/tools/registry";
import { SITE_PAGE_IDS, sitePagePath, type SitePageId } from "@/content/site/slugs";
import { caseStudyPath, isCaseStudySlug } from "@/content/caseStudyPaths";
import type { ReadNextLink } from "./ReadNext";

// A recommended link: another article (by English slug) or a calculator ("tool:<id>"), in the page's
// language. Unknown keys resolve to undefined, so a link to an article that isn't translated yet is skipped.
export const useResolveLink = (locale: Locale) => {
  const t = useDict();
  return (link: string): (ReadNextLink & { label: string }) | undefined => {
    if (link.startsWith("tool:")) {
      const id = link.slice(5) as ToolId;
      return TOOL_IDS.includes(id)
        ? { to: toolPath(locale, id), title: t.tools[id].h1, label: t.tools[id].navLabel, meta: t.tools.common.freeTool }
        : undefined;
    }
    const target = pageByKey(locale, link);
    return target
      ? { to: localePath(locale, target.slug), title: target.h1, label: target.navLabel, meta: t.categories[target.category].label }
      : undefined;
  };
};

// Where a link inside article text points (see src/content/inlineLinks.ts): an article or calculator as
// above, the About page and the service pages ("site:<id>"), or a case study ("case:<slug>", English only).
// Undefined for a target that doesn't exist.
export const useInlineHref = (locale: Locale) => {
  const resolve = useResolveLink(locale);
  return (target: string): string | undefined => {
    if (target.startsWith("site:")) {
      const id = target.slice(5) as SitePageId;
      return SITE_PAGE_IDS.includes(id) ? sitePagePath(locale, id) : undefined;
    }
    if (target.startsWith("case:")) {
      const slug = target.slice(5);
      return isCaseStudySlug(slug) ? caseStudyPath(slug) : undefined;
    }
    return resolve(target)?.to;
  };
};

// Resolves a list of links, dropping unknown ones and duplicates.
export const useResolveLinks = (locale: Locale) => {
  const resolve = useResolveLink(locale);
  return (links: string[]) => {
    const out: (ReadNextLink & { label: string })[] = [];
    for (const key of links) {
      const link = resolve(key);
      if (link && !out.some((l) => l.to === link.to)) out.push(link);
    }
    return out;
  };
};
