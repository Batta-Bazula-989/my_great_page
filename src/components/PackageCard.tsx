import { CalendarClock, Check, Receipt } from "lucide-react";
import BookingButton from "@/components/BookingButton";
import { useDict, useLocale } from "@/i18n";
import en from "@/i18n/en";
import { packagePrice, planIndex, type PackageId } from "@/lib/pricing";
import { cn } from "@/lib/utils";

// The running costs of a package. Always in the HTML (crawlers and readers without JavaScript see the
// vendor fees); `hidden` only folds them away where the page offers a show/hide switch.
export const RunningCosts = ({ id, hidden = false, className }: { id: PackageId; hidden?: boolean; className?: string }) => {
  const t = useDict().pricing;
  const plan = t.plans[planIndex(id)];
  return (
    <div hidden={hidden} className={cn("border-t border-border pt-4 animate-in fade-in", className)}>
      <p className="flex items-center gap-1.5 text-sm font-semibold text-foreground/90">
        <Receipt className="w-4 h-4 text-primary" aria-hidden />
        {t.running}
      </p>
      <ul className="mt-2 space-y-2 text-sm text-muted-foreground leading-relaxed list-disc pl-4 marker:text-primary/70">
        {plan.running.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

// One package: name, description, price, delivery time, what's included, running costs and a booking button.
// The plan name is an ARIA heading rather than an h-tag, so page outlines don't repeat package names.
const PackageCard = ({
  id,
  showRunning,
  featured = false,
  headingLevel = 4,
}: {
  id: PackageId;
  showRunning: boolean;
  featured?: boolean;
  headingLevel?: number;
}) => {
  const t = useDict().pricing;
  const locale = useLocale();
  const index = planIndex(id);
  const plan = t.plans[index];

  return (
    <article
      className={cn(
        "glass glass-hover h-full rounded-[28px] p-7 flex flex-col hover:-translate-y-1.5",
        featured && "gradient-border",
      )}
    >
      <p role="heading" aria-level={headingLevel} className="font-bold font-display text-foreground text-xl">{plan.name}</p>
      <p className="text-muted-foreground mt-2 leading-relaxed">{plan.description}</p>

      <div className="mt-5">
        <div className="font-bold font-display text-primary leading-none text-4xl tabular-nums">{packagePrice(locale, id)}</div>
        <p className="mt-2 flex flex-wrap items-center gap-x-1.5 text-sm text-muted-foreground">
          <span>{t.oneTimeFee}</span>
          <span aria-hidden>·</span>
          <CalendarClock className="w-3.5 h-3.5 text-primary" aria-hidden />
          <span>
            {t.delivery} {t.deliveryTime}
          </span>
        </p>
      </div>

      <ul aria-label={t.included} className="mt-5 space-y-2.5">
        {plan.included.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-foreground/85 leading-relaxed">
            <Check className="w-4 h-4 text-primary shrink-0 mt-1" aria-hidden />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <RunningCosts id={id} hidden={!showRunning} className="mt-5" />

      {/* Spare height (cards in a row share one height) sits above the button, not inside the content */}
      <div className="flex-1" aria-hidden />
      <BookingButton
        variant="package"
        className="mt-6 h-auto min-h-12 w-full rounded-full px-5 py-3 whitespace-normal text-center"
        topic={{ lead: en.pricing.plans[index].name, label: `${plan.name} · ${packagePrice(locale, id)}` }}
      >
        {t.cta}
      </BookingButton>
    </article>
  );
};

export default PackageCard;
