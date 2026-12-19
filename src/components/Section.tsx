import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { keepShortWords } from "@/lib/typography";
import { useLocale } from "@/i18n";

interface SectionProps {
  id: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  children: ReactNode;
  className?: string;
}

// A homepage section: the shared header (title, optional lead), then the content. The small gradient label
// above the title is optional; the homepage sections leave it out, since their titles already say it.
// Same rhythm everywhere: 64px apart on mobile, 80px from 768px, 40–48px between header and content.
const Section = ({ id, eyebrow, title, intro, children, className }: SectionProps) => {
  const locale = useLocale();
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("relative py-16 md:py-24", className)}>
      <div className="container px-4 relative z-10">
        <div className="text-center mb-10 md:mb-12">
          {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
          <h2 id={`${id}-title`} className="section-title">
            {keepShortWords(title, locale)}
          </h2>
          {intro && (
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto mt-4 text-pretty">
              {keepShortWords(intro, locale)}
            </p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
};

export default Section;
