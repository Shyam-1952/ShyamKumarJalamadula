export type ExperienceItem = {
  role: string;
  focus: string;
  company: string;
  location: string;
  period: string;
  type: string;
  summary: string;
  highlights: string[];
};

export const experiences: ExperienceItem[] = [
  {
    role: "Executive - Software Support",
    focus: "DevOps & Azure Engineering",
    company: "Image InfoSystems Private Limited",
    location: "Angamaly, Kochi, Kerala",
    period: "March 2026 – Present",
    type: "Full-time",
    summary:
      "Supporting production software and owning CI/CD automation, Terraform-based Azure provisioning, AKS deployments, security scanning, and observability across microservice workloads.",
    highlights: [
      "Designed and maintained multistage CI/CD pipelines in Azure DevOps and Jenkins to automate build, test, and deployment for microservice workloads.",
      "Provisioned Azure environments with Terraform including VNets, NSGs, Load Balancers, Application Gateway, Azure SQL, App Services, Storage, and AKS.",
      "Containerized applications with Docker and deployed to AKS using isolated namespaces, Helm releases, and ingress rules across dev, stage, and prod.",
      "Integrated SonarQube and Trivy into delivery pipelines to enforce code quality gates and container vulnerability checks before promotion.",
      "Configured Prometheus and Grafana dashboards with alerting alongside Azure Monitor for end-to-end telemetry and incident triage."
    ]
  }
];

export const focusAreas = [
  {
    title: "Consistent cloud environments",
    description:
      "Modular Terraform stacks with remote state and workspaces keep dev, stage, and production aligned without manual portal edits."
  },
  {
    title: "Security built into delivery",
    description:
      "Automated SonarQube quality gates, Trivy image scans, and centralized pipeline credentials stop avoidable defects before production."
  },
  {
    title: "Observable operations",
    description:
      "Prometheus, Grafana, and Azure Monitor dashboards paired with focused alerts cut noise and accelerate root-cause investigation."
  }
];
