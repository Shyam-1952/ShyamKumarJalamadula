import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { heroMetrics, profile } from "../data/profile";
import { handleTabKeyDown } from "../utils/tabs";
import {
  IconArrowUpRight,
  IconCheckCircle,
  IconGitHub,
  IconMapPin,
  IconTerminal
} from "./Icons";
import {
  AnimatedStat,
  EASE_OUT,
  staggerContainer,
  staggerItem
} from "./MotionPrimitives";

type TerminalTab = "pipeline" | "terraform" | "cluster";

const TERMINAL_TAB_IDS: readonly TerminalTab[] = [
  "pipeline",
  "terraform",
  "cluster"
];

const terminalTabs: { id: TerminalTab; label: string }[] = [
  { id: "pipeline", label: "pipeline.log" },
  { id: "terraform", label: "terraform" },
  { id: "cluster", label: "aks-status" }
];

const pipelineStages = [
  { name: "checkout", tool: "GitHub / Azure Repos" },
  { name: "quality-gate", tool: "SonarQube · Trivy" },
  { name: "image-push", tool: "Docker → Azure ACR" },
  { name: "deploy-aks", tool: "Helm · dev/stage/prod" },
  { name: "observe", tool: "Prometheus · Grafana" }
];

export const Hero = () => {
  const [activeTab, setActiveTab] = useState<TerminalTab>("pipeline");

  return (
    <section id="top" className="scroll-mt-24 pb-12 pt-8 sm:pb-16 sm:pt-12 lg:pt-16">
      <div className="grid items-center gap-10 lg:grid-cols-[1.15fr,0.85fr] lg:gap-12">
        {/* Left: Editorial headline & CTAs (opacity 1 on mount for instant LCP) */}
        <motion.div
          initial={{ y: 12 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="space-y-6"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-xs font-medium text-emerald-300">
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {profile.availability}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
              <IconMapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
              {profile.location}
            </span>
          </div>

          <div className="space-y-4">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-sky-400">
              {profile.title}
            </p>
            <h1 className="font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-slate-50 sm:text-5xl lg:text-[3.5rem]">
              <span className="bg-gradient-to-r from-slate-50 via-sky-200 to-sky-400 bg-clip-text text-transparent">
                {profile.name}
              </span>
            </h1>
            <p className="font-display text-lg font-semibold leading-snug text-slate-100 sm:text-xl">
              Shipping resilient{" "}
              <span className="text-sky-300">Azure infrastructure</span> &amp;
              automated CI/CD pipelines.
            </p>
            <p className="max-w-xl text-base leading-relaxed text-slate-300">
              I architect Terraform IaC, multistage Jenkins &amp; Azure DevOps
              pipelines, and observable AKS platforms built for predictable,
              secure releases.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#case-studies"
              className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_24px_-6px_rgba(56,189,248,0.65)] transition hover:bg-sky-300"
            >
              <span>View Case Studies</span>
              <IconArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-surface-elevated/80 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-sky-400/50 hover:text-white"
            >
              <span>Contact Me</span>
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Visit Shyam's GitHub profile"
              className="inline-flex h-[46px] w-[46px] items-center justify-center rounded-xl border border-slate-700 bg-surface/80 text-slate-200 transition hover:border-sky-400/50 hover:text-sky-300"
            >
              <IconGitHub className="h-5 w-5" />
            </a>
          </div>
        </motion.div>

        {/* Right: Interactive DevOps Workspace Preview (mobile-wrap safe) */}
        <motion.div
          initial={{ y: 14 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="card-surface overflow-hidden"
        >
          <div className="flex flex-col gap-3 border-b border-slate-800/90 bg-slate-900/70 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-2">
              <IconTerminal className="h-4 w-4 shrink-0 text-sky-400" />
              <span className="truncate font-mono text-xs font-medium text-slate-200">
                shyam@image-infosystems
              </span>
            </div>
            <div
              className="flex flex-wrap items-center gap-1"
              role="tablist"
              aria-label="Workspace preview tabs"
            >
              {terminalTabs.map((tab) => {
                const selected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    id={`hero-tab-${tab.id}`}
                    type="button"
                    role="tab"
                    tabIndex={selected ? 0 : -1}
                    aria-selected={selected}
                    aria-controls={`hero-panel-${tab.id}`}
                    onClick={() => setActiveTab(tab.id)}
                    onKeyDown={(e) =>
                      handleTabKeyDown(
                        e,
                        TERMINAL_TAB_IDS,
                        tab.id,
                        setActiveTab,
                        "hero-tab"
                      )
                    }
                    className={`rounded-md px-2.5 py-1 font-mono text-xs transition ${
                      selected
                        ? "bg-sky-500/15 text-sky-200 ring-1 ring-inset ring-sky-500/35"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            id={`hero-panel-${activeTab}`}
            role="tabpanel"
            aria-labelledby={`hero-tab-${activeTab}`}
            tabIndex={0}
            className="min-h-[268px] p-4 sm:p-5"
          >
            <AnimatePresence mode="wait">
              {activeTab === "pipeline" && (
                <motion.div
                  key="pipeline"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-2.5"
                >
                  <p className="mb-3 font-mono text-xs text-slate-400">
                    $ delivery-workflow --profile azure-aks
                  </p>
                  {pipelineStages.map((stage, i) => (
                    <motion.div
                      key={stage.name}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.25,
                        delay: i * 0.055,
                        ease: EASE_OUT
                      }}
                      className="flex flex-col gap-1 rounded-xl border border-slate-800/80 bg-[#060a14] px-3.5 py-2.5 transition-colors hover:border-slate-700 sm:flex-row sm:items-center sm:justify-between sm:gap-3"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        {i === pipelineStages.length - 1 ? (
                          <span
                            className="relative flex h-4 w-4 shrink-0 items-center justify-center"
                            aria-hidden="true"
                          >
                            <span className="absolute h-2.5 w-2.5 rounded-full bg-emerald-400/50 motion-safe:animate-ping" />
                            <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
                          </span>
                        ) : (
                          <IconCheckCircle className="h-4 w-4 shrink-0 text-emerald-400" />
                        )}
                        <span className="font-mono text-xs text-slate-400">
                          0{i + 1}
                        </span>
                        <span className="font-mono text-xs font-medium text-slate-100">
                          {stage.name}
                        </span>
                      </div>
                      <span className="pl-6 font-mono text-xs text-slate-300 sm:shrink-0 sm:pl-0">
                        {stage.tool}
                      </span>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {activeTab === "terraform" && (
                <motion.div
                  key="terraform"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-3 font-mono text-xs leading-6"
                >
                  <p className="text-slate-400">$ terraform workspace show</p>
                  <p className="text-emerald-300">production</p>
                  <div className="rounded-xl border border-slate-800/80 bg-[#060a14] p-4 text-slate-200">
                    <p className="text-sky-300"># Reusable Azure modules</p>
                    <p>
                      <span className="text-emerald-400">+</span> module.vnet
                      <span className="text-slate-400"> (VNets · NSGs · Firewall)</span>
                    </p>
                    <p>
                      <span className="text-emerald-400">+</span> module.aks
                      <span className="text-slate-400"> (Namespaces · Ingress)</span>
                    </p>
                    <p>
                      <span className="text-emerald-400">+</span> module.data
                      <span className="text-slate-400"> (Azure SQL · Storage)</span>
                    </p>
                    <p>
                      <span className="text-emerald-400">+</span> module.gateway
                      <span className="text-slate-400"> (App Gateway · LB)</span>
                    </p>
                  </div>
                  <p className="text-slate-300">
                    State backend:{" "}
                    <span className="text-sky-300">azurerm remote state</span>
                  </p>
                </motion.div>
              )}

              {activeTab === "cluster" && (
                <motion.div
                  key="cluster"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-3"
                >
                  <p className="font-mono text-xs text-slate-400">
                    $ core-stack --snapshot
                  </p>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {[
                      { k: "Role", v: "Executive - Software Support" },
                      { k: "Cloud", v: "Microsoft Azure" },
                      { k: "CI/CD", v: "Azure DevOps · Jenkins" },
                      { k: "Containers", v: "Docker · AKS · Helm" },
                      { k: "IaC", v: "Terraform · Ansible" },
                      { k: "Security", v: "SonarQube · Trivy" }
                    ].map((row) => (
                      <div
                        key={row.k}
                        className="rounded-xl border border-slate-800/80 bg-[#060a14] px-3.5 py-2.5"
                      >
                        <p className="font-mono text-xs text-slate-400">
                          {row.k}
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-slate-100">
                          {row.v}
                        </p>
                      </div>
                    ))}
                  </div>
                  <p className="font-mono text-xs text-slate-400">
                    Observability:{" "}
                    <span className="text-emerald-300">
                      Prometheus · Grafana · Azure Monitor
                    </span>
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Metrics Strip */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: "some" }}
        className="mt-12 grid gap-4 sm:grid-cols-3 lg:mt-16"
      >
        {heroMetrics.map((metric) => (
          <motion.div
            key={metric.label}
            variants={staggerItem}
            className="card-surface-interactive flex flex-col gap-1 p-5 sm:p-6"
          >
            <AnimatedStat
              value={metric.value}
              className="font-display text-3xl font-bold tracking-tight text-slate-50"
            />
            <span className="text-sm font-semibold text-sky-300">
              {metric.label}
            </span>
            <span className="text-xs leading-relaxed text-slate-400">
              {metric.detail}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};
