export type ExperienceItem = {
  role: string;
  focus: string;
  company: string;
  location: string;
  period: string;
  type: string;
  summary: string;
  highlights: string[];
  stack: string[];
  impacts: { metric: string; label: string }[];
};

export const experiences: ExperienceItem[] = [
  {
    role: "Executive - Software Support",
    focus: "DevOps & Azure Engineering",
    company: "Image InfoSystems Private Limited",
    location: "XXIII/88, Menancherry, Angamaly Kochi – 683572, Kerala",
    period: "March 2026 - Present",
    type: "Full-time",
    summary:
      "Owning CI/CD automation, Terraform-based Azure provisioning, AKS deployments, security gates, and observability across microservice workloads.",
    impacts: [
      { metric: "~40%", label: "Release efficiency gain" },
      { metric: "20+ hrs", label: "Manual work saved with IaC" }
    ],
    highlights: [
      "Designed and maintained CI/CD pipelines in Azure DevOps and Jenkins to automate build, test, and deployment for microservices.",
      "Provisioned Azure environments with Terraform including VNets, NSGs, Load Balancers, Azure SQL, App Services, Storage, and AKS.",
      "Containerized applications with Docker and deployed to AKS using best practices for namespaces, ingress, and scaling.",
      "Integrated SonarQube and Trivy into pipelines to enforce code quality and container vulnerability checks before promotion.",
      "Configured Prometheus and Grafana dashboards with alerting alongside Azure Monitor for end-to-end observability.",
      "Improved release efficiency by ~40% and saved 20+ manual hours with reusable Terraform modules and pipeline automation."
    ],
    stack: [
      "Azure",
      "Terraform",
      "AKS",
      "Azure DevOps",
      "Jenkins",
      "Docker",
      "SonarQube",
      "Trivy",
      "Prometheus",
      "Grafana"
    ]
  }
];

export const focusAreas = [
  {
    title: "Zero-drift cloud environments",
    description:
      "Modular Terraform stacks with remote state and workspaces keep dev, stage, and production aligned."
  },
  {
    title: "Secure-by-default delivery",
    description:
      "Automated SonarQube quality gates, Trivy image scans, and centralized pipeline credentials reduce release risk."
  },
  {
    title: "Actionable observability",
    description:
      "Prometheus, Grafana, and Azure Monitor dashboards paired with targeted alerts speed up incident triage."
  }
];
