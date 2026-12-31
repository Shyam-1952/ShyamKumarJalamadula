type DiagramProps = {
  id: "aks-jenkins" | "infra-app-alignment";
};

type MobileStep = {
  title: string;
  sub: string;
  accent: "slate" | "sky" | "emerald";
};

const NodeBox = ({
  x,
  y,
  w,
  h,
  title,
  sub,
  accent = "slate"
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub: string;
  accent?: "slate" | "sky" | "emerald";
}) => {
  const stroke =
    accent === "sky"
      ? "#38BDF8"
      : accent === "emerald"
        ? "#34D399"
        : "#334155";
  const fill =
    accent === "sky"
      ? "#0c1e35"
      : accent === "emerald"
        ? "#071f1b"
        : "#0f172a";
  const titleColor =
    accent === "sky"
      ? "#e0f2fe"
      : accent === "emerald"
        ? "#d1fae5"
        : "#f1f5f9";

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="10"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.25"
        strokeOpacity={accent === "slate" ? 0.9 : 0.65}
      />
      <text
        x={x + w / 2}
        y={y + h / 2 - 5}
        textAnchor="middle"
        fill={titleColor}
        fontSize="12.5"
        fontWeight="600"
        fontFamily="Inter, system-ui, sans-serif"
      >
        {title}
      </text>
      <text
        x={x + w / 2}
        y={y + h / 2 + 13}
        textAnchor="middle"
        fill="#94a3b8"
        fontSize="10.5"
        fontFamily="'JetBrains Mono', ui-monospace, monospace"
      >
        {sub}
      </text>
    </g>
  );
};

const MobileFlow = ({
  steps,
  footerNote
}: {
  steps: MobileStep[];
  footerNote: string;
}) => (
  <div className="space-y-2 sm:hidden" role="list" aria-label="Architecture flow">
    {steps.map((step, i) => {
      const border =
        step.accent === "sky"
          ? "border-sky-500/45 bg-[#0c1e35]"
          : step.accent === "emerald"
            ? "border-emerald-500/45 bg-[#071f1b]"
            : "border-slate-700/80 bg-[#0f172a]";
      return (
        <div key={step.title} role="listitem">
          <div className={`rounded-xl border px-4 py-3 ${border}`}>
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold text-slate-50">{step.title}</p>
              <span className="font-mono text-xs text-slate-400">
                0{i + 1}
              </span>
            </div>
            <p className="mt-0.5 font-mono text-xs text-slate-300">{step.sub}</p>
          </div>
          {i < steps.length - 1 && (
            <div className="flex justify-center py-1" aria-hidden="true">
              <span className="h-4 w-px bg-sky-500/50" />
            </div>
          )}
        </div>
      );
    })}
    <p className="pt-2 font-mono text-xs text-emerald-300">{footerNote}</p>
  </div>
);

export const ArchitectureDiagram = ({ id }: DiagramProps) => {
  if (id === "aks-jenkins") {
    const mobileSteps: MobileStep[] = [
      { title: "GitHub", sub: "PR / main push trigger", accent: "slate" },
      { title: "Jenkins CI", sub: "checkout · build · unit test", accent: "sky" },
      { title: "Docker + Scans", sub: "SonarQube · Trivy checks", accent: "sky" },
      { title: "Azure ACR", sub: "tagged container images", accent: "sky" },
      { title: "AKS Cluster", sub: "namespaces: dev · stage · prod", accent: "emerald" },
      { title: "Observability", sub: "Prometheus · Grafana · Azure Monitor", accent: "emerald" }
    ];

    return (
      <div className="keep-dark rounded-xl border border-slate-800/90 bg-[#060a14] p-4 sm:p-5">
        <MobileFlow
          steps={mobileSteps}
          footerNote="↺ Telemetry & alerts stream continuously back from AKS."
        />
        <div className="hidden sm:block">
          <svg
            viewBox="0 0 820 230"
            className="h-auto w-full"
            role="img"
            aria-labelledby="diag-jenkins-title diag-jenkins-desc"
          >
            <title id="diag-jenkins-title">
              Standardized Jenkins to AKS Deployment Architecture
            </title>
            <desc id="diag-jenkins-desc">
              Pipeline flow from GitHub through Jenkins build and security scans
              to Azure Container Registry and AKS namespaces monitored by
              Prometheus and Grafana.
            </desc>
            <defs>
              <marker
                id="arrow-sky"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#38BDF8" />
              </marker>
              <marker
                id="arrow-emerald"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#34D399" />
              </marker>
            </defs>

            <line x1="136" y1="68" x2="178" y2="68" stroke="#38BDF8" strokeWidth="1.75" className="animate-flow-dash" markerEnd="url(#arrow-sky)" />
            <line x1="316" y1="68" x2="358" y2="68" stroke="#38BDF8" strokeWidth="1.75" className="animate-flow-dash" markerEnd="url(#arrow-sky)" />
            <line x1="496" y1="68" x2="538" y2="68" stroke="#38BDF8" strokeWidth="1.75" className="animate-flow-dash" markerEnd="url(#arrow-sky)" />
            <path d="M 666 68 L 690 68 L 690 122 L 660 122" fill="none" stroke="#34D399" strokeWidth="1.75" className="animate-flow-dash" markerEnd="url(#arrow-emerald)" />

            <path
              d="M 410 176 L 300 176"
              stroke="#34D399"
              strokeWidth="1.5"
              className="animate-flow-dash-slow"
              markerEnd="url(#arrow-emerald)"
            />
            <line x1="427" y1="100" x2="427" y2="132" stroke="#475569" strokeWidth="1.2" strokeDasharray="3 3" />

            <NodeBox x={16} y={36} w={120} h={64} title="GitHub" sub="PR / main push" />
            <NodeBox x={182} y={36} w={134} h={64} title="Jenkins CI" sub="build + unit test" accent="sky" />
            <NodeBox x={362} y={36} w={134} h={64} title="Docker + Scans" sub="SonarQube · Trivy" accent="sky" />
            <NodeBox x={542} y={36} w={124} h={64} title="Azure ACR" sub="tagged images" accent="sky" />

            <rect
              x="412"
              y="136"
              width="244"
              height="76"
              rx="12"
              fill="#07131e"
              stroke="#34D399"
              strokeOpacity="0.45"
              strokeDasharray="5 4"
            />
            <text
              x="426"
              y="153"
              fill="#34D399"
              fontSize="10"
              fontWeight="600"
              fontFamily="'JetBrains Mono', ui-monospace, monospace"
            >
              AKS CLUSTER · NAMESPACES
            </text>
            <rect x="424" y="162" width="68" height="36" rx="7" fill="#0f172a" stroke="#334155" />
            <text x="458" y="184" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontFamily="'JetBrains Mono', ui-monospace, monospace">
              dev
            </text>
            <rect x="500" y="162" width="68" height="36" rx="7" fill="#0f172a" stroke="#334155" />
            <text x="534" y="184" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontFamily="'JetBrains Mono', ui-monospace, monospace">
              stage
            </text>
            <rect x="576" y="162" width="68" height="36" rx="7" fill="#071f1b" stroke="#34D399" strokeOpacity="0.7" />
            <text x="610" y="184" textAnchor="middle" fill="#d1fae5" fontSize="11" fontWeight="600" fontFamily="'JetBrains Mono', ui-monospace, monospace">
              prod
            </text>

            <NodeBox
              x={16}
              y={144}
              w={278}
              h={64}
              title="Prometheus · Grafana · Azure Monitor"
              sub="metrics · dashboards · alerts"
              accent="emerald"
            />

            <text
              x="355"
              y="168"
              textAnchor="middle"
              fill="#94a3b8"
              fontSize="10"
              fontFamily="'JetBrains Mono', ui-monospace, monospace"
            >
              telemetry
            </text>
          </svg>
        </div>
      </div>
    );
  }

  const tfMobileSteps: MobileStep[] = [
    { title: "Azure DevOps", sub: "YAML pipeline trigger", accent: "slate" },
    { title: "Terraform Plan", sub: "reusable modules + workspaces", accent: "sky" },
    { title: "Quality + Gate", sub: "SonarQube · manual approval", accent: "sky" },
    { title: "Apply & Promote", sub: "unified infra + app rollout", accent: "emerald" },
    { title: "Azure Networking", sub: "VNets · NSGs · AppGW · LB", accent: "sky" },
    { title: "AKS Workload Rollout", sub: "Helm upgrade · aligned env", accent: "emerald" }
  ];

  return (
    <div className="keep-dark rounded-xl border border-slate-800/90 bg-[#060a14] p-4 sm:p-5">
      <MobileFlow
        steps={tfMobileSteps}
        footerNote="✓ Infra and application changes promote together behind approvals."
      />
      <div className="hidden sm:block">
        <svg
          viewBox="0 0 820 230"
          className="h-auto w-full"
          role="img"
          aria-labelledby="diag-tf-title diag-tf-desc"
        >
          <title id="diag-tf-title">
            Unified Terraform and Application Release Pipeline Architecture
          </title>
          <desc id="diag-tf-desc">
            Azure DevOps YAML pipeline running Terraform plan, SonarQube quality
            gates, and manual approvals before applying Azure networking modules
            and deploying applications to AKS.
          </desc>
          <defs>
            <marker
              id="arrow-tf-sky"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#38BDF8" />
            </marker>
            <marker
              id="arrow-tf-em"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#34D399" />
            </marker>
          </defs>

          <line x1="158" y1="68" x2="196" y2="68" stroke="#38BDF8" strokeWidth="1.75" className="animate-flow-dash" markerEnd="url(#arrow-tf-sky)" />
          <line x1="358" y1="68" x2="396" y2="68" stroke="#38BDF8" strokeWidth="1.75" className="animate-flow-dash" markerEnd="url(#arrow-tf-sky)" />
          <line x1="560" y1="68" x2="598" y2="68" stroke="#34D399" strokeWidth="1.75" className="animate-flow-dash" markerEnd="url(#arrow-tf-em)" />

          <path d="M 695 100 L 695 124 L 220 124 L 220 144" stroke="#38BDF8" strokeWidth="1.6" fill="none" className="animate-flow-dash-slow" markerEnd="url(#arrow-tf-sky)" />
          <path d="M 695 100 L 695 124 L 590 124 L 590 144" stroke="#34D399" strokeWidth="1.6" fill="none" className="animate-flow-dash-slow" markerEnd="url(#arrow-tf-em)" />

          <NodeBox x={16} y={36} w={142} h={64} title="Azure DevOps" sub="YAML trigger" />
          <NodeBox x={200} y={36} w={158} h={64} title="Terraform Plan" sub="modules + workspaces" accent="sky" />
          <NodeBox x={400} y={36} w={160} h={64} title="Quality + Gate" sub="SonarQube · approval" accent="sky" />
          <NodeBox x={602} y={36} w={186} h={64} title="Apply & Promote" sub="infra + app release" accent="emerald" />

          <NodeBox
            x={50}
            y={148}
            w={340}
            h={64}
            title="Azure Networking Foundation"
            sub="VNets · NSGs · App Gateway · Load Balancer"
            accent="sky"
          />
          <NodeBox
            x={426}
            y={148}
            w={340}
            h={64}
            title="AKS Workload Rollout"
            sub="Helm upgrade · consistent env config"
            accent="emerald"
          />
        </svg>
      </div>
    </div>
  );
};
