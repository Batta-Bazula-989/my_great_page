import { Link, useLocation } from "react-router-dom";
import { ArrowRight, Calendar, CheckCircle2, ChevronDown, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookingButton from "@/components/BookingButton";
import ContactSection from "@/components/ContactSection";
import PackageCard from "@/components/PackageCard";
import { planIndex } from "@/lib/pricing";
import ContentBlock from "@/components/seo/ContentBlock";
import ReadNext from "@/components/seo/ReadNext";
import { MEASURE } from "@/components/seo/measure";
import { useResolveLinks } from "@/components/seo/useResolveLink";
import NotFound from "@/pages/NotFound";
import { headingId } from "@/content";
import { withPrices } from "@/content/prices";
import { sitePages } from "@/content/site";
import { RECENT_WORK_CASE_STUDIES, SERVICE_CONFIG } from "@/content/site/config";
import { sitePageBySlug, sitePagePath } from "@/content/site/slugs";
import { SERVICE_IDS, type ServiceId } from "@/content/site/types";
import { CASE_STUDY_LINKS, caseStudyPath } from "@/content/caseStudyPaths";
import { usePageMeta } from "@/hooks/use-page-meta";
import { useDict, useLocale } from "@/i18n";
import { DEFAULT_LOCALE, localePath } from "@/i18n/config";
import en from "@/i18n/en";

// The page id from the URL's last segment ("/de/crm-automatisierung" → "crm").
const useServiceId = (): ServiceId | undefined => {
  const locale = useLocale();
  const slug = useLocation().pathname.split("/").filter(Boolean).at(-1);
  const id = sitePageBySlug(locale, slug);
  return id && id !== "about" ? id : undefined;
};

// One service (lead, CRM or support automation): what gets built, the package with its price and running
// costs, recent work, the process, FAQs and the guides that explain the work in depth.
const ServicePage = () => {
  const locale = useLocale();
  const t = useDict();
  const id = useServiceId();
  const resolveLinks = useResolveLinks(locale);
  const content = id ? withPrices(sitePages(locale).services[id], locale) : undefined;

  usePageMeta(content?.title ?? "", content?.description ?? "", id ? sitePagePath(locale, id) : "");

  if (!id || !content) return <NotFound />;

  const config = SERVICE_CONFIG[id];
  const guides = resolveLinks(config.guides);
  const others = SERVICE_IDS.filter((other) => other !== id);
  const otherContent = sitePages(locale).services;
  // The footnote explains the "*" on AI prices; show it only when a package here quotes one.
  const showFootnote = config.packages.some((pkg) => t.pricing.plans[planIndex(pkg)].running.some((r) => r.includes("*")));

  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none pt-28 pb-4">
        <div className="container px-4">
          <nav aria-label="Breadcrumb" className="max-w-5xl mx-auto mb-6 text-sm text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link to={localePath(locale)} className="hover:text-primary transition-colors">{t.seo.home}</Link>
              </li>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden />
              <li aria-current="page" className="text-foreground/80">{content.navLabel}</li>
            </ol>
          </nav>

          <div className="max-w-5xl mx-auto">
            <header className="glass-panel rounded-[32px] p-6 md:p-10">
              <span className="section-eyebrow">{content.eyebrow}</span>
              <h1 className="text-3xl md:text-5xl font-bold font-display leading-tight tracking-tight">{content.h1}</h1>
              <p className={`${MEASURE} mt-6 text-lg text-foreground/85 leading-relaxed text-pretty`}>{content.intro}</p>
              <div className="mt-8 flex flex-col items-start gap-x-6 gap-y-3 sm:flex-row sm:flex-wrap sm:items-center">
                <BookingButton
                  variant="hero"
                  size="lg"
                  className="h-auto min-h-12 w-full max-w-full rounded-full px-6 py-3 whitespace-normal text-center sm:w-auto"
                  topic={{ lead: `Service page: ${id} automation` }}
                >
                  <Calendar className="w-5 h-5" aria-hidden />
                  {t.hero.ctaBook}
                </BookingButton>
                <a href="#packages" className="group inline-flex min-h-11 items-center gap-1.5 font-semibold text-primary underline-offset-4 hover:underline">
                  {t.site.packagesTitle}
                  <ChevronDown className="h-4 w-4" aria-hidden />
                </a>
              </div>
            </header>

            <div className="mt-12 space-y-12">
              {content.sections.map((section) => (
                <section key={section.heading} aria-labelledby={headingId(section.heading)}>
                  <h2 id={headingId(section.heading)} className="scroll-mt-28 font-display text-2xl md:text-3xl font-bold tracking-tight mb-5">
                    {section.heading}
                  </h2>
                  <div className="space-y-4">
                    {section.blocks.map((block, i) => (
                      <ContentBlock key={i} block={block} />
                    ))}
                  </div>
                </section>
              ))}

              <section id="packages" aria-labelledby="packages-title" className="scroll-mt-28">
                <h2 id="packages-title" className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-5">
                  {t.site.packagesTitle}
                </h2>
                <div className="grid gap-6 md:grid-cols-2">
                  {config.packages.map((pkg, i) => (
                    <PackageCard key={pkg} id={pkg} showRunning featured={i === 0} headingLevel={3} />
                  ))}
                </div>
                <p className="mt-6 text-foreground/80">{t.pricing.allPackages}</p>
                {showFootnote && <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{t.pricing.footnote}</p>}
              </section>

              {config.cases.length > 0 && (
                <section aria-labelledby="recent-work-title">
                  <h2 id="recent-work-title" className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-5">
                    {t.recentWork.title}
                  </h2>
                  <div className="grid gap-5 md:grid-cols-2">
                    {config.cases.map((index) => {
                      const c = t.recentWork.cases[index];
                      // Case studies are English only, so only English service pages link them.
                      const caseStudy = locale === DEFAULT_LOCALE ? RECENT_WORK_CASE_STUDIES[index] : undefined;
                      return (
                        <article key={c.title} className="glass rounded-[24px] p-6">
                          <h3 className="font-display text-lg font-bold leading-snug">{c.title}</h3>
                          <dl className="mt-3 space-y-3 leading-relaxed">
                            <div>
                              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">{t.recentWork.situationLabel}</dt>
                              <dd className="mt-1 text-foreground/80">{c.situation}</dd>
                            </div>
                            <div>
                              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">{t.recentWork.changeLabel}</dt>
                              <dd className="mt-1 text-foreground/80">{c.change}</dd>
                            </div>
                            <div>
                              <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                                <CheckCircle2 className="h-3.5 w-3.5 text-primary" aria-hidden />
                                {t.recentWork.resultLabel}
                              </dt>
                              <dd className="mt-1 font-semibold text-foreground">{c.result}</dd>
                            </div>
                          </dl>
                          {caseStudy && (
                            <Link
                              to={caseStudyPath(caseStudy)}
                              className="group mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                            >
                              {CASE_STUDY_LINKS.one}
                              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                            </Link>
                          )}
                        </article>
                      );
                    })}
                  </div>
                </section>
              )}

              <section aria-labelledby="process-title">
                <h2 id="process-title" className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-5">
                  {t.process.title}
                </h2>
                <p className={`${MEASURE} text-foreground/80 leading-relaxed text-pretty`}>{t.process.intro}</p>
                <ol className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {t.process.steps.map((step, i) => (
                    <li key={step.title} className="glass rounded-2xl p-5">
                      <span className="font-display text-sm font-bold text-primary">{i + 1}</span>
                      <h3 className="mt-1 font-display font-bold">{step.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                    </li>
                  ))}
                </ol>
              </section>

              <section aria-labelledby="faq">
                <h2 id="faq" className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-5">{t.faq.title}</h2>
                <div className="space-y-3">
                  {content.faqs.map((faq) => (
                    <details key={faq.q} className="group glass glass-hover rounded-2xl px-6">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-display font-medium [&::-webkit-details-marker]:hidden">
                        <h3 className="text-base">{faq.q}</h3>
                        <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-180" aria-hidden />
                      </summary>
                      <p className={`${MEASURE} pb-4 text-muted-foreground leading-relaxed text-pretty`}>{faq.a}</p>
                    </details>
                  ))}
                </div>
              </section>

              {guides.length > 0 && <ReadNext title={t.site.guidesTitle} links={guides} />}

              <section aria-labelledby="other-services">
                <h2 id="other-services" className="font-display text-xl md:text-2xl font-bold tracking-tight mb-4">{t.site.otherServices}</h2>
                <div className="grid gap-4 md:grid-cols-2">
                  {others.map((other) => (
                    <Link key={other} to={sitePagePath(locale, other)} className="group glass glass-hover rounded-2xl p-5 flex items-start justify-between gap-4">
                      <span>
                        <span className="block font-display font-semibold group-hover:text-primary transition-colors">{otherContent[other].h1}</span>
                        <span className="mt-1 block text-sm text-muted-foreground">{t.services.details}</span>
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 mt-1 text-primary transition-transform group-hover:translate-x-0.5" aria-hidden />
                    </Link>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
        <ContactSection />
      </main>
      <Footer />
    </>
  );
};

export default ServicePage;
