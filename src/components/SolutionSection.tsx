import { Link } from "react-router-dom";
import { ArrowRight, Bot, Cable, Filter } from "lucide-react";
import Section from "@/components/Section";
import { useResolveLinks } from "@/components/seo/useResolveLink";
import { SERVICE_CONFIG } from "@/content/site/config";
import { sitePagePath } from "@/content/site/slugs";
import { SERVICE_IDS } from "@/content/site/types";
import { useDict, useLocale } from "@/i18n";

const icons = [Filter, Cable, Bot];

// Three cards, each written from the buyer's problem: lead automation,
// CRM integration & automation, and support automation as one card. Each links to its service page and
// to the one or two guides that explain the work (same order as SERVICE_IDS).
const SolutionSection = () => {
  const t = useDict().services;
  const locale = useLocale();
  const resolveLinks = useResolveLinks(locale);
  return (
    <Section id="services" title={t.title}>
      <div className="grid gap-5 md:grid-cols-3 max-w-6xl mx-auto">
        {t.items.map((item, i) => {
          const Icon = icons[i];
          const id = SERVICE_IDS[i];
          const guides = resolveLinks(SERVICE_CONFIG[id].homeGuides);
          return (
            <div key={item.title} className="h-full">
              <article className="glass h-full rounded-[24px] p-7 flex flex-col">
                <Icon className="mb-4 h-6 w-6 text-primary" aria-hidden />
                <h3 className="font-display text-xl font-bold">
                  <Link to={sitePagePath(locale, id)} className="hover:text-primary transition-colors">{item.title}</Link>
                </h3>
                <p className="mt-2 flex-1 leading-relaxed text-muted-foreground text-pretty">{item.description}</p>
                {guides.length > 0 && (
                  <p className="mt-4 text-sm text-muted-foreground">
                    {t.guides}:{" "}
                    {guides.map((guide, g) => (
                      <span key={guide.to}>
                        {g > 0 && <span aria-hidden> · </span>}
                        <Link to={guide.to} className="font-medium text-foreground/85 underline-offset-4 hover:text-primary hover:underline">
                          {guide.label}
                        </Link>
                      </span>
                    ))}
                  </p>
                )}
                <Link
                  to={sitePagePath(locale, id)}
                  className="group mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                >
                  {/* Same visible text on every card; the hidden service name makes each link's text unique */}
                  <span className="sr-only">{item.title}: </span>
                  {t.details}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </Link>
              </article>
            </div>
          );
        })}
      </div>
    </Section>
  );
};

export default SolutionSection;
