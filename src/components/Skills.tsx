import {
  Code2,
  Cpu,
  Database,
  Layout,
  Server,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { PORTFOLIO_CONFIG, type SkillCategory } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

const ICON_MAP: Record<SkillCategory["iconName"], LucideIcon> = {
  code: Code2,
  layout: Layout,
  server: Server,
  database: Database,
  cpu: Cpu,
  wrench: Wrench,
};

export function Skills() {
  return (
    <section id="skills" className="border-t border-border-subtle py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="02 / Capabilities"
          title="Technical Skills"
          subtitle="Core languages, frameworks, databases, and engineering fundamentals I use to build software."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_CONFIG.skills.map((category, idx) => {
            const Icon = ICON_MAP[category.iconName];
            return (
              <Reveal key={category.id} delay={idx * 0.05}>
                <div className="group flex h-full flex-col rounded-2xl border border-border-subtle bg-bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent-primary/45 hover:shadow-xl hover:shadow-accent-primary/5">
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent-primary/25 bg-accent-primary/10 text-accent-highlight transition-colors group-hover:bg-accent-primary/20">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-semibold text-text-primary">
                      {category.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.items.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center rounded-lg border border-border-subtle bg-bg-elevated/70 px-3 py-1.5 text-xs font-medium text-text-secondary transition-colors group-hover:border-accent-primary/25 group-hover:text-text-primary"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
