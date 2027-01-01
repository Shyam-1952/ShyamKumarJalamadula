type DiagramProps = {
  id: "aks-jenkins" | "infra-app-alignment";
};

type MobileStep = {
  title: string;
  sub: string;
  tone: "neutral" | "accent" | "ok";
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
  tone?: "neutral" | "accent" | "ok";
}) => {
  const stroke =
    tone === "accent"
      ? "var(--accent)"
      : tone === "ok"
        ? "var(--ok)"
        : "var(--rule-strong)";
  const fill =
    tone === "accent"
      ? "var(--accent-soft)"
      : tone === "ok"
        ? "var(--ok-soft)"
        : "var(--surface)";

  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={fill} stroke={stroke} strokeWidth="1.2" />
      <text
        x={x + w / 2}
        y={y + h / 2 - 4}
        textAnchor="middle"
        fill="var(--ink)"
        fontSize="13.5"
        fontFamily="'Instrument Serif', Georgia, serif"
      >
        {title}
      </text>
      <text
        x={x + w / 2}
        y={y + h / 2 + 13}
        textAnchor="middle"
        fill="var(--ink-muted)"
        fontSize="9.5"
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
  <div className="divide-y divide-rule rule-t rule-b sm:hidden" role="list" aria-label="Architecture flow">
    {steps.map((step, i) => (
      <div key={step.title} role="listitem" className="flex items-baseline gap-4 py-4">
        <span
          className="tabular-nums font-mono text-xs"
          style={{
            color:
              step.tone === "accent"
                ? "var(--accent)"
                : step.tone === "ok"
                  ? "var(--ok)"
                  : "var(--ink-muted)"
          }}
        >
          0{i + 1}
        </span>
        <div>
          <p className="font-serif text-xl leading-tight text-ink">{step.title}</p>
          <p className="mt-0.5 font-mono text-xs text-ink-muted">{step.sub}</p>
        </div>
      </div>
    ))}
    <p className="py-4 font-mono text-xs text-ok">{footerNote}</p>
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
      id={`${prefix}-ok`}
      viewBox="0 0 10 10"
      refX="8"
      refY="5"
      markerWidth="6"
      markerHeight="6"
      orient="auto-start-reverse"
    >
      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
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
      { title: "AKS Cluster", sub: "Helm · dev / stage / prod", tone: "ok" },
      { title: "Observability", sub: "Prometheus · Grafana · Azure Monitor", tone: "ok" }
    ];

    return (
      <div className="drafting-plate p-5 sm:p-8 lg:p-10">
        <MobileFlow
          steps={mobileSteps}
          footerNote="↺ Telemetry & alerts stream continuously back from AKS."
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

            <line x1="136" y1="68" x2="178" y2="68" stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#diag-jenkins-accent)" />
            <line x1="316" y1="68" x2="358" y2="68" stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#diag-jenkins-accent)" />
            <line x1="496" y1="68" x2="538" y2="68" stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#diag-jenkins-accent)" />
            <path d="M 666 68 L 694 68 L 694 176 L 660 176" fill="none" stroke="var(--ok)" strokeWidth="1.4" markerEnd="url(#diag-jenkins-ok)" />
            <line x1="412" y1="176" x2="304" y2="176" stroke="var(--ok)" strokeWidth="1.4" markerEnd="url(#diag-jenkins-ok)" />

            <NodeBox x={16} y={36} w={120} h={64} title="GitHub" sub="PR / main push" />
            <NodeBox x={182} y={36} w={134} h={64} title="Jenkins CI" sub="build + unit test" tone="accent" />
            <NodeBox x={362} y={36} w={134} h={64} title="Docker + Scans" sub="SonarQube · Trivy" tone="accent" />
            <NodeBox x={542} y={36} w={124} h={64} title="Azure ACR" sub="tagged images" tone="accent" />

            <rect
              x="412"
              y="136"
              width="244"
              height="80"
              fill="var(--surface)"
              stroke="var(--ok)"
              strokeDasharray="4 3"
            />
            <text
              x="426"
              y="155"
              fill="var(--ok)"
              fontSize="9.5"
              fontFamily="'JetBrains Mono', ui-monospace, monospace"
              letterSpacing="1.2"
            >
              AKS · HELM NAMESPACES
            </text>
            <rect x="424" y="166" width="68" height="36" fill="var(--bg)" stroke="var(--rule)" />
            <text x="458" y="188" textAnchor="middle" fill="var(--ink-secondary)" fontSize="10.5" fontFamily="'JetBrains Mono', monospace">
              dev
            </text>
            <rect x="500" y="166" width="68" height="36" fill="var(--bg)" stroke="var(--rule)" />
            <text x="534" y="188" textAnchor="middle" fill="var(--ink-secondary)" fontSize="10.5" fontFamily="'JetBrains Mono', monospace">
              stage
            </text>
            <rect x="576" y="166" width="68" height="36" fill="var(--ok-soft)" stroke="var(--ok)" />
            <text x="610" y="188" textAnchor="middle" fill="var(--ok)" fontSize="10.5" fontWeight="600" fontFamily="'JetBrains Mono', monospace">
              prod
            </text>

            <NodeBox
              x={16}
              y={144}
              w={284}
              h={64}
              title="Prometheus · Grafana · Azure Monitor"
              sub="metrics · dashboards · alerts"
              tone="ok"
            />
            <text x="357" y="167" textAnchor="middle" fill="var(--ink-muted)" fontSize="9.5" fontFamily="'JetBrains Mono', monospace">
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
    { title: "Apply & Promote", sub: "download tfplan · apply · helm", tone: "ok" },
    { title: "Azure Networking", sub: "VNets · NSGs · AppGW · LB", tone: "accent" },
    { title: "AKS Rollout", sub: "Helm --atomic upgrade", tone: "ok" }
  ];

  return (
    <div className="drafting-plate p-5 sm:p-8 lg:p-10">
      <MobileFlow
        steps={tfMobileSteps}
        footerNote="✓ The exact reviewed tfplan artifact promotes behind manual approval."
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

          <line x1="158" y1="68" x2="196" y2="68" stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#diag-tf-accent)" />
          <line x1="364" y1="68" x2="396" y2="68" stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#diag-tf-accent)" />
          <line x1="560" y1="68" x2="598" y2="68" stroke="var(--ok)" strokeWidth="1.4" markerEnd="url(#diag-tf-ok)" />

          <path d="M 695 100 L 695 126 L 220 126 L 220 144" stroke="var(--accent)" strokeWidth="1.4" fill="none" markerEnd="url(#diag-tf-accent)" />
          <path d="M 695 100 L 695 126 L 596 126 L 596 144" stroke="var(--ok)" strokeWidth="1.4" fill="none" markerEnd="url(#diag-tf-ok)" />

          <NodeBox x={16} y={36} w={142} h={64} title="Azure DevOps" sub="YAML trigger" />
          <NodeBox x={200} y={36} w={164} h={64} title="Terraform Plan" sub="init + tfplan artifact" tone="accent" />
          <NodeBox x={400} y={36} w={160} h={64} title="Quality + Gate" sub="SonarQube · approval" tone="accent" />
          <NodeBox x={602} y={36} w={186} h={64} title="Apply & Promote" sub="reviewed tfplan + Helm" tone="ok" />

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
            tone="ok"
          />
        </svg>
      </div>
    </div>
  );
};
