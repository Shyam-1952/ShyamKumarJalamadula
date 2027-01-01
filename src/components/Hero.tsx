import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { heroMetrics, profile } from "../data/profile";
import { handleTabKeyDown } from "../utils/tabs";
import {
  IconArrowUpRight,
  IconCheckCircle,
  IconDownload,
  IconGitHub,
  IconMapPin,
  IconPlay,
  IconTerminal
} from "./Icons";
import {
  AnimatedStat,
  EASE_OUT,
  MaskLine,
  ParallaxLayer,
  staggerContainer,
  staggerItem
} from "./MotionPrimitives";
import { SpotlightCard } from "./SpotlightCard";

type TerminalTab = "pipeline" | "terraform";

const TERMINAL_TAB_IDS: readonly TerminalTab[] = ["pipeline", "terraform"];

const terminalTabs: { id: TerminalTab; label: string }[] = [
  { id: "pipeline", label: "pipeline.log" },
  { id: "terraform", label: "terraform" }
];

const pipelineStages = [
  { name: "checkout", tool: "GitHub / Azure Repos", duration: "0.4s" },
  { name: "quality-gate", tool: "SonarQube · Trivy", duration: "0.6s" },
  { name: "image-push", tool: "Docker → Azure ACR", duration: "0.5s" },
  { name: "deploy-aks", tool: "Helm · dev/stage/prod", duration: "0.7s" },
  { name: "observe", tool: "Prometheus · Grafana", duration: "live" }
];

export const Hero = () => {
  const [activeTab, setActiveTab] = useState<TerminalTab>("pipeline");
  const [completedCount, setCompletedCount] = useState(pipelineStages.length);
  const [runningIdx, setRunningIdx] = useState<number | null>(null);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const replayPipeline = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setCompletedCount(0);
    setRunningIdx(0);

    let elapsed = 0;
    pipelineStages.forEach((_, idx) => {
      const stepMs = idx === pipelineStages.length - 1 ? 380 : 420;
      const startTimer = window.setTimeout(() => setRunningIdx(idx), elapsed);
      elapsed += stepMs;
      const doneTimer = window.setTimeout(() => {
        setCompletedCount(idx + 1);
        setRunningIdx(idx === pipelineStages.length - 1 ? null : idx + 1);
      }, elapsed);
      timersRef.current.push(startTimer, doneTimer);
    });
  };

  return (
    <section id="top" className="scroll-mt-24 pb-12 pt-8 sm:pb-16 sm:pt-12 lg:pt-16">
      <div className="grid items-center gap-10 lg:grid-cols-[1.15fr,0.85fr] lg:gap-12">
        {/* Left: Editorial masked headline & staggered opening sequence */}
        <div className="space-y-6">
          <motion.div
            initial={{ y: 10, opacity: 0.75 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="flex flex-wrap items-center gap-3"
          >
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
          </motion.div>

          <div className="space-y-4">
            <motion.p
              initial={{ opacity: 0.4, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: EASE_OUT }}
              className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-sky-400"
            >
              {profile.title}
            </motion.p>
            <h1 className="font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-slate-50 sm:text-5xl lg:text-[3.5rem]">
              <MaskLine immediate delay={0.08}>
                <span className="bg-gradient-to-r from-slate-50 via-sky-200 to-sky-400 bg-clip-text text-transparent">
                  {profile.name}
                </span>
              </MaskLine>
            </h1>
            <motion.p
              initial={{ opacity: 0.35, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: EASE_OUT }}
              className="font-display text-lg font-semibold leading-snug text-slate-100 sm:text-xl"
            >
              Supporting dependable software &amp; resilient{" "}
              <span className="text-sky-300">Azure infrastructure</span> with
              automated CI/CD.
            </motion.p>
            <motion.p
              initial={{ opacity: 0.35, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: EASE_OUT }}
              className="max-w-xl text-base leading-relaxed text-slate-300"
            >
              Hands-on across software support, Terraform IaC, multistage
              Jenkins &amp; Azure DevOps pipelines, and observable AKS platforms
              built for predictable, secure releases.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0.4, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease: EASE_OUT }}
            className="no-print flex flex-wrap items-center gap-3 pt-1"
          >
            <motion.a
              href="#case-studies"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_24px_-6px_rgba(56,189,248,0.65)] transition-colors hover:bg-sky-300"
            >
              <span>View Case Studies</span>
              <IconArrowUpRight className="h-4 w-4" />
            </motion.a>
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-surface-elevated/80 px-4 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-sky-400/50 hover:text-sky-300"
            >
              <IconDownload className="h-4 w-4" />
              <span>Save Resume</span>
            </motion.button>
            <motion.a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Visit Shyam's GitHub profile"
              className="inline-flex h-[46px] w-[46px] items-center justify-center rounded-xl border border-slate-700 bg-surface/80 text-slate-200 transition-colors hover:border-sky-400/50 hover:text-sky-300"
            >
              <IconGitHub className="h-5 w-5" />
            </motion.a>
          </motion.div>
        </div>

        {/* Right: Interactive DevOps Workspace Preview echoing the Ten Rings intro */}
        <ParallaxLayer offset={24} className="no-print relative">
          {/* Subtle rotating hairline orbital halo behind the terminal card */}
          <svg
            aria-hidden="true"
            viewBox="0 0 420 420"
            className="pointer-events-none absolute -right-16 -top-16 hidden h-[420px] w-[420px] opacity-35 sm:block lg:-right-20 lg:-top-20"
          >
            <circle
              cx="210"
              cy="210"
              r="188"
              fill="none"
              stroke="#38BDF8"
              strokeOpacity="0.28"
              strokeWidth="1"
              strokeDasharray="6 10"
              style={{ transformOrigin: "210px 210px" }}
              className="animate-orbital-slow"
            />
            <circle
              cx="210"
              cy="210"
              r="152"
              fill="none"
              stroke="#34D399"
              strokeOpacity="0.24"
              strokeWidth="1"
              strokeDasharray="18 14"
              style={{ transformOrigin: "210px 210px" }}
              className="animate-orbital-reverse"
            />
          </svg>

          <motion.div
            initial={{ opacity: 0.5, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.14, ease: EASE_OUT }}
            className="gradient-frame relative z-10 shadow-2xl shadow-sky-950/30"
          >
            <SpotlightCard className="card-surface top-accent-line overflow-hidden border-0">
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
              className="min-h-[280px] p-4 sm:p-5"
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
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <p className="font-mono text-xs text-slate-400">
                        $ delivery-workflow --profile azure-aks
                      </p>
                      <button
                        type="button"
                        onClick={replayPipeline}
                        disabled={runningIdx !== null}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-sky-500/35 bg-sky-500/10 px-2.5 py-1 font-mono text-xs font-medium text-sky-200 transition hover:bg-sky-500/20 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        <IconPlay className="h-3 w-3" />
                        <span>
                          {runningIdx !== null ? "Running..." : "Replay run"}
                        </span>
                      </button>
                    </div>
                    {pipelineStages.map((stage, i) => {
                      const isDone = i < completedCount;
                      const isRunning = runningIdx === i;
                      const isObserve = i === pipelineStages.length - 1;
                      return (
                        <motion.div
                          key={stage.name}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.25,
                            delay: i * 0.05,
                            ease: EASE_OUT
                          }}
                          className={`flex flex-col gap-1 rounded-xl border px-3.5 py-2.5 transition-colors sm:flex-row sm:items-center sm:justify-between sm:gap-3 ${
                            isRunning
                              ? "border-sky-500/50 bg-sky-500/10"
                              : "border-slate-800/80 bg-[#060a14]"
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            {isRunning ? (
                              <span
                                className="h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-sky-400/30 border-t-sky-400"
                                aria-label="Running"
                              />
                            ) : isDone && isObserve ? (
                              <span
                                className="relative flex h-4 w-4 shrink-0 items-center justify-center"
                                aria-hidden="true"
                              >
                                <span className="absolute h-2.5 w-2.5 rounded-full bg-emerald-400/50 motion-safe:animate-ping" />
                                <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
                              </span>
                            ) : isDone ? (
                              <IconCheckCircle className="h-4 w-4 shrink-0 text-emerald-400" />
                            ) : (
                              <span
                                className="h-4 w-4 shrink-0 rounded-full border border-slate-600"
                                aria-hidden="true"
                              />
                            )}
                            <span className="font-mono text-xs text-slate-400">
                              0{i + 1}
                            </span>
                            <span className="font-mono text-xs font-medium text-slate-100">
                              {stage.name}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 pl-6 sm:shrink-0 sm:pl-0">
                            <span className="font-mono text-xs text-slate-300">
                              {stage.tool}
                            </span>
                            {isDone && (
                              <span className="rounded bg-emerald-500/10 px-1.5 py-0.5 font-mono text-xs text-emerald-300">
                                {stage.duration}
                              </span>
                            )}
                          </div>
                        </motion.div>
                      );
                    })}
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
              </AnimatePresence>
            </div>
          </SpotlightCard>
          </motion.div>
        </ParallaxLayer>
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
          <motion.div key={metric.label} variants={staggerItem}>
            <SpotlightCard className="card-surface-interactive top-accent-line flex h-full flex-col gap-1 p-5 sm:p-6">
              <AnimatedStat
                value={metric.value}
                className="font-display text-3xl font-extrabold tracking-tight text-slate-50 sm:text-4xl"
              />
              <span className="text-sm font-semibold text-sky-300">
                {metric.label}
              </span>
              <span className="text-xs leading-relaxed text-slate-400">
                {metric.detail}
              </span>
            </SpotlightCard>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};
