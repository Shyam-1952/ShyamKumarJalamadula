export type SkillCategory = {
  name: string;
  items: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    name: "Cloud & Platform",
    items: [
      "Microsoft Azure (VMs, VNets, NSGs, ASGs, Load Balancer)",
      "Storage, App Service, Azure SQL",
      "Azure AD, VPN Gateway, Azure Firewall"
    ]
  },
  {
    name: "CI/CD & SCM",
    items: [
      "Azure DevOps (Classic & YAML pipelines)",
      "Jenkins (Multistage pipelines, credentials, integrations)",
      "GitHub Actions",
      "Git, GitHub, Azure Repos"
    ]
  },
  {
    name: "Containers & Orchestration",
    items: [
      "Docker (images, registries, multi-stage builds)",
      "Kubernetes (AKS)",
      "Helm",
      "Azure Container Registry (ACR)"
    ]
  },
  {
    name: "Infrastructure as Code & Config",
    items: [
      "Terraform (modules, workspaces, remote state, dynamic blocks)",
      "Ansible (playbooks, roles, inventories)"
    ]
  },
  {
    name: "Monitoring & Security",
    items: [
      "Prometheus & Grafana",
      "Azure Monitor, Log Analytics",
      "SonarQube, Trivy, Defender for Endpoint"
    ]
  },
  {
    name: "Other",
    items: ["Linux", "PowerShell", "SQL", "Documentation & Collaboration"]
  }
];
