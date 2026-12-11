import { ArrowUpRight, CheckCircle2, FolderGit2 } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Reveal, SectionHeader } from "./MotionPrimitives";
import { ProjectPreview } from "./ProjectPreview";

export function Projects() {
  return (
    <section
      id="projects"
      className="border-t border-border-subtle bg-bg-secondary/40 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="03 / Selected Work"
          title="Featured Projects"
          subtitle="Live, deployed full-stack and web applications built to solve practical real-world problems."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {PORTFOLIO_CONFIG.projects.map((project, idx) => {
            const isFeatured = idx === 0;
            return (
              <Reveal
                key={project.id}
                delay={idx * 0.08}
                className={cn(isFeatured ? "lg:col-span-2" : "")}
              >
                <article
                  className={cn(
                    "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent-primary/50 hover:shadow-2xl hover:shadow-accent-primary/10 sm:p-7",
                    isFeatured ? "lg:grid lg:grid-cols-12 lg:items-center lg:gap-8" : ""
                  )}
                >
                  {/* Preview Container */}
                  <div className={cn(isFeatured ? "lg:col-span-6" : "mb-6")}>
                    <ProjectPreview project={project} />
                  </div>

                  {/* Content Container */}
                  <div
                    className={cn(
                      "flex flex-1 flex-col justify-between",
                      isFeatured ? "mt-6 lg:col-span-6 lg:mt-0" : ""
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold tracking-wider text-accent-highlight">
                          PROJECT {project.number}
                        </span>
                        <span className="rounded-full border border-border-subtle bg-bg-elevated px-2.5 py-0.5 text-[11px] font-medium text-text-secondary">
                          {project.subtitle}
                        </span>
                      </div>

                      <h3 className="mt-2.5 text-2xl font-bold tracking-tight text-text-primary">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
                        {project.description}
                      </p>

                      {/* Key Features */}
                      <ul className="mt-4 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                        {project.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-center gap-2 text-xs text-text-secondary"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-accent-secondary" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tech Stack Badges */}
                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-border-subtle bg-bg-elevated/80 px-2.5 py-1 font-mono text-[11px] font-medium text-text-primary"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border-subtle pt-5">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-accent-primary to-accent-secondary px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-accent-primary/20 transition-all hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
                      >
                        Live Demo
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>

                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-border-subtle bg-bg-elevated px-4 py-2.5 text-xs font-semibold text-text-primary transition-colors hover:border-accent-primary/50"
                        >
                          <FolderGit2 className="h-3.5 w-3.5" />
                          GitHub
                        </a>
                      ) : (
                        <span
                          title="Add repository URL in src/data/portfolio.ts"
                          className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-xl border border-dashed border-border-subtle bg-bg-elevated/40 px-4 py-2.5 text-xs font-medium text-text-secondary"
                        >
                          <FolderGit2 className="h-3.5 w-3.5" />
                          GitHub (Repo Link Pending)
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
