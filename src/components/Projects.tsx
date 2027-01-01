import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { projects, type Project } from "../data/projects";
import { CodeBlock } from "./CodeBlock";
import {
  IconArrowUpRight,
  IconChevronRight,
  IconCode,
  IconGitHub,
  IconGlobe,
  IconX
} from "./Icons";
import { Section } from "./Section";

const ProjectThumbnail = ({ kind }: { kind: Project["previewKind"] }) => {
  if (kind === "platform") {
    return (
      <div
        aria-hidden="true"
        className="flex h-full min-h-[200px] items-center justify-center rounded-xl border border-hairline bg-surface-subtle p-5"
      >
        <svg viewBox="0 0 360 176" className="h-auto w-full max-w-[340px]">
          <rect
            x="10"
            y="14"
            width="340"
            height="148"
            rx="10"
            fill="var(--surface)"
            stroke="var(--border)"
          />
          <line
            x1="10"
            y1="42"
            x2="350"
            y2="42"
            stroke="var(--border)"
          />
          <circle cx="28" cy="28" r="3.5" fill="var(--border-strong)" />
          <circle cx="42" cy="28" r="3.5" fill="var(--border-strong)" />
          <text
            x="60"
            y="32"
            fill="var(--ink-muted)"
            fontSize="10"
            fontFamily="'JetBrains Mono', monospace"
          >
            azure-aks-platform
          </text>

          <rect
            x="28"
            y="62"
            width="86"
            height="36"
            rx="6"
            fill="var(--accent-soft)"
            stroke="var(--accent)"
            strokeOpacity="0.55"
          />
          <text
            x="71"
            y="84"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="10"
            fontFamily="'JetBrains Mono', monospace"
          >
            CI + Scan
          </text>

          <line
            x1="114"
            y1="80"
            x2="136"
            y2="80"
            stroke="var(--accent)"
            strokeWidth="1.5"
          />

          <rect
            x="136"
            y="62"
            width="88"
            height="36"
            rx="6"
            fill="var(--surface-elevated)"
            stroke="var(--border-strong)"
          />
          <text
            x="180"
            y="84"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="10"
            fontFamily="'JetBrains Mono', monospace"
          >
            Terraform
          </text>

          <line
            x1="224"
            y1="80"
            x2="246"
            y2="80"
            stroke="var(--ok)"
            strokeWidth="1.5"
          />

          <rect
            x="246"
            y="62"
            width="86"
            height="36"
            rx="6"
            fill="var(--ok-soft)"
            stroke="var(--ok)"
            strokeOpacity="0.55"
          />
          <text
            x="289"
            y="84"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="10"
            fontFamily="'JetBrains Mono', monospace"
          >
            AKS / Helm
          </text>

          <rect
            x="28"
            y="114"
            width="92"
            height="28"
            rx="5"
            fill="var(--surface-subtle)"
            stroke="var(--border)"
          />
          <text
            x="74"
            y="132"
            textAnchor="middle"
            fill="var(--ink-muted)"
            fontSize="9.5"
            fontFamily="'JetBrains Mono', monospace"
          >
            ns: dev
          </text>
          <rect
            x="134"
            y="114"
            width="92"
            height="28"
            rx="5"
            fill="var(--surface-subtle)"
            stroke="var(--border)"
          />
          <text
            x="180"
            y="132"
            textAnchor="middle"
            fill="var(--ink-muted)"
            fontSize="9.5"
            fontFamily="'JetBrains Mono', monospace"
          >
            ns: stage
          </text>
          <rect
            x="240"
            y="114"
            width="92"
            height="28"
            rx="5"
            fill="var(--ok-soft)"
            stroke="var(--ok)"
            strokeOpacity="0.45"
          />
          <text
            x="286"
            y="132"
            textAnchor="middle"
            fill="var(--ok)"
            fontSize="9.5"
            fontWeight="600"
            fontFamily="'JetBrains Mono', monospace"
          >
            ns: prod
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex h-full min-h-[200px] items-center justify-center rounded-xl border border-hairline bg-surface-subtle p-5"
    >
      <svg viewBox="0 0 360 176" className="h-auto w-full max-w-[340px]">
        <rect
          x="10"
          y="14"
          width="340"
          height="148"
          rx="10"
          fill="var(--surface)"
          stroke="var(--border)"
        />
        <line x1="10" y1="42" x2="350" y2="42" stroke="var(--border)" />
        <circle cx="28" cy="28" r="3.5" fill="var(--border-strong)" />
        <circle cx="42" cy="28" r="3.5" fill="var(--border-strong)" />
        <rect
          x="60"
          y="22"
          width="160"
          height="12"
          rx="4"
          fill="var(--surface-subtle)"
          stroke="var(--border)"
        />
        <rect
          x="28"
          y="60"
          width="148"
          height="14"
          rx="3"
          fill="var(--ink)"
          fillOpacity="0.88"
        />
        <rect
          x="28"
          y="82"
          width="176"
          height="8"
          rx="3"
          fill="var(--ink-muted)"
          fillOpacity="0.45"
        />
        <rect
          x="28"
          y="96"
          width="136"
          height="8"
          rx="3"
          fill="var(--ink-muted)"
          fillOpacity="0.3"
        />
        <rect
          x="28"
          y="120"
          width="74"
          height="24"
          rx="5"
          fill="var(--accent)"
        />
        <rect
          x="110"
          y="120"
          width="66"
          height="24"
          rx="5"
          fill="var(--surface-elevated)"
          stroke="var(--border-strong)"
        />
        <rect
          x="228"
          y="60"
          width="104"
          height="84"
          rx="7"
          fill="var(--surface-subtle)"
          stroke="var(--border)"
        />
        <line x1="242" y1="80" x2="316" y2="80" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
        <line x1="242" y1="98" x2="300" y2="98" stroke="var(--border-strong)" strokeWidth="2" strokeLinecap="round" />
        <line x1="242" y1="116" x2="312" y2="116" stroke="var(--ok)" strokeWidth="2" strokeLinecap="round" />
        <line x1="242" y1="130" x2="282" y2="130" stroke="var(--border-strong)" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
};

export const Projects = () => {
  const [openProjectId, setOpenProjectId] = useState<string | null>(null);
  const [activeSnippetIdx, setActiveSnippetIdx] = useState<Record<string, number>>({});

  const toggleProject = (id: string) => {
    setOpenProjectId((prev) => (prev === id ? null : id));
  };

  return (
    <Section
      id="projects"
      index="04"
      eyebrow="Selected Work"
      title="Production systems & shipped code"
      description="Honest look at the real infrastructure and frontend work I currently maintain—no padded tutorial clones."
    >
      <div className="space-y-8">
        {projects.map((project) => {
          const isOpen = openProjectId === project.id;
          const snippetIndex = activeSnippetIdx[project.id] ?? 0;
          const currentSnippet =
            project.snippets[snippetIndex] ?? project.snippets[0];

          return (
            <article
              key={project.id}
              className="panel overflow-hidden rounded-2xl p-6 sm:p-8"
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                {/* Preview thumbnail */}
                <div className="lg:col-span-5">
                  <ProjectThumbnail kind={project.previewKind} />
                  <div className="mt-4 flex flex-wrap items-center gap-1.5" aria-label="Delivery flow">
                    {project.flow.map((step, idx) => (
                      <span key={step} className="inline-flex items-center gap-1.5">
                        <span className="rounded border border-hairline bg-surface-subtle px-2 py-0.5 font-mono text-[11px] text-ink-secondary">
                          {step}
                        </span>
                        {idx < project.flow.length - 1 && (
                          <IconChevronRight
                            className="h-3 w-3 text-ink-muted"
                            aria-hidden="true"
                          />
                        )}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-5 lg:col-span-7">
                  <div className="space-y-1.5">
                    <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-accent">
                      {project.eyebrow}
                    </p>
                    <h3 className="font-display text-2xl font-bold text-ink">
                      {project.name}
                    </h3>
                    <p className="text-sm text-ink-muted">{project.subtitle}</p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="panel-subtle rounded-xl p-4">
                      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-warn">
                        Problem
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                        {project.problem}
                      </p>
                    </div>
                    <div className="panel-subtle rounded-xl p-4">
                      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                        Contribution
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                        {project.contribution}
                      </p>
                    </div>
                  </div>

                  <ul className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <li key={t} className="tag-chip">
                        {t}
                      </li>
                    ))}
                  </ul>

                  <div className="no-print flex flex-wrap items-center gap-2.5 pt-1">
                    {currentSnippet && (
                      <button
                        type="button"
                        onClick={() => toggleProject(project.id)}
                        aria-expanded={isOpen}
                        className="btn-secondary py-2 text-xs"
                      >
                        {isOpen ? (
                          <>
                            <IconX className="h-3.5 w-3.5" />
                            <span>Hide code</span>
                          </>
                        ) : (
                          <>
                            <IconCode className="h-3.5 w-3.5 text-accent" />
                            <span>
                              Inspect code ({project.snippets.length}{" "}
                              {project.snippets.length === 1 ? "file" : "files"})
                            </span>
                          </>
                        )}
                      </button>
                    )}

                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-secondary py-2 text-xs"
                      >
                        <IconGitHub className="h-3.5 w-3.5" />
                        <span>Source Code</span>
                        <IconArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-secondary py-2 text-xs"
                      >
                        <IconGlobe className="h-3.5 w-3.5" />
                        <span>Live Site</span>
                        <IconArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>

                  <p className="font-mono text-[11px] text-ink-muted">
                    {project.context}
                  </p>
                </div>
              </div>

              <AnimatePresence initial={false}>
                {isOpen && currentSnippet && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="no-print overflow-hidden"
                  >
                    <div className="mt-6 space-y-3 border-t border-hairline pt-6">
                      {project.snippets.length > 1 && (
                        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Snippet files">
                          {project.snippets.map((snip, idx) => {
                            const selected = idx === snippetIndex;
                            return (
                              <button
                                key={snip.filename}
                                type="button"
                                role="tab"
                                aria-selected={selected}
                                onClick={() =>
                                  setActiveSnippetIdx((prev) => ({
                                    ...prev,
                                    [project.id]: idx
                                  }))
                                }
                                className={`rounded-md border px-3 py-1 font-mono text-xs transition-colors ${
                                  selected
                                    ? "border-accent bg-surface-elevated text-accent"
                                    : "border-hairline bg-surface-subtle text-ink-muted hover:text-ink"
                                }`}
                              >
                                {snip.filename}
                              </button>
                            );
                          })}
                        </div>
                      )}

                      <CodeBlock
                        filename={currentSnippet.filename}
                        language={currentSnippet.language}
                        label={currentSnippet.label}
                        code={currentSnippet.code}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </article>
          );
        })}
      </div>
    </Section>
  );
};
