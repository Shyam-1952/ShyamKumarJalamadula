export type ProjectSnippet = {
  filename: string;
  language: "groovy" | "hcl" | "yaml";
  code: string;
};

export type Project = {
  id: string;
  name: string;
  subtitle: string;
  role: string;
  featured?: boolean;
  description: string;
  tech: string[];
  highlights: string[];
  flow: string[];
  repoUrl?: string;
  snippetLabel: string;
  snippet: ProjectSnippet;
};

export const projects: Project[] = [
  {
    id: "falconsystem",
    name: "Falconsystem",
    subtitle: "Jenkins CI/CD to AKS",
    role: "DevOps Engineer",
    featured: true,
    description:
      "End-to-end Jenkins multistage pipelines for Angular (frontend) and Python (backend) services—building Docker images, publishing securely to Azure Container Registry, and promoting workloads across isolated AKS namespaces.",
    tech: ["Jenkins", "Docker", "ACR", "AKS", "GitHub", "Kubernetes"],
    highlights: [
      "Implemented multistage Jenkins pipelines with checkout, build, test, image push, and AKS deploy stages.",
      "Centralized Jenkins credentials for secure, secret-free image pushes to Azure Container Registry.",
      "Isolated dev, stage, and prod workloads with dedicated AKS namespaces and consistent labeling."
    ],
    flow: ["GitHub", "Jenkins", "Docker Build", "ACR Push", "AKS Deploy"],
    snippetLabel: "Illustrative Jenkinsfile pattern",
    snippet: {
      filename: "Jenkinsfile",
      language: "groovy",
      code: `pipeline {
  agent any
  environment {
    ACR_NAME = 'falconregistry.azurecr.io'
    IMAGE    = "\${ACR_NAME}/falcon-api:\${BUILD_NUMBER}"
  }
  stages {
    stage('Build & Test') {
      steps { sh 'pytest --maxfail=1 --disable-warnings' }
    }
    stage('Docker Build & Push') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'acr-creds',
          usernameVariable: 'ACR_USER', passwordVariable: 'ACR_PASS')]) {
          sh 'docker build -t $IMAGE .'
          sh 'echo $ACR_PASS | docker login $ACR_NAME -u $ACR_USER --password-stdin'
          sh 'docker push $IMAGE'
        }
      }
    }
    stage('Deploy to AKS') {
      steps {
        sh 'kubectl set image deployment/api api=$IMAGE -n \${TARGET_ENV}'
        sh 'kubectl rollout status deployment/api -n \${TARGET_ENV}'
      }
    }
  }
}`
    }
  },
  {
    id: "brightpath",
    name: "BrightPath Solutions",
    subtitle: "Azure DevOps & Terraform",
    role: "DevOps Engineer",
    description:
      "Azure DevOps YAML pipelines paired with modular Terraform to provision Azure networking and deploy containerized workloads to AKS with SonarQube quality gates and production approvals.",
    tech: ["Azure DevOps", "Terraform", "AKS", "Helm", "Azure Networking"],
    highlights: [
      "Created reusable Terraform modules and workspaces for VNets, NSGs, Application Gateway, and Load Balancers.",
      "Integrated SonarQube static analysis and manual approvals directly into release pipelines.",
      "Aligned infrastructure provisioning with application rollouts to eliminate environment mismatch."
    ],
    flow: ["Azure Repos", "TF Plan", "Approval", "TF Apply", "Helm / AKS"],
    snippetLabel: "Illustrative Terraform module pattern",
    snippet: {
      filename: "main.tf",
      language: "hcl",
      code: `module "network" {
  source   = "./modules/vnet"
  for_each = local.env_subnets

  name                = "vnet-\${terraform.workspace}"
  address_space       = each.value.cidr
  location            = var.location
  resource_group_name = azurerm_resource_group.core.name
  nsg_rules           = each.value.nsg_rules
  tags                = local.common_tags
}`
    }
  },
  {
    id: "portfolio",
    name: "Portfolio Engineering",
    subtitle: "React, TypeScript & GitHub Pages",
    role: "Creator & Maintainer",
    description:
      "Accessible, responsive developer portfolio built with React, TypeScript, Tailwind CSS, and Framer Motion—automatically typechecked, built, and deployed to GitHub Pages via GitHub Actions.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Vite", "GitHub Actions"],
    highlights: [
      "Automated CI/CD workflow runs npm ci, strict TypeScript checking, Vite build, and GitHub Pages deployment on every push to main.",
      "Interactive DevOps case studies featuring custom SVG architecture diagrams and copyable config snippets.",
      "Mobile-first responsive layout respecting reduced motion preferences and WCAG AA contrast."
    ],
    flow: ["Git Push", "CI Install", "tsc + build", "Pages Upload", "Live"],
    repoUrl: "https://github.com/Shyam-1952",
    snippetLabel: "Actual repository workflow (.github/workflows/static.yml)",
    snippet: {
      filename: "static.yml",
      language: "yaml",
      code: `on:
  push:
    branches: ["main"]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '18' }
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with: { path: './dist' }
      - uses: actions/deploy-pages@v4`
    }
  }
];
