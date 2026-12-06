import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MEASURE } from "@/components/seo/measure";
import { CASE_STUDIES, CASE_STUDY_INDEX } from "@/content/caseStudies";
import { CASE_STUDY_LINKS, caseStudyPath } from "@/content/caseStudyPaths";
import { usePageMeta } from "@/hooks/use-page-meta";
import { useDict } from "@/i18n";
import { DEFAULT_LOCALE, localePath } from "@/i18n/config";

// The list of case studies (English only), newest first as written in caseStudies.ts.
const CaseStudies = () => {
  const t = useDict();

  usePageMeta(CASE_STUDY_INDEX.title, CASE_STUDY_INDEX.description, caseStudyPath());

  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none pt-28 pb-16">
        <div className="container px-4">
          <nav aria-label="Breadcrumb" className="max-w-5xl mx-auto mb-6 text-sm text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link to={localePath(DEFAULT_LOCALE)} className="hover:text-primary transition-colors">{t.seo.home}</Link>
              </li>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden />
              <li aria-current="page" className="text-foreground/80">{CASE_STUDY_INDEX.navLabel}</li>
            </ol>
          </nav>

          <div className="max-w-5xl mx-auto">
            <header className="glass-panel rounded-[32px] p-6 md:p-10">
              <h1 className="text-3xl md:text-5xl font-bold font-display leading-tight tracking-tight">{CASE_STUDY_INDEX.h1}</h1>
              <p className={`${MEASURE} mt-6 text-lg text-foreground/85 leading-relaxed text-pretty`}>{CASE_STUDY_INDEX.intro}</p>
            </header>

            <ul className="mt-10 grid gap-6 md:grid-cols-2">
              {CASE_STUDIES.map((study) => (
                <li key={study.slug}>
                  <Link
                    to={caseStudyPath(study.slug)}
                    className="group glass glass-hover h-full rounded-[24px] p-7 flex flex-col hover:-translate-y-1"
                  >
                    <span className="section-eyebrow">{CASE_STUDY_INDEX.eyebrow}</span>
                    <h2 className="font-display text-xl font-bold leading-snug transition-colors group-hover:text-primary">{study.h1}</h2>
                    <p className="mt-3 flex-1 leading-relaxed text-foreground/80">{study.description}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                      {CASE_STUDY_LINKS.one}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default CaseStudies;
