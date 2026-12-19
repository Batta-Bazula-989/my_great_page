import { Calendar, Star, ArrowUpRight, ShieldCheck, Clock, Plug } from "lucide-react";
import BookingButton from "@/components/BookingButton";
import { UPWORK_PROFILE_URL } from "@/lib/links";
import { CURRENCY, PACKAGES, formatMoney } from "@/lib/pricing";
import { keepShortWords } from "@/lib/typography";
import { format, useDict, useLocale } from "@/i18n";

const highlightIcons = [Plug, Clock, ShieldCheck];

const HeroSection = () => {
  const t = useDict().hero;
  const locale = useLocale();
  const tidy = (text: string) => keepShortWords(text, locale);
  const lowestPrice = formatMoney(locale, Math.min(...PACKAGES.map((p) => p.prices[CURRENCY[locale]])));

  return (
    <header id="hero" className="relative min-h-[92svh] flex items-center justify-center pt-28 pb-16">
      <div className="container relative z-10 px-4">
        <div className="mx-auto max-w-4xl text-center">
          {/* Nothing in the hero animates in: the headline is the page's Largest Contentful Paint, and a fade-in
              cost it about 4 seconds on PageSpeed's mobile test. */}
          <h1 className="text-[2.1rem] sm:text-4xl md:text-5xl lg:text-6xl font-bold font-display leading-[1.08] tracking-tight">
            {tidy(t.titleBefore)}
            <span className="text-gradient">{tidy(t.titleHighlight)}</span>
            {tidy(t.titleAfter)}
          </h1>

          <p
            className="text-foreground/80 text-base md:text-lg max-w-2xl mt-5 mx-auto leading-relaxed text-pretty"
          >
            {tidy(format(t.intro, { price: lowestPrice }))}
          </p>

          <p
            className="mt-4 mx-auto max-w-2xl text-sm md:text-base font-medium text-muted-foreground text-pretty"
          >
            {tidy(t.sectors)}
          </p>

          <div className="mt-8 flex flex-col items-center gap-5">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-x-7 gap-y-4">
              <BookingButton
                variant="hero"
                size="xl"
                className="h-auto min-h-14 max-w-full rounded-full px-6 py-3 text-base whitespace-normal text-center sm:px-10 sm:text-lg"
              >
                <Calendar className="w-5 h-5" aria-hidden />
                {t.ctaBook}
              </BookingButton>
              <a
                href={UPWORK_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 font-semibold text-foreground/85 underline-offset-4 transition-colors hover:text-primary hover:underline"
              >
                <Star className="w-4 h-4 fill-primary text-primary" aria-hidden />
                {t.ctaUpwork}
                <ArrowUpRight className="w-4 h-4" aria-hidden />
              </a>
            </div>
            <p className="text-center text-sm text-foreground/80 max-w-lg text-pretty">{tidy(t.callNote)}</p>
          </div>

          <ul
            className="mx-auto mt-8 flex max-w-2xl flex-wrap justify-center gap-x-6 gap-y-3 border-t border-border pt-6 text-sm text-foreground/80"
          >
            {t.highlights.map((text, i) => {
              const Icon = highlightIcons[i];
              return (
                <li key={text} className="flex items-center gap-2">
                  <Icon className="w-4 h-4 text-primary" aria-hidden />
                  {text}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </header>
  );
};

export default HeroSection;
