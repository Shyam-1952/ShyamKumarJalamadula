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
    id: "image-infosystems",
    name: "Image InfoSystems",
    subtitle: "CI/CD, Terraform IaC & AKS Platform",
    role: "Executive - Software Support",
    featured: true,
    description:
      "End-to-end Jenkins multistage and Azure DevOps YAML pipelines paired with modular Terraform—provisioning Azure networking, building Docker images for Angular and Python services, pushing securely to ACR, and deploying across isolated AKS namespaces with Helm and SonarQube gates.",
    tech: [
      "Jenkins",
      "Azure DevOps",
      "Terraform",
      "Docker",
      "ACR",
      "AKS",
      "Helm",
      "Kubernetes",
      "Azure Networking",
      "SonarQube",
      "GitHub"
    ],
    highlights: [
      "Implemented multistage Jenkins and Azure DevOps YAML pipelines with checkout, build, test, image push, and AKS deploy stages.",
      "Created reusable Terraform modules and workspaces for VNets, NSGs, Application Gateway, and Load Balancers.",
      "Centralized pipeline credentials for secret-free image pushes to Azure Container Registry and integrated SonarQube quality gates with manual approvals.",
      "Isolated dev, stage, and prod workloads in AKS using dedicated namespaces, Helm releases, and consistent labeling."
    ],
    flow: ["Git / Repos", "CI & SonarQube", "TF Plan/Apply", "ACR Push", "Helm / AKS"],
    snippetLabel: "Illustrative Jenkinsfile & AKS pipeline pattern",
    snippet: {
      filename: "Jenkinsfile",
      language: "groovy",
      code: `pipeline {
  agent any
  environment {
    ACR_NAME = 'imageinfosystems.azurecr.io'
    IMAGE    = "\${ACR_NAME}/app-api:\${BUILD_NUMBER}"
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
    id: "personal-portfolio",
    name: "Personal Portfolio",
    subtitle: "React, TypeScript & GitHub Pages CI/CD",
    role: "Creator & Maintainer",
    featured: true,
    description:
      "Responsive developer portfolio built with React, TypeScript, Tailwind CSS, Vite, and Framer Motion—automatically typechecked, built, and deployed to GitHub Pages via GitHub Actions on every push to main.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Vite", "Framer Motion", "GitHub Actions"],
    highlights: [
      "Automated CI/CD workflow runs npm ci, strict TypeScript checking, Vite build, and GitHub Pages deployment on every push to main.",
      "Interactive DevOps case studies with custom SVG architecture diagrams, vertical mobile views, and copyable config snippets.",
      "Accessible responsive layout with WAI-ARIA tab semantics, reduced-motion support, and WCAG AA contrast."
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
