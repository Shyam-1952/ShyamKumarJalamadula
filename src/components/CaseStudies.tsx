import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { caseStudies } from "../data/caseStudies";
import { handleTabKeyDown } from "../utils/tabs";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { CodeBlock } from "./CodeBlock";
import { DrawRule, EASE_OUT_EXPO } from "./MotionPrimitives";

type ViewMode = "overview" | "architecture" | "config";

const CASE_STUDY_IDS = caseStudies.map((cs) => cs.id);
const VIEW_MODE_IDS: readonly ViewMode[] = ["overview", "architecture", "config"];

const viewModes: { id: ViewMode; label: string }[] = [
  { id: "overview", label: "Narrative" },
  { id: "architecture", label: "Diagram" },
  { id: "config", label: "Code" }
];

export const CaseStudies = () => {
  const [selectedId, setSelectedId] = useState(caseStudies[0].id);
  const [viewMode, setViewMode] = useState<ViewMode>("overview");
  const [snippetIdx, setSnippetIdx] = useState(0);

  const active = caseStudies.find((cs) => cs.id === selectedId) ?? caseStudies[0];
  const currentSnippet = active.snippets[snippetIdx] ?? active.snippets[0];

  const selectStudy = (id: typeof selectedId) => {
    setSelectedId(id);
    setViewMode("overview");
    setSnippetIdx(0);
  };

  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-heading"
      className="scroll-mt-20 bg-canvas-alt py-24 sm:py-28 lg:py-36"
    >
      <div className="editorial-container space-y-12 sm:space-y-16">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="tabular-nums font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              05 — Monograph
            </p>
            <h2
              id="case-studies-heading"
              className="font-serif text-[clamp(2.5rem,5vw,4.25rem)] font-normal leading-[1.02] tracking-[-0.02em] text-ink"
            >
              Case <span className="italic">Studies</span>
            </h2>
          </div>
          <p className="max-w-[40ch] text-sm leading-relaxed text-ink-secondary">
            Deep dives into the problem, architectural trade-offs, system
            diagrams, and sanitized production patterns.
          </p>
        </div>

        {/* Open horizontal study selector — zero boxy cards */}
        <div
          role="tablist"
          aria-label="Choose a case study"
          className="no-print grid gap-0 rule-t rule-b md:grid-cols-2"
        >
          {caseStudies.map((cs, i) => {
            const selected = cs.id === selectedId;
            return (
              <button
                key={cs.id}
                id={`cs-tab-${cs.id}`}
                type="button"
                role="tab"
                tabIndex={selected ? 0 : -1}
                aria-selected={selected}
                aria-controls="cs-workbench-panel"
                onClick={() => selectStudy(cs.id)}
                onKeyDown={(e) =>
                  handleTabKeyDown(e, CASE_STUDY_IDS, cs.id, selectStudy, "cs-tab")
                }
                className={`relative py-7 text-left transition-colors ${
                  i === 0 ? "md:pr-10 md:border-r md:border-rule" : "border-t border-rule md:border-t-0 md:pl-10"
                } ${selected ? "text-ink" : "text-ink-muted hover:text-ink"}`}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span className="tabular-nums font-mono text-xs text-accent">
                    Study {cs.number}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                    {cs.tag}
                  </span>
                </div>
                <h3 className="mt-2.5 font-serif text-2xl leading-tight sm:text-3xl">
                  {cs.title}
                </h3>
                <p className="mt-2 max-w-[48ch] text-sm leading-relaxed text-ink-secondary">
                  {cs.summary}
                </p>
                {selected && (
                  <motion.span
                    layoutId="cs-selector-rule"
                    transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                    className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-accent"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Open Monograph Reader */}
        <div
          id="cs-workbench-panel"
          role="tabpanel"
          aria-labelledby={`cs-tab-${selectedId}`}
          className="space-y-10"
        >
          {/* Sub-navigation bar */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="font-serif text-2xl text-ink sm:text-3xl">
              {active.title}
            </h3>
            <div
              className="no-print flex items-center gap-6"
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
                      handleTabKeyDown(e, VIEW_MODE_IDS, mode.id, setViewMode, "cs-mode-tab")
                    }
                    className={`relative pb-1.5 font-mono text-xs uppercase tracking-[0.12em] transition-colors ${
                      activeMode ? "text-ink" : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {mode.label}
                    {activeMode && (
                      <motion.span
                        layoutId="cs-mode-rule"
                        transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                        className="absolute inset-x-0 bottom-0 h-[1.5px] bg-accent"
                      />
                    )}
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
          >
            <AnimatePresence mode="wait">
              {viewMode === "overview" && (
                <motion.div
                  key={`${active.id}-overview`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                  className="space-y-12"
                >
                  {/* Open outcome strip */}
                  <dl className="grid gap-6 rule-b pb-8 sm:grid-cols-3">
                    {active.outcomes.map((o) => (
                      <div key={o.label} className="space-y-1">
                        <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                          {o.label}
                        </dt>
                        <dd className="font-serif text-2xl text-ok sm:text-[1.75rem]">
                          {o.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  {/* 12-column Swiss prose grid */}
                  <div className="grid gap-12 lg:grid-cols-12">
                    <div className="space-y-10 lg:col-span-5">
                      <div className="space-y-2.5">
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-warn">
                          The Problem
                        </p>
                        <p className="font-serif text-2xl leading-[1.3] text-ink">
                          {active.problem}
                        </p>
                      </div>

                      <div className="space-y-2.5 rule-t pt-6">
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ok">
                          The Result
                        </p>
                        <p className="text-[15px] leading-relaxed text-ink-secondary">
                          {active.result}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4 lg:col-span-7">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                        Engineering Approach
                      </p>
                      <ol className="divide-y divide-rule rule-t rule-b">
                        {active.approach.map((step, i) => (
                          <li
                            key={step}
                            className="grid gap-3 py-5 sm:grid-cols-12 sm:items-baseline"
                          >
                            <span className="tabular-nums font-mono text-xs text-accent sm:col-span-1">
                              0{i + 1}
                            </span>
                            <span className="text-[15px] leading-relaxed text-ink-secondary sm:col-span-11">
                              {step}
                            </span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </motion.div>
              )}

              {viewMode === "architecture" && (
                <motion.div
                  key={`${active.id}-arch`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                  className="space-y-4"
                >
                  <p className="text-sm text-ink-secondary">
                    Reference schematic showing end-to-end delivery flow and
                    environment boundaries. Automatically stacks on mobile.
                  </p>
                  <ArchitectureDiagram id={active.id} />
                </motion.div>
              )}

              {viewMode === "config" && currentSnippet && (
                <motion.div
                  key={`${active.id}-config`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                  className="space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <p className="text-sm text-ink-secondary">
                      Sanitized configurations aligned with the described workflow.
                    </p>
                    {active.snippets.length > 1 && (
                      <div className="flex flex-wrap gap-6" role="tablist" aria-label="Configuration files">
                        {active.snippets.map((snip, idx) => (
                          <button
                            key={snip.id}
                            type="button"
                            role="tab"
                            aria-selected={idx === snippetIdx}
                            onClick={() => setSnippetIdx(idx)}
                            className={`relative pb-1 font-mono text-xs transition-colors ${
                              idx === snippetIdx
                                ? "text-ink"
                                : "text-ink-muted hover:text-ink"
                            }`}
                          >
                            {snip.filename}
                            {idx === snippetIdx && (
                              <span className="absolute inset-x-0 bottom-0 h-[1.5px] bg-accent" />
                            )}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  <DrawRule />
                  <CodeBlock
                    filename={currentSnippet.filename}
                    language={currentSnippet.language}
                    code={currentSnippet.code}
                    label={currentSnippet.label}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
