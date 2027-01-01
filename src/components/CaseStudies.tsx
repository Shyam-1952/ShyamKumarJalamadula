import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { caseStudies } from "../data/caseStudies";
import { handleTabKeyDown } from "../utils/tabs";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { CodeBlock } from "./CodeBlock";
import {
  DirectionalRule,
  HeadingReveal,
  MOTION,
  VIEWPORT_ONCE,
  itemLift
} from "./MotionPrimitives";

type ViewMode = "overview" | "architecture" | "config";

const CASE_STUDY_IDS = caseStudies.map((cs) => cs.id);
const VIEW_MODE_IDS: readonly ViewMode[] = ["overview", "architecture", "config"];

const viewModes: { id: ViewMode; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "architecture", label: "Architecture" },
  { id: "config", label: "Configuration" }
];

export const CaseStudies = () => {
  const [selectedId, setSelectedId] = useState(caseStudies[0].id);
  const [viewMode, setViewMode] = useState<ViewMode>("overview");
  const [snippetIdx, setSnippetIdx] = useState(0);
  const [diagramRunKey, setDiagramRunKey] = useState(0);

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
      className="scroll-mt-14 py-20 sm:py-24"
    >
      <div className="container-page space-y-8">
        <DirectionalRule />

        <div className="space-y-1.5 pt-2">
          <h2 id="case-studies-heading" className="text-xl font-semibold text-fg sm:text-2xl">
            <HeadingReveal>Case studies</HeadingReveal>
          </h2>
          <p className="text-sm text-fg-muted">
            Detailed walkthroughs of real pipeline and infrastructure workflows.
          </p>
        </div>

        {/* Case study selector with smooth spring active highlight */}
        <motion.div
          variants={itemLift}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          role="tablist"
          aria-label="Choose a case study"
          className="no-print grid gap-3 sm:grid-cols-2"
        >
          {caseStudies.map((cs) => {
            const selected = cs.id === selectedId;
            return (
              <motion.button
                key={cs.id}
                id={`cs-tab-${cs.id}`}
                type="button"
                role="tab"
                whileTap={{ scale: 0.99 }}
                tabIndex={selected ? 0 : -1}
                aria-selected={selected}
                aria-controls="cs-workbench-panel"
                onClick={() => selectStudy(cs.id)}
                onKeyDown={(e) =>
                  handleTabKeyDown(e, CASE_STUDY_IDS, cs.id, selectStudy, "cs-tab")
                }
                className={`relative rounded-lg border p-4 text-left transition-colors duration-200 ${
                  selected
                    ? "border-accent bg-surface"
                    : "border-border bg-bg hover:border-border-strong"
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="tabular-nums font-mono text-fg-muted">
                    {cs.number}
                  </span>
                  <span className="font-mono text-[11px] text-fg-muted">
                    {cs.tag}
                  </span>
                </div>
                <h3 className="mt-1.5 text-sm font-semibold text-fg sm:text-[15px]">
                  {cs.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-fg-muted">
                  {cs.summary}
                </p>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Workbench with sliding segmented view indicator */}
        <motion.div
          id="cs-workbench-panel"
          role="tabpanel"
          aria-labelledby={`cs-tab-${selectedId}`}
          variants={itemLift}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="space-y-6 rounded-lg border border-border bg-bg p-5 sm:p-7"
        >
          <div className="flex flex-col gap-4 border-b border-border pb-5 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="text-base font-semibold text-fg sm:text-lg">
              {active.title}
            </h3>
            <div
              className="no-print inline-flex w-fit rounded-lg border border-border bg-surface p-0.5"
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
                    className={`relative z-10 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                      activeMode ? "text-fg" : "text-fg-muted hover:text-fg"
                    }`}
                  >
                    {activeMode && (
                      <motion.span
                        layoutId="cs-mode-indicator"
                        transition={MOTION.springIndicator}
                        className="absolute inset-0 -z-10 rounded-md bg-bg shadow-sm"
                      />
                    )}
                    {mode.label}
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
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: MOTION.ease }}
                  className="space-y-6"
                >
                  <dl className="grid gap-4 border-b border-border pb-6 sm:grid-cols-3">
                    {active.outcomes.map((o) => (
                      <div key={o.label} className="space-y-0.5">
                        <dt className="text-xs text-fg-muted">{o.label}</dt>
                        <dd className="text-sm font-semibold text-positive">
                          {o.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
                    <div className="space-y-5 lg:col-span-5">
                      <div className="space-y-1.5">
                        <h4 className="text-xs font-semibold text-fg">
                          Problem
                        </h4>
                        <p className="text-sm leading-relaxed text-fg-secondary">
                          {active.problem}
                        </p>
                      </div>

                      <div className="space-y-1.5">
                        <h4 className="text-xs font-semibold text-fg">
                          Result
                        </h4>
                        <p className="text-sm leading-relaxed text-fg-secondary">
                          {active.result}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2.5 lg:col-span-7">
                      <h4 className="text-xs font-semibold text-fg">
                        Approach
                      </h4>
                      <ol className="space-y-2.5">
                        {active.approach.map((step, i) => (
                          <li
                            key={step}
                            className="flex items-start gap-3 text-sm leading-relaxed text-fg-secondary"
                          >
                            <span className="tabular-nums pt-0.5 font-mono text-xs text-fg-muted">
                              {i + 1}.
                            </span>
                            <span>{step}</span>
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
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: MOTION.ease }}
                  className="space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm text-fg-muted">
                      End-to-end delivery flow and environment boundaries. Stacks
                      vertically on smaller screens.
                    </p>
                    <button
                      type="button"
                      onClick={() => setDiagramRunKey((k) => k + 1)}
                      className="no-print btn-sm font-mono"
                    >
                      Replay flow
                    </button>
                  </div>
                  <ArchitectureDiagram key={`${active.id}-${diagramRunKey}`} id={active.id} />
                </motion.div>
              )}

              {viewMode === "config" && currentSnippet && (
                <motion.div
                  key={`${active.id}-config`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: MOTION.ease }}
                  className="space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm text-fg-muted">
                      Sanitized reference configuration matching the described workflow.
                    </p>
                    {active.snippets.length > 1 && (
                      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Configuration files">
                        {active.snippets.map((snip, idx) => {
                          const selected = idx === snippetIdx;
                          return (
                            <button
                              key={snip.id}
                              type="button"
                              role="tab"
                              aria-selected={selected}
                              onClick={() => setSnippetIdx(idx)}
                              className={`relative isolate h-8 rounded-md px-3 font-mono text-xs transition-colors ${
                                selected ? "text-fg" : "text-fg-muted hover:text-fg"
                              }`}
                            >
                              {selected && (
                                <motion.span
                                  layoutId="cs-file-pill"
                                  transition={MOTION.springIndicator}
                                  className="absolute inset-0 -z-10 rounded-md border border-border-strong bg-surface"
                                />
                              )}
                              {snip.filename}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentSnippet.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18, ease: MOTION.ease }}
                    >
                      <CodeBlock
                        filename={currentSnippet.filename}
                        language={currentSnippet.language}
                        code={currentSnippet.code}
                        label={currentSnippet.label}
                      />
                    </motion.div>
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
