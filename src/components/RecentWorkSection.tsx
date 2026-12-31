import { Link } from "react-router-dom";
import { MailCheck, Radar, Workflow, Package, ArrowRight, CheckCircle2 } from "lucide-react";
import Section from "@/components/Section";
import { useResolveLink } from "@/components/seo/useResolveLink";
import { CASE_STUDY_LINKS, caseStudyPath } from "@/content/caseStudyPaths";
import { HOME_CASES, RECENT_WORK_CASE_STUDIES, RECENT_WORK_GUIDES } from "@/content/site/config";
import { useDict, useLocale } from "@/i18n";
import { DEFAULT_LOCALE } from "@/i18n/config";

// Same order as recentWork.cases.
const icons = [MailCheck, Radar, Workflow, Package];

// Recent builds in situation → change → result form. No client names, no invented numbers:
// the copy describes the work itself (see i18n recentWork).
const RecentWorkSection = () => {
  const t = useDict().recentWork;
  const locale = useLocale();
  const resolveLink = useResolveLink(locale);
  return (
    <Section id="recent-work" title={t.title}>
      <div className="grid gap-6 md:grid-cols-2 max-w-5xl mx-auto">
        {HOME_CASES.map((i) => {
          const c = t.cases[i];
          const Icon = icons[i];
          const guideKey = RECENT_WORK_GUIDES[i];
          const guide = guideKey && resolveLink(guideKey);
          const caseStudy = locale === DEFAULT_LOCALE ? RECENT_WORK_CASE_STUDIES[i] : undefined;
          return (
            <div key={c.title} className="h-full">
              <article className="glass h-full rounded-[24px] p-7 flex flex-col">
                <Icon className="mb-5 h-6 w-6 text-primary" aria-hidden />
                <h3 className="font-display text-lg font-bold leading-snug">{c.title}</h3>
                <dl className="mt-4 flex flex-1 flex-col gap-4">
                  <div>
                    <dt className="text-sm font-semibold text-muted-foreground">
                      {t.situationLabel}
                    </dt>
                    <dd className="mt-1 leading-relaxed text-foreground/80">{c.situation}</dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-1.5 text-sm font-semibold text-muted-foreground">
                      <ArrowRight className="h-3.5 w-3.5 text-primary" aria-hidden />
                      {t.changeLabel}
                    </dt>
                    <dd className="mt-1 leading-relaxed text-foreground/80">{c.change}</dd>
                  </div>
                  <div className="mt-auto border-t border-border pt-4">
                    <dt className="flex items-center gap-1.5 text-sm font-semibold text-muted-foreground">
                      <CheckCircle2 className="h-3.5 w-3.5 text-primary" aria-hidden />
                      {t.resultLabel}
                    </dt>
                    <dd className="mt-1 font-semibold leading-relaxed text-foreground">{c.result}</dd>
                  </div>
                </dl>
                {caseStudy && (
                  <Link
                    to={caseStudyPath(caseStudy)}
                    className="group mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                  >
                    {CASE_STUDY_LINKS.one}
                    <span className="sr-only">: {c.title}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </Link>
                )}
                {guide && (
                  <Link
                    to={guide.to}
                    className={`group ${caseStudy ? "" : "mt-4 "}inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline`}
                  >
                    {t.guide}: {guide.label}
                    <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </Link>
                )}
              </article>
            </div>
          );
        })}
      </div>
    </Section>
  );
};

export default RecentWorkSection;
