import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { caseStudies } from "../data/caseStudies";
import { handleTabKeyDown } from "../utils/tabs";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { CodeBlock } from "./CodeBlock";
import { IconCheckCircle } from "./Icons";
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
  { id: "architecture", label: "Architecture", shortLabel: "Diagram" },
  { id: "config", label: "Configuration", shortLabel: "Config" }
];

export const CaseStudies = () => {
  const [selectedId, setSelectedId] = useState(caseStudies[0].id);
  const [viewMode, setViewMode] = useState<ViewMode>("overview");
  const [snippetIdx, setSnippetIdx] = useState(0);

  const active =
    caseStudies.find((cs) => cs.id === selectedId) ?? caseStudies[0];
  const currentSnippet = active.snippets[snippetIdx] ?? active.snippets[0];

  const selectCaseStudy = (id: typeof selectedId) => {
    setSelectedId(id);
    setViewMode("overview");
    setSnippetIdx(0);
  };

  return (
    <Section
      id="case-studies"
      index="05"
      eyebrow="Case Studies"
      title="How I solve infrastructure & delivery problems"
      description="Inspect the problem, engineering approach, system diagram, and working reference configurations."
    >
      <div className="space-y-6">
        {/* Case study selector */}
        <div
          className="no-print grid gap-4 md:grid-cols-2"
          role="tablist"
          aria-label="Choose a case study"
        >
          {caseStudies.map((cs) => {
            const isSelected = cs.id === selectedId;
            return (
              <button
                key={cs.id}
                id={`cs-tab-${cs.id}`}
                type="button"
                role="tab"
                tabIndex={isSelected ? 0 : -1}
                aria-selected={isSelected}
                aria-controls="cs-workbench-panel"
                onClick={() => selectCaseStudy(cs.id)}
                onKeyDown={(e) =>
                  handleTabKeyDown(
                    e,
                    CASE_STUDY_IDS,
                    cs.id,
                    selectCaseStudy,
                    "cs-tab"
                  )
                }
                className={`rounded-2xl border p-5 text-left transition-colors ${
                  isSelected
                    ? "border-accent bg-surface-elevated"
                    : "border-hairline bg-surface hover:border-hairline-strong"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="tabular-nums font-mono text-xs font-medium text-accent">
                    Case Study {cs.number}
                  </span>
                  <span className="rounded border border-hairline bg-surface-subtle px-2 py-0.5 font-mono text-[11px] text-ink-muted">
                    {cs.tag}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-ink">
                  {cs.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {cs.summary}
                </p>
              </button>
            );
          })}
        </div>

        {/* Interactive workbench */}
        <div
          id="cs-workbench-panel"
          role="tabpanel"
          aria-labelledby={`cs-tab-${selectedId}`}
          className="panel overflow-hidden rounded-2xl"
        >
          <div className="flex flex-col gap-4 border-b border-hairline bg-surface-subtle p-5 sm:px-7 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="font-mono text-xs text-ink-muted">
                {active.tag} · Study {active.number}
              </p>
              <h3 className="mt-0.5 font-display text-xl font-bold text-ink">
                {active.title}
              </h3>
            </div>

            <div
              className="no-print grid w-full grid-cols-3 gap-1 rounded-lg border border-hairline bg-canvas p-1 sm:flex sm:w-fit"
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
                    className={`rounded-md px-2.5 py-1.5 text-center text-xs font-medium transition-colors sm:whitespace-nowrap sm:px-3 ${
                      activeMode
                        ? "bg-surface text-accent shadow-sm"
                        : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    <span className="sm:hidden">{mode.shortLabel}</span>
                    <span className="hidden sm:inline">{mode.label}</span>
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
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16 }}
                  className="space-y-6"
                >
                  <div className="grid gap-3 sm:grid-cols-3">
                    {active.outcomes.map((item) => (
                      <div
                        key={item.label}
                        className="panel-subtle rounded-xl px-4 py-3.5"
                      >
                        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                          {item.label}
                        </p>
                        <p className="mt-1 text-sm font-semibold text-ok">
                          {item.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="grid gap-5 lg:grid-cols-2">
                    <div className="space-y-4">
                      <div className="panel-subtle rounded-xl p-5">
                        <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-warn">
                          Problem
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                          {active.problem}
                        </p>
                      </div>

                      <div
                        className="rounded-xl border p-5"
                        style={{
                          backgroundColor: "var(--ok-soft)",
                          borderColor: "var(--ok-border)"
                        }}
                      >
                        <h4 className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ok">
                          <IconCheckCircle className="h-3.5 w-3.5" />
                          Result
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-ink">
                          {active.result}
                        </p>
                      </div>
                    </div>

                    <div className="panel-subtle rounded-xl p-5">
                      <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                        Engineering Approach
                      </h4>
                      <ul className="mt-3 space-y-3">
                        {active.approach.map((step, i) => (
                          <li
                            key={step}
                            className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary"
                          >
                            <span className="tabular-nums mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-hairline bg-surface font-mono text-xs font-semibold text-accent">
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
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16 }}
                  className="space-y-4"
                >
                  <p className="text-sm text-ink-secondary">
                    Reference architecture illustrating the end-to-end delivery
                    flow and trust boundaries. Automatically stacks vertically on
                    mobile viewports.
                  </p>
                  <ArchitectureDiagram id={active.id} />
                </motion.div>
              )}

              {viewMode === "config" && currentSnippet && (
                <motion.div
                  key={`${active.id}-config`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16 }}
                  className="space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm text-ink-secondary">
                      Sanitized reference configs matching the actual delivery
                      pattern.
                    </p>
                    {active.snippets.length > 1 && (
                      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Configuration files">
                        {active.snippets.map((snip, idx) => (
                          <button
                            key={snip.id}
                            type="button"
                            role="tab"
                            aria-selected={idx === snippetIdx}
                            onClick={() => setSnippetIdx(idx)}
                            className={`rounded-md border px-3 py-1 font-mono text-xs transition-colors ${
                              idx === snippetIdx
                                ? "border-accent bg-surface-elevated text-accent"
                                : "border-hairline bg-surface-subtle text-ink-muted hover:text-ink"
                            }`}
                          >
                            {snip.filename}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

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
    </Section>
  );
};
