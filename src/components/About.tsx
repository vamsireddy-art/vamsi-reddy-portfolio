import { PORTFOLIO_CONFIG } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function About() {
  return (
    <section id="about" className="border-t border-border-subtle bg-bg-secondary/40 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="01 / Profile"
          title={PORTFOLIO_CONFIG.about.heading}
          subtitle={PORTFOLIO_CONFIG.about.subheading}
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="space-y-4 lg:col-span-7">
            {PORTFOLIO_CONFIG.about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-text-secondary sm:text-[17px]"
              >
                {paragraph}
              </p>
            ))}
          </Reveal>

          <div className="grid gap-4 lg:col-span-5">
            {PORTFOLIO_CONFIG.about.pillars.map((pillar, idx) => (
              <Reveal key={pillar.number} delay={idx * 0.08}>
                <div className="group rounded-2xl border border-border-subtle bg-bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-primary/40 hover:bg-bg-elevated/70">
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent-primary/30 bg-accent-primary/10 font-mono text-sm font-semibold text-accent-highlight">
                      {pillar.number}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-text-primary">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
