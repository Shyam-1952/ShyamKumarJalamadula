import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { projects, type Project } from "../data/projects";
import { CodeBlock } from "./CodeBlock";
import {
  IconArrowUpRight,
  IconChevronRight,
  IconCode,
  IconGitHub,
  IconX
} from "./Icons";
import { staggerContainer, staggerItem } from "./MotionPrimitives";
import { Section } from "./Section";
import { SpotlightCard } from "./SpotlightCard";
import { TechIcon } from "./TechIcon";

const PipelineFlow = ({ steps }: { steps: string[] }) => (
  <div className="flex flex-wrap items-center gap-1.5" aria-label="Pipeline flow">
    {steps.map((step, idx) => (
      <div key={step} className="inline-flex items-center gap-1.5">
        <span className="rounded-md border border-slate-700/80 bg-[#060a14] px-2.5 py-1 font-mono text-xs text-sky-200">
          {step}
        </span>
        {idx < steps.length - 1 && (
          <IconChevronRight
            className="h-3.5 w-3.5 text-slate-500"
            aria-hidden="true"
          />
        )}
      </div>
    ))}
  </div>
);

export const Projects = () => {
  const [openSnippetId, setOpenSnippetId] = useState<string | null>(null);

  const toggleSnippet = (project: Project) => {
    setOpenSnippetId((prev) => (prev === project.id ? null : project.id));
  };

  return (
    <Section
      id="projects"
      index="03"
      eyebrow="Real-world work"
      title="Featured projects & delivery systems"
      description="Selected CI/CD, Infrastructure as Code, and cloud platform work—including inspectable pipeline and module patterns."
    >
      {/* Responsive project grid (single featured project spans full width) */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: "some" }}
        className="grid items-start gap-6 lg:grid-cols-2"
      >
        {projects.map((project) => {
          const isSnippetOpen = openSnippetId === project.id;
          return (
            <motion.article
              key={project.id}
              variants={staggerItem}
              className={project.featured ? "lg:col-span-2" : ""}
            >
              <SpotlightCard className="card-surface-interactive flex flex-col gap-6 p-6 sm:p-7">
              <div
                className={
                  project.featured
                    ? "grid gap-6 lg:grid-cols-[1.2fr,0.8fr] lg:items-start"
                    : "flex flex-col gap-5"
                }
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        {project.featured && (
                          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-xs font-medium text-emerald-300">
                            Featured
                          </span>
                        )}
                        <span className="font-mono text-xs text-slate-400">
                          {project.role}
                        </span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-slate-50 sm:text-2xl">
                        {project.name}
                      </h3>
                      <p className="text-sm font-medium text-sky-300">
                        {project.subtitle}
                      </p>
                    </div>

                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-sky-400/50 hover:text-sky-200"
                      >
                        <IconGitHub className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                        <IconArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>

                  <p className="text-sm leading-relaxed text-slate-300">
                    {project.description}
                  </p>

                  <ul className="space-y-2">
                    {project.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-sm leading-relaxed text-slate-200"
                      >
                        <IconChevronRight className="mt-1 h-4 w-4 shrink-0 text-sky-400" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Flow schematic & tech tags */}
                <div className="space-y-5 rounded-xl border border-slate-800/80 bg-slate-950/60 p-4 sm:p-5">
                  <div className="space-y-2.5">
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-slate-400">
                      Delivery Flow
                    </p>
                    <PipelineFlow steps={project.flow} />
                  </div>
                  <div className="space-y-2.5 border-t border-slate-800/80 pt-4">
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-slate-400">
                      Stack
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/70 bg-slate-900/80 px-2.5 py-1 font-mono text-xs text-slate-200"
                        >
                          <TechIcon name={t} className="h-3.5 w-3.5 text-sky-400" />
                          <span>{t}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action bar for code preview */}
              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
                <span className="font-mono text-xs text-slate-400">
                  {project.snippetLabel}
                </span>
                <button
                  type="button"
                  onClick={() => toggleSnippet(project)}
                  aria-expanded={isSnippetOpen}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/80 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-sky-400/50 hover:text-sky-200"
                >
                  {isSnippetOpen ? (
                    <>
                      <IconX className="h-3.5 w-3.5" />
                      <span>Hide snippet</span>
                    </>
                  ) : (
                    <>
                      <IconCode className="h-3.5 w-3.5 text-sky-400" />
                      <span>Inspect {project.snippet.filename}</span>
                    </>
                  )}
                </button>
              </div>

              <AnimatePresence initial={false}>
                {isSnippetOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{
                      height: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
                      opacity: { duration: 0.22, ease: "easeOut" }
                    }}
                    className="overflow-hidden"
                  >
                    <div className="pt-1">
                      <CodeBlock
                        filename={project.snippet.filename}
                        language={project.snippet.language}
                        code={project.snippet.code}
                        label={project.snippetLabel}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              </SpotlightCard>
            </motion.article>
          );
        })}
      </motion.div>
    </Section>
  );
};
