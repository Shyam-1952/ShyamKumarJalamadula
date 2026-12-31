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
    subtitle: "Jenkins CI/CD to AKS",
    role: "Executive - Software Support",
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
  }
];
