import { PORTFOLIO_CONFIG } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function About() {
  return (
    <section
      id="about"
      className="border-t border-border-subtle bg-bg-secondary py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="01 / Profile"
          title={PORTFOLIO_CONFIG.about.heading}
          subtitle={PORTFOLIO_CONFIG.about.subheading}
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <div className="rounded-2xl border border-border-subtle bg-bg-card p-7 shadow-xs sm:p-8">
              <div className="mb-5 h-0.5 w-14 rounded-full bg-gold-primary" />
              <div className="space-y-4">
                {PORTFOLIO_CONFIG.about.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-base leading-relaxed text-text-secondary sm:text-[17px]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4 lg:col-span-5">
            {PORTFOLIO_CONFIG.about.pillars.map((pillar, idx) => (
              <Reveal key={pillar.number} delay={idx * 0.08}>
                <div className="group rounded-2xl border border-gold-border/80 bg-bg-card p-6 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-primary hover:shadow-md hover:shadow-navy-deep/5">
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold-border bg-navy-deep font-mono text-sm font-semibold text-gold-light transition-colors group-hover:border-gold-primary group-hover:text-gold-primary">
                      {pillar.number}
                    </span>
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-navy-deep">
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
