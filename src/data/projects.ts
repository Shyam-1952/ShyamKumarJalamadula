export type ProjectSnippet = {
  filename: string;
  language: "groovy" | "hcl" | "yaml";
  label: string;
  code: string;
};

export type Project = {
  id: string;
  eyebrow: string;
  name: string;
  subtitle: string;
  context: string;
  previewKind: "platform" | "web";
  problem: string;
  contribution: string;
  tech: string[];
  highlights: string[];
  flow: string[];
  repoUrl?: string;
  liveUrl?: string;
  snippets: ProjectSnippet[];
};

export const projects: Project[] = [
  {
    id: "image-infosystems",
    eyebrow: "Production Role Work · Image InfoSystems",
    name: "Azure AKS & Terraform Delivery Platform",
    subtitle: "CI/CD Pipelines, Modular IaC & Container Security",
    context: "Private enterprise codebase (sanitized reference patterns shown)",
    previewKind: "platform",
    problem:
      "Manual deployment scripts and disconnected infrastructure updates created environment drift and avoidable release failures across dev, stage, and prod.",
    contribution:
      "Built multistage Jenkins and Azure DevOps YAML pipelines, authored reusable Terraform networking/AKS modules, integrated SonarQube and Trivy gates, and standardized Helm deployments across isolated AKS namespaces.",
    tech: [
      "Azure DevOps",
      "Jenkins",
      "Terraform",
      "Docker",
      "ACR",
      "AKS",
      "Helm",
      "SonarQube",
      "Trivy",
      "Azure Networking"
    ],
    highlights: [
      "Multistage Jenkins & Azure DevOps YAML workflows covering build, test, SonarQube quality gate, Trivy scan, ACR push, and Helm rollout.",
      "Reusable Terraform modules with remote azurerm state and workspace separation for VNets, NSGs, Application Gateway, Load Balancers, and AKS.",
      "Centralized registry credentials in CI to eliminate hardcoded secrets from application repositories.",
      "Isolated dev, stage, and prod AKS namespaces with consistent labeling, readiness probes, and Prometheus/Grafana monitoring."
    ],
    flow: ["Source", "SonarQube & Trivy", "TF Plan/Apply", "ACR Push", "Helm / AKS"],
    snippets: [
      {
        filename: "Jenkinsfile",
        language: "groovy",
        label: "Representative Jenkins pipeline (SonarQube + Trivy + ACR + Helm)",
        code: `pipeline {
  agent any
  environment {
    ACR_NAME   = 'imageinfosystems.azurecr.io'
    IMAGE      = "\${ACR_NAME}/app-api:\${BUILD_NUMBER}"
    TARGET_ENV = "\${params.ENVIRONMENT ?: 'dev'}"
  }
  stages {
    stage('Build & Test') {
      steps {
        sh 'pytest --maxfail=1 --disable-warnings'
      }
    }
    stage('SonarQube Quality Gate') {
      steps {
        withSonarQubeEnv('sonarqube-server') {
          sh 'sonar-scanner'
        }
        timeout(time: 5, unit: 'MINUTES') {
          waitForQualityGate abortPipeline: true
        }
      }
    }
    stage('Docker Build & Trivy Scan') {
      steps {
        sh 'docker build -t "$IMAGE" .'
        sh 'trivy image --exit-code 1 --severity HIGH,CRITICAL "$IMAGE"'
      }
    }
    stage('Push to ACR') {
      steps {
        withCredentials([usernamePassword(
          credentialsId: 'acr-creds',
          usernameVariable: 'ACR_USER',
          passwordVariable: 'ACR_PASS'
        )]) {
          sh 'echo "$ACR_PASS" | docker login "$ACR_NAME" -u "$ACR_USER" --password-stdin'
          sh 'docker push "$IMAGE"'
        }
      }
    }
    stage('Deploy with Helm') {
      steps {
        sh """
          helm upgrade --install app-api ./charts/app-api \\
            --namespace "\${TARGET_ENV}" \\
            --create-namespace \\
            --set image.repository="\${ACR_NAME}/app-api" \\
            --set image.tag="\${BUILD_NUMBER}" \\
            --atomic --timeout 5m
        """
      }
    }
  }
}`
      },
      {
        filename: "main.tf",
        language: "hcl",
        label: "Representative Terraform Azure networking & AKS pattern",
        code: `terraform {
  required_version = ">= 1.7.0"
  backend "azurerm" {
    resource_group_name  = "rg-tfstate"
    storage_account_name = "sttfstateprod"
    container_name       = "tfstate"
    key                  = "platform.tfstate"
  }
  required_providers {
    azurerm = {
      source  = "hashicorp/azurerm"
      version = "~> 4.0"
    }
  }
}

provider "azurerm" {
  features {}
}

module "network" {
  source              = "./modules/network"
  environment         = terraform.workspace
  resource_group_name = var.resource_group_name
  location            = var.location
  vnet_cidr           = var.vnet_cidr
  aks_subnet_cidr     = var.aks_subnet_cidr
}

module "aks" {
  source              = "./modules/aks"
  environment         = terraform.workspace
  resource_group_name = var.resource_group_name
  location            = var.location
  vnet_subnet_id      = module.network.aks_subnet_id
  node_count          = var.node_count
  vm_size             = var.vm_size
  acr_id              = var.acr_id
}`
      }
    ]
  },
  {
    id: "personal-portfolio",
    eyebrow: "Open Source · Frontend & CI/CD",
    name: "Developer Portfolio & Automated Deployment",
    subtitle: "React, TypeScript, Semantic Design Tokens & GitHub Actions",
    context: "Public source code deployed to GitHub Pages",
    previewKind: "web",
    problem:
      "Needed a fast, accessible, easy-to-maintain portfolio site with real dark/light design parity, keyboard navigation, and zero manual deployment steps.",
    contribution:
      "Designed and built the responsive React + TypeScript application using semantic CSS custom properties, WAI-ARIA tabs, interactive architecture diagrams, clean print resume styling, and automated GitHub Pages deployment.",
    tech: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Vite",
      "Framer Motion",
      "GitHub Actions"
    ],
    highlights: [
      "Strict TypeScript checking (tsc --noEmit) runs before every Vite production bundle inside GitHub Actions.",
      "Semantic CSS custom properties power both obsidian dark mode and editorial paper light mode without brittle selector overrides.",
      "Accessible WAI-ARIA tab patterns, keyboard command palette, reduced-motion respect, and dedicated print resume stylesheet."
    ],
    flow: ["Git Push", "npm ci", "tsc + vite build", "Upload Artifact", "GitHub Pages"],
    repoUrl: "https://github.com/Shyam-1952/ShyamKumarJalamadula",
    liveUrl: "https://shyam-1952.github.io/ShyamKumarJalamadula/",
    snippets: [
      {
        filename: "static.yml",
        language: "yaml",
        label: "Actual repository workflow (.github/workflows/static.yml)",
        code: `# Simple workflow for deploying static content to GitHub Pages
name: Deploy static content to Pages

on:
  push:
    branches: ["main"]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  deploy:
    environment:
      name: github-pages
      url: \${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '18'
      - name: Install dependencies
        run: npm ci
      - name: Build
        run: npm run build
      - name: Configure Pages
        uses: actions/configure-pages@v5
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: './dist'
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4`
      }
    ]
  }
];
