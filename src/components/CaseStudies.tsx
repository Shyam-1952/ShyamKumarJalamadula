import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { caseStudies } from "../data/caseStudies";
import { handleTabKeyDown } from "../utils/tabs";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { CodeBlock } from "./CodeBlock";
import { IconCheckCircle } from "./Icons";
import { EASE_OUT, staggerContainer, staggerItem } from "./MotionPrimitives";
import { Section } from "./Section";

type ViewMode = "overview" | "architecture" | "config";

const CASE_STUDY_IDS = caseStudies.map((cs) => cs.id);
const VIEW_MODE_IDS: readonly ViewMode[] = [
  "overview",
  "architecture",
  "config"
];

const viewModes: { id: ViewMode; label: string; shortLabel: string }[] = [
  { id: "overview", label: "Overview", shortLabel: "Overview" },
  { id: "architecture", label: "Architecture Diagram", shortLabel: "Diagram" },
  { id: "config", label: "Sample Config", shortLabel: "Config" }
];

export const CaseStudies = () => {
  const [selectedId, setSelectedId] = useState(caseStudies[0].id);
  const [viewMode, setViewMode] = useState<ViewMode>("overview");

  const active =
    caseStudies.find((cs) => cs.id === selectedId) ?? caseStudies[0];

  return (
    <Section
      id="case-studies"
      index="03"
      eyebrow="How I solve problems"
      title="DevOps case studies"
      description="Explore the problem, approach, visual system architecture, and representative configuration for each engineering initiative."
    >
      {/* Selector tabs */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: "some" }}
        className="grid gap-3 md:grid-cols-2"
        role="tablist"
        aria-label="Choose a case study"
      >
        {caseStudies.map((cs) => {
          const isSelected = cs.id === selectedId;
          return (
            <motion.button
              key={cs.id}
              variants={staggerItem}
              whileTap={{ scale: 0.99 }}
              id={`cs-tab-${cs.id}`}
              type="button"
              role="tab"
              tabIndex={isSelected ? 0 : -1}
              aria-selected={isSelected}
              aria-controls="cs-workbench-panel"
              onClick={() => {
                setSelectedId(cs.id);
                setViewMode("overview");
              }}
              onKeyDown={(e) =>
                handleTabKeyDown(
                  e,
                  CASE_STUDY_IDS,
                  cs.id,
                  (next) => {
                    setSelectedId(next);
                    setViewMode("overview");
                  },
                  "cs-tab"
                )
              }
              className={`group rounded-2xl border p-5 text-left transition-[border-color,background-color,box-shadow] duration-300 ${
                isSelected
                  ? "border-sky-500/50 bg-surface-elevated shadow-card-hover"
                  : "border-slate-800/80 bg-surface/60 hover:border-slate-700 hover:bg-surface"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs text-sky-400">
                  Case Study {cs.number}
                </span>
                <span className="rounded-md border border-slate-700/80 bg-slate-900/80 px-2 py-0.5 font-mono text-xs text-slate-300">
                  {cs.tag}
                </span>
              </div>
              <h3 className="mt-2 font-display text-base font-bold text-slate-50 sm:text-lg">
                {cs.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                {cs.summary}
              </p>
            </motion.button>
          );
        })}
      </motion.div>

      {/* Workbench */}
      <motion.div
        id="cs-workbench-panel"
        role="tabpanel"
        aria-labelledby={`cs-tab-${selectedId}`}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT }}
        className="card-surface top-accent-line overflow-hidden"
      >
        <div className="flex flex-col gap-4 border-b border-slate-800/80 bg-slate-900/50 p-5 sm:px-7 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-mono text-xs text-emerald-400">
              {active.tag} · Study {active.number}
            </p>
            <h3 className="mt-0.5 font-display text-xl font-bold text-slate-50">
              {active.title}
            </h3>
          </div>

          <div
            className="grid w-full grid-cols-3 gap-1 rounded-xl border border-slate-800 bg-[#060a14] p-1 sm:flex sm:w-fit"
            role="tablist"
            aria-label="Case study view mode"
          >
            {viewModes.map((mode) => {
              const activeMode = viewMode === mode.id;
              return (
                <button
                  key={mode.id}
                  id={`cs-mode-tab-${mode.id}`}
                  type="button"
                  role="tab"
                  tabIndex={activeMode ? 0 : -1}
                  aria-selected={activeMode}
                  aria-controls={`cs-mode-panel-${mode.id}`}
                  onClick={() => setViewMode(mode.id)}
                  onKeyDown={(e) =>
                    handleTabKeyDown(
                      e,
                      VIEW_MODE_IDS,
                      mode.id,
                      setViewMode,
                      "cs-mode-tab"
                    )
                  }
                  className={`relative rounded-lg px-2.5 py-2 text-center text-xs font-medium transition-colors sm:px-3 sm:py-1.5 sm:whitespace-nowrap ${
                    activeMode
                      ? "text-slate-50"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {activeMode && (
                    <motion.span
                      layoutId="cs-mode-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-lg border border-sky-500/35 bg-sky-500/15"
                    />
                  )}
                  <span className="relative z-10 sm:hidden">
                    {mode.shortLabel}
                  </span>
                  <span className="relative z-10 hidden sm:inline">
                    {mode.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          id={`cs-mode-panel-${viewMode}`}
          role="tabpanel"
          aria-labelledby={`cs-mode-tab-${viewMode}`}
          tabIndex={0}
          className="p-5 sm:p-7"
        >
          <AnimatePresence mode="wait">
            {viewMode === "overview" && (
              <motion.div
                key={`${active.id}-overview`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div className="grid gap-3 sm:grid-cols-3">
                  {active.outcomes.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-slate-800/80 bg-[#060a14] px-4 py-3"
                    >
                      <p className="font-mono text-xs text-slate-400">
                        {item.label}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-emerald-300">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                  <div className="space-y-4">
                    <div className="rounded-xl border border-slate-800/80 bg-[#060a14] p-5">
                      <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-amber-300">
                        Problem
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-slate-200">
                        {active.problem}
                      </p>
                    </div>

                    <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-5">
                      <h4 className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-emerald-300">
                        <IconCheckCircle className="h-3.5 w-3.5" />
                        Result
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-slate-200">
                        {active.result}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-800/80 bg-[#060a14] p-5">
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-sky-300">
                      Engineering Approach
                    </h4>
                    <ul className="mt-3 space-y-3">
                      {active.approach.map((step, i) => (
                        <li
                          key={step}
                          className="flex items-start gap-3 text-sm leading-relaxed text-slate-200"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-sky-500/35 bg-sky-500/10 font-mono text-xs font-semibold text-sky-300">
                            {i + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}

            {viewMode === "architecture" && (
              <motion.div
                key={`${active.id}-arch`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-3"
              >
                <p className="text-sm text-slate-300">
                  Reference architecture illustrating the end-to-end delivery
                  flow and trust boundaries. Automatically stacks vertically on
                  mobile screens.
                </p>
                <ArchitectureDiagram id={active.id} />
              </motion.div>
            )}

            {viewMode === "config" && (
              <motion.div
                key={`${active.id}-config`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-3"
              >
                <p className="text-sm text-slate-300">
                  Sanitized example reflecting the pipeline and configuration
                  patterns used in this implementation.
                </p>
                <CodeBlock
                  filename={active.snippet.filename}
                  language={active.snippet.language}
                  code={active.snippet.code}
                  label={active.snippet.label}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </Section>
  );
};
