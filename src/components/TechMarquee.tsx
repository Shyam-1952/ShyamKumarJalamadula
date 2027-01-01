import { TechIcon } from "./TechIcon";

const MARQUEE_ITEMS = [
  "Microsoft Azure",
  "Terraform",
  "Docker",
  "Kubernetes (AKS)",
  "Helm Charts",
  "Jenkins",
  "Azure DevOps",
  "GitHub Actions",
  "Ansible",
  "Prometheus",
  "Grafana",
  "SonarQube",
  "Trivy",
  "Azure Monitor",
  "Linux",
  "PowerShell"
];

/**
 * Infinite GPU-composited horizontal tech stack ribbon with soft edge masks.
 * Pauses smoothly on hover and disables motion under prefers-reduced-motion.
 */
export const TechMarquee = () => (
  <section
    aria-label="Core technologies marquee"
    className="no-print relative overflow-hidden border-y border-slate-800/70 bg-surface/40 py-5"
  >
    <div className="marquee-mask flex overflow-hidden">
      <div className="marquee-track flex shrink-0 items-center gap-3 pr-3">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            aria-hidden={idx >= MARQUEE_ITEMS.length}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-800/80 bg-[#060a14]/90 px-4 py-2 font-mono text-xs font-medium text-slate-200 shadow-sm transition-colors hover:border-sky-500/45 hover:text-sky-200"
          >
            <TechIcon name={item} className="h-3.5 w-3.5 text-sky-400" />
            <span className="whitespace-nowrap">{item}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);
