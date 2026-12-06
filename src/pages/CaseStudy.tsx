import { Link, useParams } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NotFound from "@/pages/NotFound";
import ContentBlock from "@/components/seo/ContentBlock";
import HandoffPanel from "@/components/seo/HandoffPanel";
import ReadNext from "@/components/seo/ReadNext";
import { MEASURE } from "@/components/seo/measure";
import { headingId } from "@/content";
import { CASE_STUDIES, CASE_STUDY_INDEX, caseStudyBySlug } from "@/content/caseStudies";
import { caseStudyPath } from "@/content/caseStudyPaths";
import { sitePagePath } from "@/content/site/slugs";
import { usePageMeta } from "@/hooks/use-page-meta";
import { useDict } from "@/i18n";
import { DEFAULT_LOCALE, localeInfo, localePath } from "@/i18n/config";
import { formatDate } from "@/lib/blog";

// One case study (English only): what was there before, what was built, what changed. Laid out like an
// article, without the table of contents, FAQ and sources an article carries, and closing on the same
// "how TascaLab can help" panel.
const CaseStudy = () => {
  const { caseSlug } = useParams();
  const t = useDict();
  const study = caseStudyBySlug(caseSlug);

  usePageMeta(study?.title ?? "", study?.description ?? "", caseStudyPath(study?.slug));

  if (!study) return <NotFound />;

  const others = CASE_STUDIES.filter((c) => c.slug !== study.slug).map((c) => ({
    to: caseStudyPath(c.slug),
    title: c.h1,
    meta: CASE_STUDY_INDEX.eyebrow,
  }));

  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none pt-28 pb-16">
        <div className="container px-4">
          <nav aria-label="Breadcrumb" className="max-w-[44rem] mx-auto mb-6 text-sm text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link to={localePath(DEFAULT_LOCALE)} className="hover:text-primary transition-colors">{t.seo.home}</Link>
              </li>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden />
              <li>
                <Link to={caseStudyPath()} className="hover:text-primary transition-colors">{CASE_STUDY_INDEX.navLabel}</Link>
              </li>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden />
              <li aria-current="page" className="text-foreground/80">{study.navLabel}</li>
            </ol>
          </nav>

          <div className="max-w-[44rem] mx-auto">
            <article>
              <header className="glass-panel rounded-[32px] p-6 md:p-10 mb-6 lg:mb-10">
                <span className="section-eyebrow">{CASE_STUDY_INDEX.eyebrow}</span>
                <h1 className="text-3xl md:text-5xl font-bold font-display leading-tight tracking-tight">{study.h1}</h1>
                <p className="mt-3 text-sm text-muted-foreground">
                  <Link to={sitePagePath(DEFAULT_LOCALE, "about")} rel="author" className="underline-offset-4 hover:text-primary hover:underline">
                    {t.seo.byline}
                  </Link>
                  {" · "}
                  {CASE_STUDY_INDEX.published}{" "}
                  <time dateTime={study.published}>{formatDate(study.published, localeInfo(DEFAULT_LOCALE).dateLocale)}</time>
                </p>
                <p className={`${MEASURE} mt-6 text-lg text-foreground/85 leading-relaxed text-pretty`}>{study.intro}</p>
              </header>

              <section aria-labelledby="at-a-glance" className="glass rounded-[28px] p-6 md:p-8 mb-12">
                <h2 id="at-a-glance" className="font-display text-xl font-bold mb-4">{CASE_STUDY_INDEX.atAGlance}</h2>
                <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-[8rem_minmax(0,1fr)]">
                  {study.facts.map((fact) => (
                    <div key={fact.label} className="contents">
                      <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground sm:pt-1">{fact.label}</dt>
                      <dd className="-mt-3 text-foreground/85 leading-relaxed sm:mt-0">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </section>

              <div className="space-y-12">
                {study.sections.map((section) => (
                  <section key={section.heading} aria-labelledby={headingId(section.heading)}>
                    <h2 id={headingId(section.heading)} className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-5">
                      {section.heading}
                    </h2>
                    <div className="space-y-4">
                      {section.blocks.map((block, i) => (
                        <ContentBlock key={i} block={block} />
                      ))}
                    </div>
                  </section>
                ))}

                <HandoffPanel blocks={study.help} service={study.service} />
              </div>
            </article>

            {others.length > 0 && (
              <div className="mt-16">
                <ReadNext title={CASE_STUDY_INDEX.more} links={others} />
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default CaseStudy;
