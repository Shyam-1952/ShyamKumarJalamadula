import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { projects, type Project } from "../data/projects";
import { CodeBlock } from "./CodeBlock";
import { IconArrowUpRight, IconX } from "./Icons";
import { DrawRule, EASE_OUT_EXPO } from "./MotionPrimitives";

const ProjectPlate = ({ kind }: { kind: Project["previewKind"] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [16, -16]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="drafting-plate relative overflow-hidden p-6 sm:p-10 lg:p-12"
    >
      {/* Drafting corner registration marks */}
      <span className="pointer-events-none absolute left-3 top-3 font-mono text-[10px] text-ink-muted">
        +
      </span>
      <span className="pointer-events-none absolute right-3 top-3 font-mono text-[10px] text-ink-muted">
        {kind === "platform" ? "FIG. 01" : "FIG. 02"}
      </span>
      <span className="pointer-events-none absolute bottom-3 left-3 font-mono text-[10px] text-ink-muted">
        {kind === "platform" ? "AZURE / AKS / TF" : "REACT / TS / CI"}
      </span>
      <span className="pointer-events-none absolute bottom-3 right-3 font-mono text-[10px] text-ink-muted">
        +
      </span>

      <motion.div style={reduced ? undefined : { y }} className="will-change-transform">
        {kind === "platform" ? (
          <svg viewBox="0 0 560 320" className="h-auto w-full">
            {/* Layer 01: CI + Security Gate */}
            <rect
              x="24"
              y="32"
              width="512"
              height="68"
              fill="var(--surface)"
              stroke="var(--rule-strong)"
              strokeWidth="1"
            />
            <text x="42" y="54" fill="var(--accent)" fontSize="9.5" fontFamily="'JetBrains Mono', monospace" letterSpacing="1.4">
              STAGE 01–02 · BUILD &amp; SECURITY
            </text>
            <text x="42" y="79" fill="var(--ink)" fontSize="15" fontFamily="'Instrument Serif', Georgia, serif">
              Jenkins Multistage
            </text>
            <line x1="190" y1="74" x2="218" y2="74" stroke="var(--accent)" strokeWidth="1.2" />
            <text x="230" y="79" fill="var(--ink)" fontSize="15" fontFamily="'Instrument Serif', Georgia, serif">
              SonarQube Gate
            </text>
            <line x1="358" y1="74" x2="386" y2="74" stroke="var(--accent)" strokeWidth="1.2" />
            <text x="398" y="79" fill="var(--ink)" fontSize="15" fontFamily="'Instrument Serif', Georgia, serif">
              Trivy Scan
            </text>

            {/* Vertical architectural drop lines */}
            <line x1="160" y1="100" x2="160" y2="128" stroke="var(--accent)" strokeWidth="1.2" />
            <line x1="400" y1="100" x2="400" y2="128" stroke="var(--rule-strong)" strokeWidth="1.2" strokeDasharray="3 3" />

            {/* Layer 02: Terraform + ACR */}
            <rect
              x="24"
              y="128"
              width="250"
              height="74"
              fill="var(--accent-soft)"
              stroke="var(--accent)"
              strokeWidth="1"
            />
            <text x="42" y="151" fill="var(--accent)" fontSize="9.5" fontFamily="'JetBrains Mono', monospace" letterSpacing="1.4">
              INFRASTRUCTURE AS CODE
            </text>
            <text x="42" y="177" fill="var(--ink)" fontSize="18" fontFamily="'Instrument Serif', Georgia, serif">
              Terraform Modules
            </text>
            <text x="42" y="192" fill="var(--ink-muted)" fontSize="9.5" fontFamily="'JetBrains Mono', monospace">
              VNet · NSG · AppGW · LB · azurerm
            </text>

            <rect
              x="286"
              y="128"
              width="250"
              height="74"
              fill="var(--surface)"
              stroke="var(--rule-strong)"
              strokeWidth="1"
            />
            <text x="304" y="151" fill="var(--ink-muted)" fontSize="9.5" fontFamily="'JetBrains Mono', monospace" letterSpacing="1.4">
              ARTIFACT REGISTRY
            </text>
            <text x="304" y="177" fill="var(--ink)" fontSize="18" fontFamily="'Instrument Serif', Georgia, serif">
              Azure Container Registry
            </text>
            <text x="304" y="192" fill="var(--ink-muted)" fontSize="9.5" fontFamily="'JetBrains Mono', monospace">
              CI-managed secret-free push
            </text>

            <line x1="280" y1="202" x2="280" y2="226" stroke="var(--ok)" strokeWidth="1.2" />

            {/* Layer 03: AKS Namespaces */}
            <rect
              x="24"
              y="226"
              width="512"
              height="72"
              fill="var(--surface)"
              stroke="var(--ok)"
              strokeWidth="1"
            />
            <text x="42" y="247" fill="var(--ok)" fontSize="9.5" fontFamily="'JetBrains Mono', monospace" letterSpacing="1.4">
              AKS CLUSTER · ISOLATED HELM RELEASES
            </text>
            <rect x="42" y="256" width="144" height="30" fill="var(--bg)" stroke="var(--rule)" />
            <text x="114" y="275" textAnchor="middle" fill="var(--ink-secondary)" fontSize="10.5" fontFamily="'JetBrains Mono', monospace">
              namespace: dev
            </text>
            <rect x="208" y="256" width="144" height="30" fill="var(--bg)" stroke="var(--rule)" />
            <text x="280" y="275" textAnchor="middle" fill="var(--ink-secondary)" fontSize="10.5" fontFamily="'JetBrains Mono', monospace">
              namespace: stage
            </text>
            <rect x="374" y="256" width="144" height="30" fill="var(--ok-soft)" stroke="var(--ok)" />
            <text x="446" y="275" textAnchor="middle" fill="var(--ok)" fontSize="10.5" fontWeight="500" fontFamily="'JetBrains Mono', monospace">
              namespace: prod
            </text>
          </svg>
        ) : (
          <svg viewBox="0 0 560 320" className="h-auto w-full">
            {/* Editorial browser sheet wireframe */}
            <rect
              x="32"
              y="28"
              width="496"
              height="264"
              fill="var(--surface)"
              stroke="var(--rule-strong)"
              strokeWidth="1"
            />
            <line x1="32" y1="60" x2="528" y2="60" stroke="var(--rule)" />
            <text x="50" y="48" fill="var(--ink-muted)" fontSize="9.5" fontFamily="'JetBrains Mono', monospace">
              shyam-1952.github.io/ShyamKumarJalamadula
            </text>
            <text x="508" y="48" textAnchor="end" fill="var(--ok)" fontSize="9" fontFamily="'JetBrains Mono', monospace">
              LIVE · PAGES
            </text>

            {/* Giant mock serif headline */}
            <text x="54" y="128" fill="var(--ink)" fontSize="48" fontFamily="'Instrument Serif', Georgia, serif">
              Shyam Kumar
            </text>
            <text x="54" y="168" fill="var(--accent)" fontSize="48" fontStyle="italic" fontFamily="'Instrument Serif', Georgia, serif">
              Jalamadula
            </text>

            <line x1="54" y1="194" x2="506" y2="194" stroke="var(--rule)" />

            {/* 3-col editorial grid representation */}
            <text x="54" y="220" fill="var(--ink-muted)" fontSize="8.5" fontFamily="'JetBrains Mono', monospace" letterSpacing="1.2">
              DESIGN SYSTEM
            </text>
            <text x="54" y="242" fill="var(--ink)" fontSize="14" fontFamily="'Instrument Serif', Georgia, serif">
              Semantic Tokens
            </text>
            <text x="54" y="259" fill="var(--ink-muted)" fontSize="9.5" fontFamily="'JetBrains Mono', monospace">
              Dark &amp; Alabaster AA
            </text>

            <text x="218" y="220" fill="var(--ink-muted)" fontSize="8.5" fontFamily="'JetBrains Mono', monospace" letterSpacing="1.2">
              ARCHITECTURE
            </text>
            <text x="218" y="242" fill="var(--ink)" fontSize="14" fontFamily="'Instrument Serif', Georgia, serif">
              React + TypeScript
            </text>
            <text x="218" y="259" fill="var(--ink-muted)" fontSize="9.5" fontFamily="'JetBrains Mono', monospace">
              Strict tsc · Vite
            </text>

            <text x="382" y="220" fill="var(--ink-muted)" fontSize="8.5" fontFamily="'JetBrains Mono', monospace" letterSpacing="1.2">
              DELIVERY
            </text>
            <text x="382" y="242" fill="var(--ink)" fontSize="14" fontFamily="'Instrument Serif', Georgia, serif">
              GitHub Actions
            </text>
            <text x="382" y="259" fill="var(--ink-muted)" fontSize="9.5" fontFamily="'JetBrains Mono', monospace">
              Push → Build → Live
            </text>
          </svg>
        )}
      </motion.div>
    </div>
  );
};

export const Projects = () => {
  const [openId, setOpenId] = useState<string | null>(null);
  const [activeTabByProject, setActiveTabByProject] = useState<Record<string, number>>({});

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-20 bg-canvas py-24 sm:py-28 lg:py-36"
    >
      <div className="editorial-container space-y-16 sm:space-y-24">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="space-y-3 lg:col-span-7">
            <p className="tabular-nums font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              04 — Selected Work
            </p>
            <h2
              id="projects-heading"
              className="font-serif text-[clamp(2.6rem,5.5vw,4.75rem)] font-normal leading-[1] tracking-[-0.025em] text-ink"
            >
              Featured <span className="italic">Systems</span>
            </h2>
          </div>
          <p className="max-w-[42ch] text-sm leading-relaxed text-ink-secondary lg:col-span-5 lg:justify-self-end lg:text-right sm:text-[15px]">
            Real infrastructure and frontend engineering I currently build and
            maintain—presented transparently without padded tutorial clones.
          </p>
        </div>

        <div className="space-y-24 sm:space-y-32">
          {projects.map((project, index) => {
            const reversed = index % 2 === 1;
            const isOpen = openId === project.id;
            const tabIdx = activeTabByProject[project.id] ?? 0;
            const snippet = project.snippets[tabIdx] ?? project.snippets[0];

            return (
              <article key={project.id} className="space-y-10">
                <DrawRule />

                <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
                  {/* Drafting plate */}
                  <div
                    className={`lg:col-span-7 ${
                      reversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <ProjectPlate kind={project.previewKind} />
                  </div>

                  {/* Open editorial narrative (zero card border!) */}
                  <div
                    className={`space-y-7 lg:col-span-5 ${
                      reversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-serif text-6xl leading-none text-ink/25 sm:text-7xl">
                        0{index + 1}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                        {project.eyebrow}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-serif text-3xl leading-[1.08] tracking-[-0.015em] text-ink sm:text-[2.4rem]">
                        {project.name}
                      </h3>
                      <p className="text-sm font-medium text-ink-muted">
                        {project.subtitle}
                      </p>
                    </div>

                    <div className="space-y-4 rule-t pt-5">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-warn">
                          Problem
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                          {project.problem}
                        </p>
                      </div>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                          Contribution
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                          {project.contribution}
                        </p>
                      </div>
                    </div>

                    <p className="font-mono text-[11px] leading-[1.85] text-ink-muted">
                      {project.tech.join("  ·  ")}
                    </p>

                    <div className="no-print flex flex-wrap items-center gap-5 pt-1">
                      <button
                        type="button"
                        onClick={() => setOpenId(isOpen ? null : project.id)}
                        aria-expanded={isOpen}
                        className="cta-outline py-2.5 text-xs"
                      >
                        {isOpen ? (
                          <>
                            <IconX className="h-3.5 w-3.5" />
                            <span>Close source</span>
                          </>
                        ) : (
                          <span>
                            Inspect source ({project.snippets.length}{" "}
                            {project.snippets.length === 1 ? "file" : "files"})
                          </span>
                        )}
                      </button>

                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="link-underline text-xs"
                        >
                          <span>GitHub</span>
                          <IconArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="link-underline text-xs"
                        >
                          <span>Live site</span>
                          <IconArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>

                    <p className="font-mono text-[10px] text-ink-muted">
                      {project.context}
                    </p>
                  </div>
                </div>

                {/* Expandable full-width architectural source sheet */}
                <AnimatePresence initial={false}>
                  {isOpen && snippet && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                      className="no-print overflow-hidden"
                    >
                      <div className="space-y-4 pt-2">
                        {project.snippets.length > 1 && (
                          <div className="flex flex-wrap gap-6 rule-b" role="tablist" aria-label="Source files">
                            {project.snippets.map((snip, sIdx) => {
                              const selected = sIdx === tabIdx;
                              return (
                                <button
                                  key={snip.filename}
                                  type="button"
                                  role="tab"
                                  aria-selected={selected}
                                  onClick={() =>
                                    setActiveTabByProject((prev) => ({
                                      ...prev,
                                      [project.id]: sIdx
                                    }))
                                  }
                                  className={`relative pb-3 font-mono text-xs transition-colors ${
                                    selected
                                      ? "text-ink"
                                      : "text-ink-muted hover:text-ink"
                                  }`}
                                >
                                  {snip.filename}
                                  {selected && (
                                    <span className="absolute inset-x-0 bottom-[-1px] h-[1.5px] bg-accent" />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        )}
                        <CodeBlock
                          filename={snippet.filename}
                          language={snippet.language}
                          label={snippet.label}
                          code={snippet.code}
                        />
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
