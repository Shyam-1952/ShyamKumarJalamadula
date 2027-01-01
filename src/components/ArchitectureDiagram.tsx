type DiagramProps = {
  id: "aks-jenkins" | "infra-app-alignment";
};

type MobileStep = {
  title: string;
  sub: string;
  tone: "neutral" | "accent" | "positive";
};

const NodeBox = ({
  x,
  y,
  w,
  h,
  title,
  sub,
  tone = "neutral"
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub: string;
  tone?: "neutral" | "accent" | "positive";
}) => {
  const stroke =
    tone === "accent"
      ? "var(--accent)"
      : tone === "positive"
        ? "var(--positive)"
        : "var(--border-strong)";
  const fill =
    tone === "accent"
      ? "var(--accent-soft)"
      : tone === "positive"
        ? "var(--positive-soft)"
        : "var(--bg)";

  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="8" fill={fill} stroke={stroke} strokeWidth="1.25" />
      <text
        x={x + w / 2}
        y={y + h / 2 - 4}
        textAnchor="middle"
        fill="var(--fg)"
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
        fill="var(--fg-muted)"
        fontSize="10"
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
  <div className="divide-y divide-border sm:hidden" role="list" aria-label="Architecture flow">
    {steps.map((step, i) => (
      <div key={step.title} role="listitem" className="flex items-baseline gap-3 py-3">
        <span className="tabular-nums font-mono text-xs text-fg-muted">
          0{i + 1}
        </span>
        <div>
          <p className="text-sm font-semibold text-fg">{step.title}</p>
          <p className="font-mono text-xs text-fg-muted">{step.sub}</p>
        </div>
      </div>
    ))}
    <p className="pt-3 text-xs font-medium text-positive">{footerNote}</p>
  </div>
);

const DiagramMarkers = ({ prefix }: { prefix: string }) => (
  <defs>
    <marker
      id={`${prefix}-accent`}
      viewBox="0 0 10 10"
      refX="8"
      refY="5"
      markerWidth="6"
      markerHeight="6"
      orient="auto-start-reverse"
    >
      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
    </marker>
    <marker
      id={`${prefix}-pos`}
      viewBox="0 0 10 10"
      refX="8"
      refY="5"
      markerWidth="6"
      markerHeight="6"
      orient="auto-start-reverse"
    >
      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--positive)" />
    </marker>
  </defs>
);

export const ArchitectureDiagram = ({ id }: DiagramProps) => {
  if (id === "aks-jenkins") {
    const mobileSteps: MobileStep[] = [
      { title: "GitHub", sub: "PR / main push trigger", tone: "neutral" },
      { title: "Jenkins CI", sub: "checkout · build · unit test", tone: "accent" },
      { title: "Docker + Scans", sub: "SonarQube · Trivy checks", tone: "accent" },
      { title: "Azure ACR", sub: "tagged container images", tone: "accent" },
      { title: "AKS Cluster", sub: "Helm · dev / stage / prod", tone: "positive" },
      { title: "Observability", sub: "Prometheus · Grafana · Azure Monitor", tone: "positive" }
    ];

    return (
      <div className="rounded-lg border border-border bg-surface p-5 sm:p-6">
        <MobileFlow
          steps={mobileSteps}
          footerNote="Telemetry and alerts stream continuously back from AKS."
        />
        <div className="hidden sm:block">
          <svg
            viewBox="0 0 820 236"
            className="h-auto w-full"
            role="img"
            aria-labelledby="diag-jenkins-title diag-jenkins-desc"
          >
            <title id="diag-jenkins-title">
              Standardized Jenkins to AKS Deployment Architecture
            </title>
            <desc id="diag-jenkins-desc">
              Pipeline flow from GitHub through Jenkins build, SonarQube and
              Trivy security scans, Azure Container Registry, and AKS namespaces
              monitored by Prometheus, Grafana, and Azure Monitor.
            </desc>
            <DiagramMarkers prefix="diag-jenkins" />

            <line x1="136" y1="68" x2="178" y2="68" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#diag-jenkins-accent)" />
            <line x1="316" y1="68" x2="358" y2="68" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#diag-jenkins-accent)" />
            <line x1="496" y1="68" x2="538" y2="68" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#diag-jenkins-accent)" />
            <path d="M 666 68 L 692 68 L 692 174 L 660 174" fill="none" stroke="var(--positive)" strokeWidth="1.5" markerEnd="url(#diag-jenkins-pos)" />
            <line x1="412" y1="176" x2="302" y2="176" stroke="var(--positive)" strokeWidth="1.5" markerEnd="url(#diag-jenkins-pos)" />

            <NodeBox x={16} y={36} w={120} h={64} title="GitHub" sub="PR / main push" />
            <NodeBox x={182} y={36} w={134} h={64} title="Jenkins CI" sub="build + unit test" tone="accent" />
            <NodeBox x={362} y={36} w={134} h={64} title="Docker + Scans" sub="SonarQube · Trivy" tone="accent" />
            <NodeBox x={542} y={36} w={124} h={64} title="Azure ACR" sub="tagged images" tone="accent" />

            <rect
              x="412"
              y="136"
              width="244"
              height="80"
              rx="8"
              fill="var(--bg)"
              stroke="var(--positive)"
              strokeDasharray="4 3"
            />
            <text
              x="426"
              y="155"
              fill="var(--positive)"
              fontSize="10"
              fontWeight="600"
              fontFamily="'JetBrains Mono', ui-monospace, monospace"
            >
              AKS · Helm namespaces
            </text>
            <rect x="424" y="166" width="68" height="36" rx="6" fill="var(--surface)" stroke="var(--border)" />
            <text x="458" y="188" textAnchor="middle" fill="var(--fg-secondary)" fontSize="11" fontFamily="'JetBrains Mono', monospace">
              dev
            </text>
            <rect x="500" y="166" width="68" height="36" rx="6" fill="var(--surface)" stroke="var(--border)" />
            <text x="534" y="188" textAnchor="middle" fill="var(--fg-secondary)" fontSize="11" fontFamily="'JetBrains Mono', monospace">
              stage
            </text>
            <rect x="576" y="166" width="68" height="36" rx="6" fill="var(--positive-soft)" stroke="var(--positive)" />
            <text x="610" y="188" textAnchor="middle" fill="var(--positive)" fontSize="11" fontWeight="600" fontFamily="'JetBrains Mono', monospace">
              prod
            </text>

            <NodeBox
              x={16}
              y={144}
              w={282}
              h={64}
              title="Prometheus · Grafana · Azure Monitor"
              sub="metrics · dashboards · alerts"
              tone="positive"
            />
            <text x="357" y="167" textAnchor="middle" fill="var(--fg-muted)" fontSize="10" fontFamily="'JetBrains Mono', monospace">
              telemetry
            </text>
          </svg>
        </div>
      </div>
    );
  }

  const tfMobileSteps: MobileStep[] = [
    { title: "Azure DevOps", sub: "YAML pipeline trigger", tone: "neutral" },
    { title: "Terraform Plan", sub: "init + plan -out=tfplan artifact", tone: "accent" },
    { title: "Quality + Gate", sub: "SonarQube · manual approval", tone: "accent" },
    { title: "Apply & Promote", sub: "download tfplan · apply · helm", tone: "positive" },
    { title: "Azure Networking", sub: "VNets · NSGs · AppGW · LB", tone: "accent" },
    { title: "AKS Rollout", sub: "Helm --atomic upgrade", tone: "positive" }
  ];

  return (
    <div className="rounded-lg border border-border bg-surface p-5 sm:p-6">
      <MobileFlow
        steps={tfMobileSteps}
        footerNote="The exact reviewed tfplan artifact promotes behind manual approval."
      />
      <div className="hidden sm:block">
        <svg
          viewBox="0 0 820 236"
          className="h-auto w-full"
          role="img"
          aria-labelledby="diag-tf-title diag-tf-desc"
        >
          <title id="diag-tf-title">
            Unified Terraform and Application Release Pipeline Architecture
          </title>
          <desc id="diag-tf-desc">
            Azure DevOps YAML pipeline running Terraform init and plan,
            publishing the tfplan artifact, running SonarQube and manual
            approval gates, then applying Azure networking modules and deploying
            applications via Helm to AKS.
          </desc>
          <DiagramMarkers prefix="diag-tf" />

          <line x1="158" y1="68" x2="196" y2="68" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#diag-tf-accent)" />
          <line x1="364" y1="68" x2="396" y2="68" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#diag-tf-accent)" />
          <line x1="560" y1="68" x2="598" y2="68" stroke="var(--positive)" strokeWidth="1.5" markerEnd="url(#diag-tf-pos)" />

          <path d="M 695 100 L 695 126 L 220 126 L 220 144" stroke="var(--accent)" strokeWidth="1.5" fill="none" markerEnd="url(#diag-tf-accent)" />
          <path d="M 695 100 L 695 126 L 596 126 L 596 144" stroke="var(--positive)" strokeWidth="1.5" fill="none" markerEnd="url(#diag-tf-pos)" />

          <NodeBox x={16} y={36} w={142} h={64} title="Azure DevOps" sub="YAML trigger" />
          <NodeBox x={200} y={36} w={164} h={64} title="Terraform Plan" sub="init + tfplan artifact" tone="accent" />
          <NodeBox x={400} y={36} w={160} h={64} title="Quality + Gate" sub="SonarQube · approval" tone="accent" />
          <NodeBox x={602} y={36} w={186} h={64} title="Apply & Promote" sub="reviewed tfplan + Helm" tone="positive" />

          <NodeBox
            x={50}
            y={148}
            w={340}
            h={64}
            title="Azure Networking Foundation"
            sub="VNets · NSGs · App Gateway · Load Balancer"
            tone="accent"
          />
          <NodeBox
            x={426}
            y={148}
            w={340}
            h={64}
            title="AKS Workload Rollout"
            sub="Helm --atomic · aligned environment config"
            tone="positive"
          />
        </svg>
      </div>
    </div>
  );
};
