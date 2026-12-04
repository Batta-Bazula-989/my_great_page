import { ChevronDown } from "lucide-react";
import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import { useDict } from "@/i18n";

// Native <details>, as in the articles: every answer is in the pre-rendered HTML (so the FAQPage
// structured data describes text that is really on the page), and it opens without JavaScript.
const FAQSection = () => {
  const t = useDict().faq;
  return (
    <Section id="faq" eyebrow={t.eyebrow} title={t.title}>
      <Reveal className="max-w-2xl mx-auto space-y-3">
        {t.items.map((faq) => (
          <details key={faq.q} className="group glass glass-hover rounded-2xl px-6">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-display font-medium [&::-webkit-details-marker]:hidden">
              <h3 className="text-base">{faq.q}</h3>
              <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-180" aria-hidden />
            </summary>
            <p className="pb-4 text-muted-foreground text-base leading-relaxed text-pretty">{faq.a}</p>
          </details>
        ))}
      </Reveal>
    </Section>
  );
};

export default FAQSection;
