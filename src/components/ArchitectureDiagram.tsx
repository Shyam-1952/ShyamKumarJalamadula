import { motion, useReducedMotion } from "framer-motion";
import { MOTION } from "./MotionPrimitives";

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
  tone = "neutral",
  delay = 0,
  reduced
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub: string;
  tone?: "neutral" | "accent" | "positive";
  delay?: number;
  reduced: boolean;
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
    <motion.g
      initial={reduced ? false : { opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.36, delay, ease: MOTION.ease }}
    >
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
    </motion.g>
  );
};

const FlowLine = ({
  d,
  stroke,
  markerEnd,
  delay,
  reduced
}: {
  d: string;
  stroke: string;
  markerEnd: string;
  delay: number;
  reduced: boolean;
}) => (
  <motion.path
    d={d}
    fill="none"
    stroke={stroke}
    strokeWidth="1.5"
    markerEnd={markerEnd}
    initial={reduced ? false : { pathLength: 0, opacity: 0 }}
    animate={{ pathLength: 1, opacity: 1 }}
    transition={{ duration: 0.42, delay, ease: MOTION.ease }}
  />
);

const MobileFlow = ({
  steps,
  footerNote,
  reduced
}: {
  steps: MobileStep[];
  footerNote: string;
  reduced: boolean;
}) => (
  <div className="divide-y divide-border sm:hidden" role="list" aria-label="Architecture flow">
    {steps.map((step, i) => (
      <motion.div
        key={step.title}
        role="listitem"
        initial={reduced ? false : { opacity: 0, x: -6 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, delay: i * 0.05, ease: MOTION.ease }}
        className="flex items-baseline gap-3 py-3"
      >
        <span className="tabular-nums font-mono text-xs text-fg-muted">
          0{i + 1}
        </span>
        <div>
          <p className="text-sm font-semibold text-fg">{step.title}</p>
          <p className="font-mono text-xs text-fg-muted">{step.sub}</p>
        </div>
      </motion.div>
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
  const reduced = Boolean(useReducedMotion());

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
          reduced={reduced}
        />
        <div className="hidden sm:block">
          <svg
            key={id}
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

            <FlowLine d="M 136 68 L 178 68" stroke="var(--accent)" markerEnd="url(#diag-jenkins-accent)" delay={0.14} reduced={reduced} />
            <FlowLine d="M 316 68 L 358 68" stroke="var(--accent)" markerEnd="url(#diag-jenkins-accent)" delay={0.26} reduced={reduced} />
            <FlowLine d="M 496 68 L 538 68" stroke="var(--accent)" markerEnd="url(#diag-jenkins-accent)" delay={0.38} reduced={reduced} />
            <FlowLine d="M 666 68 L 692 68 L 692 174 L 660 174" stroke="var(--positive)" markerEnd="url(#diag-jenkins-pos)" delay={0.5} reduced={reduced} />
            <FlowLine d="M 412 176 L 302 176" stroke="var(--positive)" markerEnd="url(#diag-jenkins-pos)" delay={0.62} reduced={reduced} />

            <NodeBox x={16} y={36} w={120} h={64} title="GitHub" sub="PR / main push" delay={0.02} reduced={reduced} />
            <NodeBox x={182} y={36} w={134} h={64} title="Jenkins CI" sub="build + unit test" tone="accent" delay={0.1} reduced={reduced} />
            <NodeBox x={362} y={36} w={134} h={64} title="Docker + Scans" sub="SonarQube · Trivy" tone="accent" delay={0.2} reduced={reduced} />
            <NodeBox x={542} y={36} w={124} h={64} title="Azure ACR" sub="tagged images" tone="accent" delay={0.3} reduced={reduced} />

            <motion.g
              initial={reduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.42, ease: MOTION.ease }}
            >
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
            </motion.g>

            <NodeBox
              x={16}
              y={144}
              w={282}
              h={64}
              title="Prometheus · Grafana · Azure Monitor"
              sub="metrics · dashboards · alerts"
              tone="positive"
              delay={0.56}
              reduced={reduced}
            />
            <motion.text
              x="357"
              y="167"
              textAnchor="middle"
              fill="var(--fg-muted)"
              fontSize="10"
              fontFamily="'JetBrains Mono', monospace"
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.72, duration: 0.3 }}
            >
              telemetry
            </motion.text>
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
        reduced={reduced}
      />
      <div className="hidden sm:block">
        <svg
          key={id}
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

          <FlowLine d="M 158 68 L 196 68" stroke="var(--accent)" markerEnd="url(#diag-tf-accent)" delay={0.14} reduced={reduced} />
          <FlowLine d="M 364 68 L 396 68" stroke="var(--accent)" markerEnd="url(#diag-tf-accent)" delay={0.26} reduced={reduced} />
          <FlowLine d="M 560 68 L 598 68" stroke="var(--positive)" markerEnd="url(#diag-tf-pos)" delay={0.38} reduced={reduced} />
          <FlowLine d="M 695 100 L 695 126 L 220 126 L 220 144" stroke="var(--accent)" markerEnd="url(#diag-tf-accent)" delay={0.5} reduced={reduced} />
          <FlowLine d="M 695 100 L 695 126 L 596 126 L 596 144" stroke="var(--positive)" markerEnd="url(#diag-tf-pos)" delay={0.54} reduced={reduced} />

          <NodeBox x={16} y={36} w={142} h={64} title="Azure DevOps" sub="YAML trigger" delay={0.02} reduced={reduced} />
          <NodeBox x={200} y={36} w={164} h={64} title="Terraform Plan" sub="init + tfplan artifact" tone="accent" delay={0.1} reduced={reduced} />
          <NodeBox x={400} y={36} w={160} h={64} title="Quality + Gate" sub="SonarQube · approval" tone="accent" delay={0.2} reduced={reduced} />
          <NodeBox x={602} y={36} w={186} h={64} title="Apply & Promote" sub="reviewed tfplan + Helm" tone="positive" delay={0.3} reduced={reduced} />

          <NodeBox
            x={50}
            y={148}
            w={340}
            h={64}
            title="Azure Networking Foundation"
            sub="VNets · NSGs · App Gateway · Load Balancer"
            tone="accent"
            delay={0.5}
            reduced={reduced}
          />
          <NodeBox
            x={426}
            y={148}
            w={340}
            h={64}
            title="AKS Workload Rollout"
            sub="Helm --atomic · aligned environment config"
            tone="positive"
            delay={0.58}
            reduced={reduced}
          />
        </svg>
      </div>
    </div>
  );
};
