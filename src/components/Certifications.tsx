import { Award, ExternalLink } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function Certifications() {
  return (
    <section
      id="certifications"
      className="border-t border-border-subtle bg-bg-secondary py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="05 / Credentials"
          title="Certifications"
          subtitle="Verified coursework and technical certifications across full-stack development, databases, programming, and analytics."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {PORTFOLIO_CONFIG.certifications.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 0.06}>
              <div className="group flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-bg-card p-6 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-primary hover:shadow-md hover:shadow-navy-deep/5">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold-border bg-gold-light/20 text-gold-hover transition-colors duration-300 group-hover:border-gold-primary group-hover:bg-navy-deep group-hover:text-gold-light">
                    <Award className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-gold-hover">
                      {cert.category}
                    </span>
                    <h3 className="mt-1 font-serif text-lg font-semibold leading-snug text-navy-deep">
                      {cert.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-text-secondary">
                      Issued by{" "}
                      <span className="font-medium text-navy-secondary">
                        {cert.issuer}
                      </span>
                    </p>
                  </div>
                </div>

                {cert.verificationUrl ? (
                  <div className="mt-4 border-t border-border-subtle pt-3">
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-hover hover:underline"
                    >
                      Verify Credential
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                ) : null}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
