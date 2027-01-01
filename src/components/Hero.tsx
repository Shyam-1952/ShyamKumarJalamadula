import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { heroMetrics, profile } from "../data/profile";
import {
  IconArrowRight,
  IconArrowUpRight,
  IconDownload,
  IconGitHub,
  IconLinkedIn
} from "./Icons";
import { BaselineReveal, DrawRule, EASE_OUT_EXPO } from "./MotionPrimitives";

type PipelineStep = {
  id: string;
  index: string;
  label: string;
  tools: string;
  detail: string;
  outcome: string;
};

const steps: PipelineStep[] = [
  {
    id: "source",
    index: "01",
    label: "Source",
    tools: "GitHub · Azure Repos",
    detail:
      "Branch-protected pull requests trigger automated build, test, and security validation before code merges into release branches.",
    outcome: "Traceable change history per commit"
  },
  {
    id: "verify",
    index: "02",
    label: "Quality & Scan",
    tools: "SonarQube · Trivy",
    detail:
      "Static quality gates catch maintainability regressions while container image scanning blocks HIGH and CRITICAL vulnerabilities.",
    outcome: "Defects halted before registry promotion"
  },
  {
    id: "iac",
    index: "03",
    label: "Terraform Plan",
    tools: "Terraform · azurerm state",
    detail:
      "Modular stacks define VNets, NSGs, Application Gateway, Load Balancers, and AKS with workspace isolation and artifact-passed plans.",
    outcome: "Reviewed tfplan applied verbatim"
  },
  {
    id: "deploy",
    index: "04",
    label: "AKS Rollout",
    tools: "Docker · ACR · Helm",
    detail:
      "Images push to Azure Container Registry via centralized CI credentials and deploy into isolated dev, stage, and prod namespaces.",
    outcome: "Atomic Helm upgrades with health probes"
  },
  {
    id: "observe",
    index: "05",
    label: "Observe",
    tools: "Prometheus · Grafana · Azure Monitor",
    detail:
      "Service telemetry, focused dashboards, and targeted alert rules keep day-to-day support proactive and incident triage fast.",
    outcome: "End-to-end production visibility"
  }
];

export const Hero = () => {
  const [activeId, setActiveId] = useState(steps[0].id);
  const current = steps.find((s) => s.id === activeId) ?? steps[0];

  const handleResume = () => {
    if (profile.resumePdfUrl) {
      window.open(profile.resumePdfUrl, "_blank", "noopener,noreferrer");
      return;
    }
    window.print();
  };

  return (
    <section id="top" className="relative scroll-mt-20 pb-16 pt-28 sm:pb-24 sm:pt-32 lg:pb-28 lg:pt-36">
      <div className="editorial-container">
        {/* Print-only ATS resume header */}
        <div className="print-only mb-8 rule-b pb-5">
          <h1 className="font-serif text-4xl leading-none text-ink">{profile.name}</h1>
          <p className="mt-2 text-sm font-medium text-ink-secondary">
            {profile.roleTitle} · {profile.focusArea}
          </p>
          <p className="mt-1 font-mono text-xs text-ink-muted">
            {profile.location} · {profile.email} · {profile.phone} · {profile.githubLabel}
          </p>
        </div>

        {/* Top editorial eyebrow bar */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="mb-8 flex flex-wrap items-center justify-between gap-4 sm:mb-12"
        >
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
            <span className="inline-flex items-center gap-2 text-ok">
              <span className="h-1.5 w-1.5 rounded-full bg-ok" aria-hidden="true" />
              {profile.availability}
            </span>
            <span aria-hidden="true">/</span>
            <span>{profile.roleTitle}</span>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
            {profile.location}
          </p>
        </motion.div>

        {/* Monumental Broadsheet Display Statement */}
        <div className="space-y-8">
          <h1 className="font-serif text-[clamp(3.1rem,9.2vw,8.25rem)] font-normal leading-[0.94] tracking-[-0.025em] text-ink">
            <BaselineReveal immediate delay={0.04}>
              Shyam Kumar
            </BaselineReveal>
            <BaselineReveal immediate delay={0.12}>
              <span className="italic text-accent">Jalamadula</span>
            </BaselineReveal>
          </h1>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: EASE_OUT_EXPO }}
              className="max-w-[44ch] font-serif text-[clamp(1.5rem,2.7vw,2.2rem)] leading-[1.2] tracking-[-0.01em] text-ink-secondary lg:col-span-7"
            >
              Building <span className="italic text-ink">dependable</span> Azure
              infrastructure, automated CI/CD pipelines, and observable AKS
              platforms.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: EASE_OUT_EXPO }}
              className="no-print flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end"
            >
              <a href="#projects" className="cta-solid">
                <span>Selected Work</span>
                <IconArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={handleResume}
                className="cta-outline"
              >
                <IconDownload className="h-4 w-4" />
                <span>{profile.resumePdfUrl ? "Download CV" : "Save CV"}</span>
              </button>

              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                title="GitHub"
                className="inline-flex h-[46px] w-[46px] items-center justify-center rounded-full border border-rule-strong text-ink transition-colors hover:border-ink hover:bg-ink hover:text-canvas"
              >
                <IconGitHub className="h-4 w-4" />
              </a>

              {profile.linkedinUrl && (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  title="LinkedIn"
                  className="inline-flex h-[46px] w-[46px] items-center justify-center rounded-full border border-rule-strong text-ink transition-colors hover:border-ink hover:bg-ink hover:text-canvas"
                >
                  <IconLinkedIn className="h-4 w-4" />
                </a>
              )}
            </motion.div>
          </div>
        </div>

        {/* Hairline Colophon Metrics Strip */}
        <DrawRule className="mt-14 sm:mt-16" delay={0.1} />

        <dl className="grid gap-8 py-8 sm:grid-cols-3 lg:gap-12 lg:py-10">
          {heroMetrics.map((m, idx) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.26 + idx * 0.06, ease: EASE_OUT_EXPO }}
              className="space-y-1.5"
            >
              <dd className="tabular-nums font-serif text-4xl leading-none tracking-[-0.02em] text-ink sm:text-[3.25rem]">
                {m.value}
              </dd>
              <dt className="pt-1 text-sm font-semibold text-ink">
                {m.label}
              </dt>
              <p className="max-w-[34ch] text-xs leading-relaxed text-ink-muted">
                {m.detail}
              </p>
            </motion.div>
          ))}
        </dl>

        {/* Signature Borderless Delivery Architecture Rail */}
        <DrawRule delay={0.15} />

        <div className="no-print pt-8 sm:pt-10">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
              Production Delivery System — Select a stage
            </p>
            <a href="#case-studies" className="link-underline font-mono text-xs">
              <span>Read case studies</span>
              <IconArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div
            role="tablist"
            aria-label="Production delivery pipeline stages"
            className="grid grid-cols-2 rule-b sm:grid-cols-5"
          >
            {steps.map((step) => {
              const selected = step.id === activeId;
              return (
                <button
                  key={step.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(step.id)}
                  className={`relative flex flex-col items-start gap-1 py-4 pr-4 text-left transition-colors ${
                    selected ? "text-ink" : "text-ink-muted hover:text-ink"
                  }`}
                >
                  <span className="tabular-nums font-mono text-[11px]">
                    {step.index}
                  </span>
                  <span className="text-sm font-semibold tracking-[-0.01em]">
                    {step.label}
                  </span>
                  {selected && (
                    <motion.span
                      layoutId="hero-stage-rule"
                      transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                      className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-accent"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="min-h-[84px] pt-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                className="grid gap-4 lg:grid-cols-12 lg:items-baseline"
              >
                <p className="font-mono text-xs font-medium text-accent lg:col-span-3">
                  {current.tools}
                </p>
                <p className="max-w-[62ch] text-sm leading-relaxed text-ink-secondary lg:col-span-6">
                  {current.detail}
                </p>
                <p className="font-mono text-xs text-ok lg:col-span-3 lg:text-right">
                  {current.outcome}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
