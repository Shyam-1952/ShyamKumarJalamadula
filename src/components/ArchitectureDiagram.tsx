type DiagramProps = {
  id: "aks-jenkins" | "infra-app-alignment";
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

export const ArchitectureDiagram = ({ id }: DiagramProps) => {
  if (id === "aks-jenkins") {
    return (
      <div className="overflow-x-auto rounded-xl border border-slate-800/90 bg-[#060a14] p-4 sm:p-5">
        <svg
          viewBox="0 0 820 230"
          className="h-auto w-full min-w-[640px]"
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

          {/* Main Flow Arrows */}
          <line x1="136" y1="68" x2="178" y2="68" stroke="#38BDF8" strokeWidth="1.5" markerEnd="url(#arrow-sky)" />
          <line x1="316" y1="68" x2="358" y2="68" stroke="#38BDF8" strokeWidth="1.5" markerEnd="url(#arrow-sky)" />
          <line x1="496" y1="68" x2="538" y2="68" stroke="#38BDF8" strokeWidth="1.5" markerEnd="url(#arrow-sky)" />
          <line x1="666" y1="68" x2="690" y2="68" stroke="#34D399" strokeWidth="1.5" />
          <line x1="690" y1="68" x2="690" y2="122" stroke="#34D399" strokeWidth="1.5" />
          <line x1="690" y1="122" x2="660" y2="122" stroke="#34D399" strokeWidth="1.5" markerEnd="url(#arrow-emerald)" />

          {/* Telemetry Return */}
          <path
            d="M 410 176 L 300 176"
            stroke="#34D399"
            strokeWidth="1.4"
            strokeDasharray="4 4"
            markerEnd="url(#arrow-emerald)"
          />
          <line x1="427" y1="100" x2="427" y2="132" stroke="#475569" strokeWidth="1.2" strokeDasharray="3 3" />

          {/* Nodes Row 1 */}
          <NodeBox x={16} y={36} w={120} h={64} title="GitHub" sub="PR / main push" />
          <NodeBox x={182} y={36} w={134} h={64} title="Jenkins CI" sub="build + unit test" accent="sky" />
          <NodeBox x={362} y={36} w={134} h={64} title="Docker + Scans" sub="SonarQube · Trivy" accent="sky" />
          <NodeBox x={542} y={36} w={124} h={64} title="Azure ACR" sub="tagged images" accent="sky" />

          {/* AKS Cluster Boundary */}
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

          {/* Observability */}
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
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-800/90 bg-[#060a14] p-4 sm:p-5">
      <svg
        viewBox="0 0 820 230"
        className="h-auto w-full min-w-[640px]"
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

        {/* Top Flow */}
        <line x1="158" y1="68" x2="196" y2="68" stroke="#38BDF8" strokeWidth="1.5" markerEnd="url(#arrow-tf-sky)" />
        <line x1="358" y1="68" x2="396" y2="68" stroke="#38BDF8" strokeWidth="1.5" markerEnd="url(#arrow-tf-sky)" />
        <line x1="560" y1="68" x2="598" y2="68" stroke="#34D399" strokeWidth="1.5" markerEnd="url(#arrow-tf-em)" />

        {/* Fan down from Apply */}
        <path d="M 695 100 L 695 124 L 220 124 L 220 144" stroke="#38BDF8" strokeWidth="1.4" fill="none" markerEnd="url(#arrow-tf-sky)" />
        <path d="M 695 100 L 695 124 L 590 124 L 590 144" stroke="#34D399" strokeWidth="1.4" fill="none" markerEnd="url(#arrow-tf-em)" />

        <NodeBox x={16} y={36} w={142} h={64} title="Azure DevOps" sub="YAML trigger" />
        <NodeBox x={200} y={36} w={158} h={64} title="Terraform Plan" sub="modules + workspaces" accent="sky" />
        <NodeBox x={400} y={36} w={160} h={64} title="Quality + Gate" sub="SonarQube · approval" accent="sky" />
        <NodeBox x={602} y={36} w={186} h={64} title="Apply & Promote" sub="infra + app release" accent="emerald" />

        {/* Bottom Parallel Targets */}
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
  );
};
