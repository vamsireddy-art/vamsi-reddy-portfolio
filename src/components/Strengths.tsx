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
    <section className="border-t border-border-subtle bg-bg-secondary/40 py-20 sm:py-28">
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
                <div className="flex h-full flex-col rounded-2xl border border-border-subtle bg-bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent-primary/45">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-accent-secondary/25 bg-accent-secondary/10 text-accent-secondary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-text-primary">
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
