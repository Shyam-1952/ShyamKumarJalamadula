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
        : "var(--border-strong)";
  const fill =
    tone === "accent"
      ? "var(--accent-soft)"
      : tone === "ok"
        ? "var(--ok-soft)"
        : "var(--surface)";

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
      />
      <text
        x={x + w / 2}
        y={y + h / 2 - 4}
        textAnchor="middle"
        fill="var(--ink)"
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
        fill="var(--ink-muted)"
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
      const style =
        step.tone === "accent"
          ? { borderColor: "var(--accent-border)", backgroundColor: "var(--accent-soft)" }
          : step.tone === "ok"
            ? { borderColor: "var(--ok-border)", backgroundColor: "var(--ok-soft)" }
            : { borderColor: "var(--border)", backgroundColor: "var(--surface)" };

      return (
        <div key={step.title} role="listitem">
          <div className="rounded-xl border px-4 py-3" style={style}>
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold text-ink">{step.title}</p>
              <span className="tabular-nums font-mono text-xs text-ink-muted">
                0{i + 1}
              </span>
            </div>
            <p className="mt-0.5 font-mono text-xs text-ink-secondary">{step.sub}</p>
          </div>
          {i < steps.length - 1 && (
            <div className="flex justify-center py-1" aria-hidden="true">
              <span className="h-4 w-px bg-hairline-strong" />
            </div>
          )}
        </div>
      );
    })}
    <p className="pt-2 font-mono text-xs text-ok">{footerNote}</p>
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
      <div className="panel-subtle rounded-xl p-4 sm:p-6">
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

            <line x1="136" y1="68" x2="178" y2="68" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#diag-jenkins-accent)" />
            <line x1="316" y1="68" x2="358" y2="68" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#diag-jenkins-accent)" />
            <line x1="496" y1="68" x2="538" y2="68" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#diag-jenkins-accent)" />
            <path d="M 666 68 L 692 68 L 692 174 L 660 174" fill="none" stroke="var(--ok)" strokeWidth="1.5" markerEnd="url(#diag-jenkins-ok)" />
            <line x1="412" y1="176" x2="302" y2="176" stroke="var(--ok)" strokeWidth="1.5" markerEnd="url(#diag-jenkins-ok)" />

            <NodeBox x={16} y={36} w={120} h={64} title="GitHub" sub="PR / main push" />
            <NodeBox x={182} y={36} w={134} h={64} title="Jenkins CI" sub="build + unit test" tone="accent" />
            <NodeBox x={362} y={36} w={134} h={64} title="Docker + Scans" sub="SonarQube · Trivy" tone="accent" />
            <NodeBox x={542} y={36} w={124} h={64} title="Azure ACR" sub="tagged images" tone="accent" />

            <rect
              x="412"
              y="136"
              width="244"
              height="80"
              rx="12"
              fill="var(--surface)"
              stroke="var(--ok)"
              strokeOpacity="0.65"
              strokeDasharray="5 4"
            />
            <text
              x="426"
              y="155"
              fill="var(--ok)"
              fontSize="10"
              fontWeight="600"
              fontFamily="'JetBrains Mono', ui-monospace, monospace"
            >
              AKS CLUSTER · HELM NAMESPACES
            </text>
            <rect x="424" y="166" width="68" height="36" rx="7" fill="var(--surface-subtle)" stroke="var(--border)" />
            <text x="458" y="188" textAnchor="middle" fill="var(--ink)" fontSize="11" fontFamily="'JetBrains Mono', ui-monospace, monospace">
              dev
            </text>
            <rect x="500" y="166" width="68" height="36" rx="7" fill="var(--surface-subtle)" stroke="var(--border)" />
            <text x="534" y="188" textAnchor="middle" fill="var(--ink)" fontSize="11" fontFamily="'JetBrains Mono', ui-monospace, monospace">
              stage
            </text>
            <rect x="576" y="166" width="68" height="36" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeOpacity="0.7" />
            <text x="610" y="188" textAnchor="middle" fill="var(--ok)" fontSize="11" fontWeight="600" fontFamily="'JetBrains Mono', ui-monospace, monospace">
              prod
            </text>

            <NodeBox
              x={16}
              y={144}
              w={282}
              h={64}
              title="Prometheus · Grafana · Azure Monitor"
              sub="metrics · dashboards · alerts"
              tone="ok"
            />

            <text
              x="356"
              y="167"
              textAnchor="middle"
              fill="var(--ink-muted)"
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
    { title: "Azure DevOps", sub: "YAML pipeline trigger", tone: "neutral" },
    { title: "Terraform Plan", sub: "init + plan -out=tfplan artifact", tone: "accent" },
    { title: "Quality + Gate", sub: "SonarQube · manual approval", tone: "accent" },
    { title: "Apply & Promote", sub: "download tfplan · apply · helm", tone: "ok" },
    { title: "Azure Networking", sub: "VNets · NSGs · AppGW · LB", tone: "accent" },
    { title: "AKS Rollout", sub: "Helm --atomic upgrade", tone: "ok" }
  ];

  return (
    <div className="panel-subtle rounded-xl p-4 sm:p-6">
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

          <line x1="158" y1="68" x2="196" y2="68" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#diag-tf-accent)" />
          <line x1="364" y1="68" x2="396" y2="68" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#diag-tf-accent)" />
          <line x1="560" y1="68" x2="598" y2="68" stroke="var(--ok)" strokeWidth="1.5" markerEnd="url(#diag-tf-ok)" />

          <path d="M 695 100 L 695 126 L 220 126 L 220 144" stroke="var(--accent)" strokeWidth="1.5" fill="none" markerEnd="url(#diag-tf-accent)" />
          <path d="M 695 100 L 695 126 L 596 126 L 596 144" stroke="var(--ok)" strokeWidth="1.5" fill="none" markerEnd="url(#diag-tf-ok)" />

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
