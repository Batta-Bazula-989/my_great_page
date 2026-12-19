import type { SyntheticEvent } from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { UPWORK_PROFILE_URL } from "@/lib/links";
import { CATEGORY_IDS, pagesInCategory } from "@/content";
import { useDict, useLocale } from "@/i18n";
import { BLOG_PATH, DEFAULT_LOCALE, localePath } from "@/i18n/config";
import { CASE_STUDY_LINKS, caseStudyPath } from "@/content/caseStudyPaths";
import { TOOL_IDS, toolPath } from "@/tools/registry";
import { useBooking } from "@/hooks/use-booking";
import { sitePagePath } from "@/content/site/slugs";
import { SERVICE_IDS } from "@/content/site/types";

// Only one menu open at a time. `name` gives this natively in current browsers;
// the toggle handler covers browsers that don't support grouped <details> yet.
const closeOtherMenus = (e: SyntheticEvent<HTMLDetailsElement>) => {
  const opened = e.currentTarget;
  if (!opened.open) return;
  opened
    .closest("nav")
    ?.querySelectorAll<HTMLDetailsElement>("details[open]")
    .forEach((d) => d !== opened && (d.open = false));
};

// The footer is the site's one deep-indigo surface, so its text is set in footer-foreground tones.
const summaryClass =
  "flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 py-2 font-display text-base font-bold text-footer-foreground/90 transition-colors hover:text-footer-foreground [&::-webkit-details-marker]:hidden";

const Footer = () => {
  const locale = useLocale();
  const t = useDict();
  const booking = useBooking();

  return (
    <footer className="w-full bg-footer text-footer-foreground">
      <nav aria-label={t.footer.blogNav} className="container px-4 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-2">
          <details name="footer-blog" onToggle={closeOtherMenus} className="group py-2">
            <summary className={summaryClass}>
              {t.footer.services}
              <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-180" aria-hidden />
            </summary>
            <ul className="mt-1 pb-2">
              {SERVICE_IDS.map((id, i) => (
                <li key={id}>
                  <Link to={sitePagePath(locale, id)} className="inline-flex min-h-11 items-center text-sm text-footer-foreground/70 hover:text-footer-foreground transition-colors">
                    {t.services.items[i].title}
                  </Link>
                </li>
              ))}
              <li>
                <Link to={sitePagePath(locale, "about")} className="inline-flex min-h-11 items-center text-sm text-footer-foreground/70 hover:text-footer-foreground transition-colors">
                  {t.footer.about}
                </Link>
              </li>
            </ul>
          </details>
          {CATEGORY_IDS.map((id) => (
            <details key={id} name="footer-blog" onToggle={closeOtherMenus} className="group py-2">
              <summary className={summaryClass}>
                {t.categories[id].label}
                <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-180" aria-hidden />
              </summary>
              <ul className="mt-1 pb-2">
                {pagesInCategory(locale, id).map((page) => (
                  <li key={page.key}>
                    <Link to={localePath(locale, page.slug)} className="inline-flex min-h-11 items-center text-sm text-footer-foreground/70 hover:text-footer-foreground transition-colors">
                      {page.navLabel}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          ))}
          <details name="footer-blog" onToggle={closeOtherMenus} className="group py-2">
            <summary className={summaryClass}>
              {t.tools.menu}
              <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-180" aria-hidden />
            </summary>
            <ul className="mt-1 pb-2">
              {TOOL_IDS.map((id) => (
                <li key={id}>
                  <Link to={toolPath(locale, id)} className="inline-flex min-h-11 items-center text-sm text-footer-foreground/70 hover:text-footer-foreground transition-colors">
                    {t.tools[id].navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </nav>

      <div className="border-t border-footer-foreground/15 py-5">
        <div className="container px-4 flex flex-wrap items-center justify-center gap-x-6 text-sm text-footer-foreground/70">
          <span>© {new Date().getFullYear()} TascaLab · Roman Zakharenko</span>
          {booking && (
            <>
              <span aria-hidden>·</span>
              <button
                type="button"
                onClick={(e) => booking.openBooking(undefined, e.currentTarget)}
                className="inline-flex min-h-11 items-center font-medium text-footer-foreground underline-offset-4 hover:underline"
              >
                {t.hero.ctaBook}
              </button>
            </>
          )}
          <span aria-hidden>·</span>
          <Link to={sitePagePath(locale, "about")} className="inline-flex min-h-11 items-center hover:text-footer-foreground transition-colors">{t.footer.about}</Link>
          {/* Case studies are English only, so only English pages link them */}
          {locale === DEFAULT_LOCALE && (
            <>
              <span aria-hidden>·</span>
              <Link to={caseStudyPath()} className="inline-flex min-h-11 items-center hover:text-footer-foreground transition-colors">{CASE_STUDY_LINKS.index}</Link>
            </>
          )}
          <span aria-hidden>·</span>
          <Link to={localePath(locale, BLOG_PATH)} className="inline-flex min-h-11 items-center hover:text-footer-foreground transition-colors">{t.footer.allPosts}</Link>
          <span aria-hidden>·</span>
          <a href={UPWORK_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-footer-foreground transition-colors">{t.footer.upworkReviews}</a>
          <span aria-hidden>·</span>
          <Link to="/privacy" className="inline-flex min-h-11 items-center hover:text-footer-foreground transition-colors">{t.footer.privacy}</Link>
          <span aria-hidden>·</span>
          <Link to="/terms" className="inline-flex min-h-11 items-center hover:text-footer-foreground transition-colors">{t.footer.terms}</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
