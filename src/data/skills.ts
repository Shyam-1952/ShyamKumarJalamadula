export type SkillDomain =
  | "cloud"
  | "delivery"
  | "containers"
  | "iac"
  | "security"
  | "systems";

export type SkillGroupKey =
  | "all"
  | "cloud-iac"
  | "cicd-containers"
  | "observability";

export type SkillCategory = {
  id: SkillDomain;
  name: string;
  group: Exclude<SkillGroupKey, "all">;
  description: string;
  items: string[];
};

export const skillFilters: { key: SkillGroupKey; label: string }[] = [
  { key: "all", label: "All Capabilities" },
  { key: "cloud-iac", label: "Cloud & IaC" },
  { key: "cicd-containers", label: "CI/CD & Containers" },
  { key: "observability", label: "Monitoring & Security" }
];

export const skillCategories: SkillCategory[] = [
  {
    id: "cloud",
    name: "Cloud & Networking",
    group: "cloud-iac",
    description:
      "Core Microsoft Azure compute, identity, data services, and perimeter networking.",
    items: [
      "Azure VMs",
      "VNets & Subnets",
      "NSGs & ASGs",
      "Load Balancer",
      "Application Gateway",
      "Azure SQL",
      "App Service",
      "Storage Accounts",
      "Azure AD",
      "VPN Gateway",
      "Azure Firewall"
    ]
  },
  {
    id: "iac",
    name: "Infrastructure as Code",
    group: "cloud-iac",
    description:
      "Modular, version-controlled provisioning and configuration automation.",
    items: [
      "Terraform Modules",
      "Workspaces",
      "Remote State",
      "Dynamic Blocks",
      "Ansible Playbooks",
      "Roles & Inventories"
    ]
  },
  {
    id: "delivery",
    name: "CI/CD & Source Control",
    group: "cicd-containers",
    description:
      "Automated build, test, approval, and multi-environment release pipelines.",
    items: [
      "Azure DevOps YAML",
      "Classic Pipelines",
      "Jenkins Multistage",
      "GitHub Actions",
      "Git & Branching",
      "GitHub",
      "Azure Repos"
    ]
  },
  {
    id: "containers",
    name: "Containers & Orchestration",
    group: "cicd-containers",
    description:
      "Reproducible container builds and Kubernetes cluster operations on AKS.",
    items: [
      "Docker",
      "Multi-stage Builds",
      "Kubernetes (AKS)",
      "Helm Charts",
      "Azure Container Registry",
      "Namespaces & Ingress"
    ]
  },
  {
    id: "security",
    name: "Observability & Security",
    group: "observability",
    description:
      "Metrics, alerting, static analysis, and container vulnerability scanning.",
    items: [
      "Prometheus",
      "Grafana Dashboards",
      "Azure Monitor",
      "Log Analytics",
      "SonarQube",
      "Trivy",
      "Defender for Endpoint"
    ]
  },
  {
    id: "systems",
    name: "Systems & Scripting",
    group: "observability",
    description:
      "Day-to-day automation, server administration, and data querying.",
    items: ["Linux", "PowerShell", "SQL", "YAML", "HCL", "Bash"]
  }
];
