import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";
import ReviewsSection from "@/components/ReviewsSection";
import ContentBlock from "@/components/seo/ContentBlock";
import { MEASURE } from "@/components/seo/measure";
import { headingId } from "@/content";
import { withPrices } from "@/content/prices";
import { sitePages } from "@/content/site";
import { sitePagePath } from "@/content/site/slugs";
import { SERVICE_IDS } from "@/content/site/types";
import { usePageMeta } from "@/hooks/use-page-meta";
import { useDict, useLocale } from "@/i18n";
import { BLOG_PATH, localePath } from "@/i18n/config";

// Who is behind TascaLab: background, recent work, tools, how the work is done and how the guides are
// written, then the three services, the Upwork reviews and the ways to get in touch. The author pages
// link here (bylines, Person structured data).
const About = () => {
  const locale = useLocale();
  const t = useDict();
  const pages = sitePages(locale);
  const content = withPrices(pages.about, locale);

  usePageMeta(content.title, content.description, sitePagePath(locale, "about"));

  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none pt-28">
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
              <div className="flex items-center gap-4">
                <span
                  className="glass-chip flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl font-display text-lg font-bold text-primary"
                  aria-hidden
                >
                  RZ
                </span>
                <div>
                  <h1 className="text-3xl md:text-5xl font-bold font-display leading-tight tracking-tight">{content.h1}</h1>
                  <p className="mt-1 text-muted-foreground">{t.whyMe.role} · TascaLab</p>
                </div>
              </div>
              <p className={`${MEASURE} mt-6 text-lg text-foreground/85 leading-relaxed text-pretty`}>{content.intro}</p>
            </header>

            <div className="mt-12 space-y-12">
              {content.sections.map((section) => (
                <section key={section.heading} aria-labelledby={section.anchor ?? headingId(section.heading)}>
                  <h2 id={section.anchor ?? headingId(section.heading)} className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-5">
                    {section.heading}
                  </h2>
                  <div className="space-y-4">
                    {section.blocks.map((block, i) => (
                      <ContentBlock key={i} block={block} />
                    ))}
                  </div>
                </section>
              ))}

              <section aria-labelledby="about-services">
                <h2 id="about-services" className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-5">
                  {t.site.servicesTitle}
                </h2>
                <div className="grid gap-4 md:grid-cols-3">
                  {SERVICE_IDS.map((id) => (
                    <Link key={id} to={sitePagePath(locale, id)} className="group glass glass-hover rounded-2xl p-5 flex flex-col">
                      <span className="font-display font-semibold group-hover:text-primary transition-colors">{pages.services[id].navLabel}</span>
                      <span className="mt-1 flex-1 text-sm text-muted-foreground">{t.services.details}</span>
                      <ArrowRight className="mt-3 h-4 w-4 text-primary transition-transform group-hover:translate-x-0.5" aria-hidden />
                    </Link>
                  ))}
                </div>
                <p className="mt-5 text-foreground/80">
                  <Link to={localePath(locale, BLOG_PATH)} className="font-semibold text-primary underline-offset-4 hover:underline">
                    {t.footer.allPosts}
                  </Link>
                </p>
              </section>
            </div>
          </div>
        </div>
        <ReviewsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
};

export default About;
