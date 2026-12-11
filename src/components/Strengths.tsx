import { Brain, Sparkles, Target, Users, type LucideIcon } from "lucide-react";
import { PORTFOLIO_CONFIG, type StrengthItem } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

const STRENGTH_ICONS: Record<StrengthItem["iconName"], LucideIcon> = {
  brain: Brain,
  sparkles: Sparkles,
  target: Target,
  users: Users,
};

export function Strengths() {
  return (
    <section className="border-t border-border-subtle bg-bg-secondary py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="07 / Mindset"
          title="Core Strengths"
          subtitle="Engineering habits and collaborative principles I bring to every project."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PORTFOLIO_CONFIG.strengths.map((item, idx) => {
            const Icon = STRENGTH_ICONS[item.iconName];
            return (
              <Reveal key={item.id} delay={idx * 0.06}>
                <div className="group flex h-full flex-col rounded-2xl border border-border-subtle bg-bg-card p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gold-primary hover:shadow-md hover:shadow-navy-deep/5">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-gold-border bg-gold-light/20 text-gold-hover transition-colors duration-300 group-hover:border-gold-primary group-hover:bg-navy-deep group-hover:text-gold-light">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif text-base font-semibold text-navy-deep">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
