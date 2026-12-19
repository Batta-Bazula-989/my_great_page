import { Check, Building2, ServerCog } from "lucide-react";
import Section from "@/components/Section";
import { useDict } from "@/i18n";

const optionIcons = [Building2, ServerCog];

const DataSection = () => {
  const t = useDict().data;
  return (
    <Section id="data" title={t.title} intro={t.intro}>
      <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
        {t.options.map((option, i) => {
          const Icon = optionIcons[i];
          return (
            <div key={option.title} className="h-full">
              <div className="glass h-full p-7 md:p-8 rounded-[28px]">
                <div className="flex items-center gap-3 mb-6">
                  <Icon className="w-6 h-6 shrink-0 text-primary" aria-hidden />
                  {/* German compounds (Auftragsverarbeitungsvertrag) must break on a 320px phone */}
                  <h3 className="min-w-0 hyphens-auto break-words text-xl font-bold font-display">{option.title}</h3>
                </div>
                <ul className="space-y-4">
                  {option.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" aria-hidden />
                      <span className="min-w-0 hyphens-auto break-words text-foreground/90 leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>

      <p className="max-w-4xl mx-auto mt-6 text-center text-sm text-muted-foreground">{t.note}</p>
    </Section>
  );
};

export default DataSection;
