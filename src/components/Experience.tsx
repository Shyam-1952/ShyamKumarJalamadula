import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { experiences, focusAreas } from "../data/experience";
import { projects } from "../data/projects";
import { CodeBlock } from "./CodeBlock";
import {
  IconArrowUpRight,
  IconBriefcase,
  IconChevronRight,
  IconCode,
  IconGitHub,
  IconMapPin,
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

export const Experience = () => {
  const [openSnippetId, setOpenSnippetId] = useState<string | null>(null);

  const primaryProject = projects.find((p) => p.id === "image-infosystems");
  const portfolioProject = projects.find((p) => p.id === "personal-portfolio");

  const toggleSnippet = (id: string) => {
    setOpenSnippetId((prev) => (prev === id ? null : id));
  };

  return (
    <Section
      id="experience"
      index="02"
      eyebrow="Experience & Projects"
      title="Where I work & what I've shipped"
      description="Production support, Azure infrastructure automation, CI/CD delivery systems, and open-source engineering work—combined in one place."
    >
      <div className="grid items-start gap-6 lg:grid-cols-[1.55fr,0.95fr]">
        {/* Primary Experience + Integrated Image InfoSystems Project */}
        {experiences.map((exp) => {
          const isSnippetOpen =
            primaryProject && openSnippetId === primaryProject.id;
          return (
            <SpotlightCard
              key={`${exp.company}-${exp.period}`}
              className="card-surface top-accent-line relative space-y-6 p-6 sm:p-8"
            >
              <div className="flex flex-col gap-4 border-b border-slate-800/80 pb-6 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex gap-4">
                  <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-sky-500/35 bg-sky-500/10 text-sky-400 shadow-[0_0_24px_-8px_rgba(56,189,248,0.65)]">
                    <IconBriefcase className="h-5 w-5" />
                    <span
                      aria-hidden="true"
                      className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-[#0b1120]"
                    />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display text-lg font-bold text-slate-50 sm:text-xl">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-medium text-sky-300">
                      {exp.company} ·{" "}
                      <span className="text-slate-300">{exp.focus}</span>
                    </p>
                    <p className="inline-flex items-start gap-1.5 text-xs text-slate-400">
                      <IconMapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>
                        {exp.location} · {exp.type}
                      </span>
                    </p>
                  </div>
                </div>
                <span className="inline-flex w-fit shrink-0 items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-300">
                  {exp.period}
                </span>
              </div>

              <p className="text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                {exp.summary}
              </p>

              <motion.ul
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: "some" }}
                className="relative space-y-3 border-l border-sky-500/25 pl-5"
              >
                {exp.highlights.map((item) => (
                  <motion.li
                    key={item}
                    variants={staggerItem}
                    className="relative text-sm leading-relaxed text-slate-200"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[24.5px] top-[9px] h-2 w-2 rounded-full bg-sky-400 ring-4 ring-surface"
                    />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </motion.ul>

              {primaryProject && (
                <div className="space-y-4 border-t border-slate-800/80 pt-5">
                  <div className="space-y-2">
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-slate-400">
                      Delivery Flow
                    </p>
                    <PipelineFlow steps={primaryProject.flow} />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <span className="font-mono text-xs text-slate-400">
                      {primaryProject.snippetLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleSnippet(primaryProject.id)}
                      aria-expanded={Boolean(isSnippetOpen)}
                      className="no-print inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/80 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-sky-400/50 hover:text-sky-200"
                    >
                      {isSnippetOpen ? (
                        <>
                          <IconX className="h-3.5 w-3.5" />
                          <span>Hide snippet</span>
                        </>
                      ) : (
                        <>
                          <IconCode className="h-3.5 w-3.5 text-sky-400" />
                          <span>Inspect {primaryProject.snippet.filename}</span>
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
                            filename={primaryProject.snippet.filename}
                            language={primaryProject.snippet.language}
                            code={primaryProject.snippet.code}
                            label={primaryProject.snippetLabel}
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </SpotlightCard>
          );
        })}

        {/* Right column: Operating Principles + Personal Portfolio */}
        <div className="space-y-6">
          <aside className="card-surface space-y-4 p-6">
            <div className="space-y-1">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-emerald-400">
                Operating Principles
              </p>
              <h3 className="font-display text-lg font-semibold text-slate-50">
                How I approach platform work
              </h3>
            </div>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: "some" }}
              className="space-y-3"
            >
              {focusAreas.map((area, idx) => (
                <motion.div
                  key={area.title}
                  variants={staggerItem}
                  className="rounded-xl border border-slate-800/80 bg-[#060a14] p-4 transition-colors duration-300 hover:border-sky-500/30"
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs text-sky-400">
                      0{idx + 1}
                    </span>
                    <h4 className="text-sm font-semibold text-slate-100">
                      {area.title}
                    </h4>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {area.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </aside>

          {portfolioProject && (
            <SpotlightCard className="card-surface-interactive top-accent-line space-y-4 p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-xs text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                    Live on GitHub Pages
                  </span>
                  <h3 className="font-display text-lg font-bold text-slate-50">
                    {portfolioProject.name}
                  </h3>
                </div>
                {portfolioProject.repoUrl && (
                  <a
                    href={portfolioProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="no-print inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/80 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-sky-400/50 hover:text-sky-200"
                  >
                    <IconGitHub className="h-3.5 w-3.5" />
                    <IconArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              <p className="text-sm leading-relaxed text-slate-300">
                {portfolioProject.description}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {portfolioProject.tech.map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/70 bg-slate-900/80 px-2.5 py-1 font-mono text-xs text-slate-200"
                  >
                    <TechIcon name={t} className="h-3 w-3 text-sky-400" />
                    <span>{t}</span>
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => toggleSnippet(portfolioProject.id)}
                aria-expanded={openSnippetId === portfolioProject.id}
                className="no-print inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-sky-400/50 hover:text-sky-200"
              >
                {openSnippetId === portfolioProject.id ? (
                  <>
                    <IconX className="h-3.5 w-3.5" />
                    <span>Hide workflow</span>
                  </>
                ) : (
                  <>
                    <IconCode className="h-3.5 w-3.5 text-sky-400" />
                    <span>Inspect {portfolioProject.snippet.filename}</span>
                  </>
                )}
              </button>

              <AnimatePresence initial={false}>
                {openSnippetId === portfolioProject.id && (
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
                        filename={portfolioProject.snippet.filename}
                        language={portfolioProject.snippet.language}
                        code={portfolioProject.snippet.code}
                        label={portfolioProject.snippetLabel}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </SpotlightCard>
          )}
        </div>
      </div>
    </Section>
  );
};
