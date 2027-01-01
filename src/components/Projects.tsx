import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { projects, type Project } from "../data/projects";
import { BrandIcon } from "./BrandIcons";
import { CodeBlock } from "./CodeBlock";
import { IconArrowUpRight, IconCode, IconGitHub, IconX } from "./Icons";
import {
  DirectionalRule,
  HeadingReveal,
  MOTION,
  ScrollMaskFrame,
  TiltShowcaseCard,
  VIEWPORT_ONCE,
  itemLift
} from "./MotionPrimitives";

const ProjectPreview = ({ kind }: { kind: Project["previewKind"] }) => {
  if (kind === "platform") {
    return (
      <TiltShowcaseCard>
        <div
          aria-hidden="true"
          className="group overflow-hidden rounded-lg border border-border bg-surface p-5 transition-colors duration-300 hover:border-border-strong sm:p-8"
        >
          <svg
            viewBox="0 0 640 240"
            className="h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.015]"
          >
            <rect x="8" y="8" width="624" height="224" rx="8" fill="var(--bg)" stroke="var(--border)" />
            <line x1="8" y1="44" x2="632" y2="44" stroke="var(--border)" />
            <circle cx="28" cy="26" r="4" fill="var(--border-strong)" />
            <circle cx="42" cy="26" r="4" fill="var(--border-strong)" />
            <circle cx="56" cy="26" r="4" fill="var(--border-strong)" />
            <text x="76" y="30" fill="var(--fg-muted)" fontSize="11" fontFamily="'JetBrains Mono', monospace">
              azure-aks-delivery-pipeline
            </text>
            <rect x="536" y="17" width="78" height="18" rx="4" fill="var(--positive-soft)" />
            <text x="575" y="30" textAnchor="middle" fill="var(--positive)" fontSize="10" fontWeight="500" fontFamily="'JetBrains Mono', monospace">
              automated
            </text>

            <rect x="28" y="72" width="128" height="58" rx="6" fill="var(--surface)" stroke="var(--border-strong)" />
            <text x="92" y="96" textAnchor="middle" fill="var(--fg)" fontSize="12" fontWeight="600" fontFamily="Inter, sans-serif">
              Jenkins CI
            </text>
            <text x="92" y="114" textAnchor="middle" fill="var(--fg-muted)" fontSize="10" fontFamily="'JetBrains Mono', monospace">
              build &amp; test
            </text>

            <line x1="156" y1="101" x2="184" y2="101" stroke="var(--accent)" strokeWidth="1.5" />

            <rect x="184" y="72" width="128" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
            <text x="248" y="96" textAnchor="middle" fill="var(--fg)" fontSize="12" fontWeight="600" fontFamily="Inter, sans-serif">
              Quality Gates
            </text>
            <text x="248" y="114" textAnchor="middle" fill="var(--fg-muted)" fontSize="10" fontFamily="'JetBrains Mono', monospace">
              SonarQube · Trivy
            </text>

            <line x1="312" y1="101" x2="340" y2="101" stroke="var(--accent)" strokeWidth="1.5" />

            <rect x="340" y="72" width="128" height="58" rx="6" fill="var(--surface)" stroke="var(--border-strong)" />
            <text x="404" y="96" textAnchor="middle" fill="var(--fg)" fontSize="12" fontWeight="600" fontFamily="Inter, sans-serif">
              Terraform + ACR
            </text>
            <text x="404" y="114" textAnchor="middle" fill="var(--fg-muted)" fontSize="10" fontFamily="'JetBrains Mono', monospace">
              tfplan · image push
            </text>

            <line x1="468" y1="101" x2="496" y2="101" stroke="var(--positive)" strokeWidth="1.5" />

            <rect x="496" y="72" width="116" height="58" rx="6" fill="var(--positive-soft)" stroke="var(--positive)" />
            <text x="554" y="96" textAnchor="middle" fill="var(--fg)" fontSize="12" fontWeight="600" fontFamily="Inter, sans-serif">
              AKS / Helm
            </text>
            <text x="554" y="114" textAnchor="middle" fill="var(--fg-muted)" fontSize="10" fontFamily="'JetBrains Mono', monospace">
              atomic deploy
            </text>

            <rect x="28" y="158" width="184" height="48" rx="6" fill="var(--surface)" stroke="var(--border)" />
            <text x="120" y="179" textAnchor="middle" fill="var(--fg-muted)" fontSize="10" fontFamily="'JetBrains Mono', monospace">
              namespace
            </text>
            <text x="120" y="196" textAnchor="middle" fill="var(--fg)" fontSize="12" fontWeight="600" fontFamily="Inter, sans-serif">
              dev
            </text>

            <rect x="228" y="158" width="184" height="48" rx="6" fill="var(--surface)" stroke="var(--border)" />
            <text x="320" y="179" textAnchor="middle" fill="var(--fg-muted)" fontSize="10" fontFamily="'JetBrains Mono', monospace">
              namespace
            </text>
            <text x="320" y="196" textAnchor="middle" fill="var(--fg)" fontSize="12" fontWeight="600" fontFamily="Inter, sans-serif">
              stage
            </text>

            <rect x="428" y="158" width="184" height="48" rx="6" fill="var(--surface)" stroke="var(--positive)" />
            <text x="520" y="179" textAnchor="middle" fill="var(--fg-muted)" fontSize="10" fontFamily="'JetBrains Mono', monospace">
              namespace
            </text>
            <text x="520" y="196" textAnchor="middle" fill="var(--positive)" fontSize="12" fontWeight="600" fontFamily="Inter, sans-serif">
              prod
            </text>
          </svg>
        </div>
      </TiltShowcaseCard>
    );
  }

  return (
    <TiltShowcaseCard>
      <div
        aria-hidden="true"
        className="group overflow-hidden rounded-lg border border-border bg-surface p-5 transition-colors duration-300 hover:border-border-strong sm:p-8"
      >
        <svg
          viewBox="0 0 640 240"
          className="h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.015]"
        >
          <rect x="8" y="8" width="624" height="224" rx="8" fill="var(--bg)" stroke="var(--border)" />
          <line x1="8" y1="44" x2="632" y2="44" stroke="var(--border)" />
          <circle cx="28" cy="26" r="4" fill="var(--border-strong)" />
          <circle cx="42" cy="26" r="4" fill="var(--border-strong)" />
          <circle cx="56" cy="26" r="4" fill="var(--border-strong)" />
          <rect x="76" y="17" width="320" height="18" rx="4" fill="var(--surface)" stroke="var(--border)" />
          <text x="86" y="30" fill="var(--fg-muted)" fontSize="10" fontFamily="'JetBrains Mono', monospace">
            shyam-1952.github.io/ShyamKumarJalamadula
          </text>

          <rect x="36" y="72" width="230" height="18" rx="4" fill="var(--fg)" />
          <rect x="36" y="100" width="180" height="10" rx="3" fill="var(--fg-muted)" fillOpacity="0.6" />
          <rect x="36" y="124" width="340" height="8" rx="3" fill="var(--fg-muted)" fillOpacity="0.35" />
          <rect x="36" y="138" width="290" height="8" rx="3" fill="var(--fg-muted)" fillOpacity="0.25" />

          <rect x="36" y="166" width="112" height="28" rx="6" fill="var(--fg)" />
          <rect x="158" y="166" width="100" height="28" rx="6" fill="var(--surface)" stroke="var(--border-strong)" />

          <rect x="436" y="72" width="168" height="122" rx="6" fill="var(--surface)" stroke="var(--border)" />
          <text x="454" y="98" fill="var(--fg-muted)" fontSize="10" fontFamily="'JetBrains Mono', monospace">
            pipeline
          </text>
          <text x="454" y="118" fill="var(--fg)" fontSize="12" fontWeight="600" fontFamily="Inter, sans-serif">
            GitHub Actions
          </text>
          <line x1="454" y1="132" x2="586" y2="132" stroke="var(--border)" />
          <text x="454" y="152" fill="var(--fg-secondary)" fontSize="10.5" fontFamily="'JetBrains Mono', monospace">
            tsc --noEmit
          </text>
          <text x="454" y="170" fill="var(--positive)" fontSize="10.5" fontFamily="'JetBrains Mono', monospace">
            vite build → live
          </text>
        </svg>
      </div>
    </TiltShowcaseCard>
  );
};

export const Projects = () => {
  const [openId, setOpenId] = useState<string | null>(null);
  const [snippetTab, setSnippetTab] = useState<Record<string, number>>({});

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-14 py-20 sm:py-24"
    >
      <div className="container-page space-y-12">
        <DirectionalRule />

        <div className="space-y-1.5">
          <h2 id="projects-heading" className="text-xl font-semibold text-fg sm:text-2xl">
            <HeadingReveal>Selected work</HeadingReveal>
          </h2>
          <p className="text-sm text-fg-muted">
            Production platform engineering and open-source work with sanitized
            configurations and real workflow code.
          </p>
        </div>

        <div className="space-y-16">
          {projects.map((project, index) => {
            const isOpen = openId === project.id;
            const tabIndex = snippetTab[project.id] ?? 0;
            const snippet = project.snippets[tabIndex] ?? project.snippets[0];

            return (
              <article key={project.id} className="space-y-6">
                {index > 0 && <DirectionalRule className="mb-10" />}

                {/* Side-by-side full-width composition on desktop (alternating) */}
                <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12 xl:gap-14">
                  <div
                    className={`lg:col-span-7 ${
                      index % 2 === 1 ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <ScrollMaskFrame>
                      <ProjectPreview kind={project.previewKind} />
                    </ScrollMaskFrame>
                  </div>

                  <motion.div
                    variants={itemLift}
                    initial="hidden"
                    whileInView="visible"
                    viewport={VIEWPORT_ONCE}
                    className={`space-y-5 lg:col-span-5 ${
                      index % 2 === 1 ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="space-y-1.5">
                      <p className="text-xs font-medium text-fg-muted">
                        {project.eyebrow}
                      </p>
                      <h3 className="text-xl font-semibold text-fg sm:text-2xl">
                        {project.name}
                      </h3>
                      <p className="text-sm text-fg-muted">{project.subtitle}</p>
                    </div>

                    <div className="space-y-3 border-t border-border pt-4">
                      <div className="space-y-1">
                        <h4 className="text-xs font-medium text-fg-muted">
                          Problem
                        </h4>
                        <p className="text-sm leading-relaxed text-fg-secondary">
                          {project.problem}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <h4 className="text-xs font-medium text-fg-muted">
                          Contribution
                        </h4>
                        <p className="text-sm leading-relaxed text-fg-secondary">
                          {project.contribution}
                        </p>
                      </div>
                    </div>

                    <ul className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <li
                          key={t}
                          className="tag transition-colors duration-150 hover:border-accent hover:text-fg"
                        >
                          <BrandIcon name={t} className="h-3.5 w-3.5" colored />
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="no-print flex flex-wrap items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setOpenId(isOpen ? null : project.id)}
                        aria-expanded={isOpen}
                        className="btn-sm"
                      >
                        {isOpen ? (
                          <>
                            <IconX className="h-3.5 w-3.5" />
                            <span>Hide code</span>
                          </>
                        ) : (
                          <>
                            <IconCode className="h-3.5 w-3.5" />
                            <span>Inspect code</span>
                          </>
                        )}
                      </button>

                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-sm"
                        >
                          <IconGitHub className="h-3.5 w-3.5" />
                          <span>Source</span>
                        </a>
                      )}

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-sm group"
                        >
                          <span>Live site</span>
                          <IconArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                      )}
                    </div>

                    <p className="text-xs text-fg-muted">{project.context}</p>
                  </motion.div>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && snippet && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{
                        height: { duration: 0.34, ease: MOTION.ease },
                        opacity: { duration: 0.22, ease: "easeOut" }
                      }}
                      className="no-print overflow-hidden"
                    >
                      <div className="space-y-3 pt-2">
                        {project.snippets.length > 1 && (
                          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Code files">
                            {project.snippets.map((snip, idx) => {
                              const selected = idx === tabIndex;
                              return (
                                <button
                                  key={snip.filename}
                                  type="button"
                                  role="tab"
                                  aria-selected={selected}
                                  onClick={() =>
                                    setSnippetTab((prev) => ({
                                      ...prev,
                                      [project.id]: idx
                                    }))
                                  }
                                  className={`relative isolate h-8 rounded-md px-3 font-mono text-xs transition-colors ${
                                    selected ? "text-fg" : "text-fg-muted hover:text-fg"
                                  }`}
                                >
                                  {selected && (
                                    <motion.span
                                      layoutId={`proj-file-pill-${project.id}`}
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
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={snippet.filename}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.18, ease: MOTION.ease }}
                          >
                            <CodeBlock
                              filename={snippet.filename}
                              language={snippet.language}
                              label={snippet.label}
                              code={snippet.code}
                            />
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
