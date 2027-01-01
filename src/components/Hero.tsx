import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { heroMetrics, profile } from "../data/profile";
import {
  IconArrowUpRight,
  IconCheckCircle,
  IconDownload,
  IconGitHub,
  IconLinkedIn,
  IconMapPin
} from "./Icons";
import { EASE_EDITORIAL } from "./MotionPrimitives";

type DeliveryStage = {
  id: string;
  index: string;
  title: string;
  tools: string;
  summary: string;
  guarantee: string;
};

const deliveryStages: DeliveryStage[] = [
  {
    id: "source",
    index: "01",
    title: "Source & Branching",
    tools: "GitHub · Azure Repos",
    summary:
      "Pull-request workflows and branch rules trigger automated validation before code merges into main or release branches.",
    guarantee: "Auditable change history on every release"
  },
  {
    id: "quality",
    index: "02",
    title: "Quality & Security",
    tools: "SonarQube · Trivy",
    summary:
      "Static analysis checks code quality gates while container scans catch HIGH and CRITICAL vulnerabilities prior to promotion.",
    guarantee: "Fails fast before vulnerable images reach AKS"
  },
  {
    id: "iac",
    index: "03",
    title: "Infrastructure Plan",
    tools: "Terraform · azurerm state",
    summary:
      "Modular Terraform stacks manage VNets, NSGs, Application Gateway, Load Balancers, and AKS with workspace separation.",
    guarantee: "Reviewed tfplan artifact applied verbatim"
  },
  {
    id: "deploy",
    index: "04",
    title: "Registry & AKS Rollout",
    tools: "Docker · ACR · Helm",
    summary:
      "Multi-stage container images push to Azure Container Registry using CI-managed credentials and deploy across isolated namespaces.",
    guarantee: "Atomic Helm upgrades with readiness probes"
  },
  {
    id: "observe",
    index: "05",
    title: "Observability",
    tools: "Prometheus · Grafana · Azure Monitor",
    summary:
      "Service health metrics, dashboards, and focused alert rules surface regressions quickly for reliable day-to-day support.",
    guarantee: "Faster triage across dev, stage, and prod"
  }
];

export const Hero = () => {
  const [activeStageId, setActiveStageId] = useState<string>(deliveryStages[0].id);
  const activeStage =
    deliveryStages.find((s) => s.id === activeStageId) ?? deliveryStages[0];

  const handleResumeAction = () => {
    if (profile.resumePdfUrl) {
      window.open(profile.resumePdfUrl, "_blank", "noopener,noreferrer");
      return;
    }
    window.print();
  };

  return (
    <section
      id="top"
      className="relative scroll-mt-20 pb-14 pt-10 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16"
    >
      {/* Print-only ATS resume header */}
      <div className="print-only mb-6 border-b border-hairline pb-4">
        <h1 className="font-display text-2xl font-bold text-ink">{profile.name}</h1>
        <p className="mt-1 text-sm font-medium text-ink-secondary">
          {profile.roleTitle} · {profile.focusArea}
        </p>
        <p className="mt-1 font-mono text-xs text-ink-muted">
          {profile.location} · {profile.email} · {profile.phone} · {profile.githubLabel}
        </p>
      </div>

      <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left: Editorial headline & value proposition */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, ease: EASE_EDITORIAL }}
          className="space-y-6 lg:col-span-7"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="status-pill">
              <span
                className="h-1.5 w-1.5 rounded-full bg-ok"
                aria-hidden="true"
              />
              {profile.availability}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
              <IconMapPin className="h-3.5 w-3.5 shrink-0" />
              {profile.location}
            </span>
          </div>

          <div className="space-y-4">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">
              {profile.roleTitle} · {profile.focusArea}
            </p>
            <h1 className="font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]">
              {profile.name}
            </h1>
            <p className="max-w-[34ch] font-display text-lg font-semibold leading-snug text-ink-secondary sm:text-xl">
              {profile.headline}
            </p>
            <p className="max-w-[58ch] text-[15px] leading-relaxed text-ink-muted sm:text-base">
              {profile.summary}
            </p>
          </div>

          <div className="no-print flex flex-wrap items-center gap-3 pt-1">
            <a href="#case-studies" className="btn-primary">
              <span>View Case Studies</span>
              <IconArrowUpRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={handleResumeAction}
              className="btn-secondary"
            >
              <IconDownload className="h-4 w-4" />
              <span>{profile.resumePdfUrl ? "Download CV" : "Print / Save CV"}</span>
            </button>

            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Visit GitHub profile"
              title="GitHub"
              className="btn-secondary h-[42px] w-[42px] px-0"
            >
              <IconGitHub className="h-4 w-4" />
            </a>

            {profile.linkedinUrl && (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Visit LinkedIn profile"
                title="LinkedIn"
                className="btn-secondary h-[42px] w-[42px] px-0"
              >
                <IconLinkedIn className="h-4 w-4" />
              </a>
            )}
          </div>
        </motion.div>

        {/* Right: Honest Interactive Delivery Blueprint */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: EASE_EDITORIAL }}
          className="no-print lg:col-span-5"
        >
          <div className="panel overflow-hidden rounded-2xl">
            <div className="flex items-center justify-between border-b border-hairline bg-surface-subtle px-5 py-3.5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  Delivery Blueprint
                </p>
                <p className="text-xs font-medium text-ink">
                  Production Azure &amp; AKS Workflow
                </p>
              </div>
              <span className="font-mono text-[11px] text-ink-muted">
                Click stage
              </span>
            </div>

            <div className="divide-y divide-hairline" role="listbox" aria-label="Delivery workflow stages">
              {deliveryStages.map((stage) => {
                const selected = stage.id === activeStageId;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    onClick={() => setActiveStageId(stage.id)}
                    className={`flex w-full items-center justify-between gap-3 px-5 py-3 text-left transition-colors ${
                      selected
                        ? "bg-surface-elevated text-ink"
                        : "bg-transparent text-ink-secondary hover:bg-surface-subtle hover:text-ink"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`tabular-nums font-mono text-xs font-medium ${
                          selected ? "text-accent" : "text-ink-muted"
                        }`}
                      >
                        {stage.index}
                      </span>
                      <span className="truncate text-sm font-medium">
                        {stage.title}
                      </span>
                    </div>
                    <span
                      className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
                        selected ? "bg-accent" : "bg-hairline-strong"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            <div className="border-t border-hairline bg-surface-subtle p-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="space-y-2.5"
                >
                  <p className="font-mono text-xs font-medium text-accent">
                    {activeStage.tools}
                  </p>
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {activeStage.summary}
                  </p>
                  <p className="inline-flex items-center gap-1.5 font-mono text-xs text-ok">
                    <IconCheckCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{activeStage.guarantee}</span>
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Metrics Hairline Strip — no flash-to-zero animation, no fake tenure */}
      <dl className="mt-14 grid gap-6 border-t border-hairline pt-8 sm:grid-cols-3 lg:mt-16">
        {heroMetrics.map((metric) => (
          <div key={metric.label} className="space-y-1">
            <dd className="tabular-nums font-display text-3xl font-extrabold tracking-tight text-ink sm:text-[2.25rem]">
              {metric.value}
            </dd>
            <dt className="text-sm font-semibold text-ink-secondary">
              {metric.label}
            </dt>
            <p className="text-xs leading-relaxed text-ink-muted">
              {metric.detail}
            </p>
          </div>
        ))}
      </dl>
    </section>
  );
};
