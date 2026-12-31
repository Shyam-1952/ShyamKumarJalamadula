export type CaseStudy = {
  id: "aks-jenkins" | "infra-app-alignment";
  number: string;
  tag: string;
  title: string;
  summary: string;
  problem: string;
  approach: string[];
  result: string;
  outcomes: { label: string; value: string }[];
  snippet: {
    filename: string;
    language: "yaml" | "hcl" | "groovy";
    label: string;
    code: string;
  };
};

export const caseStudies: CaseStudy[] = [
  {
    id: "aks-jenkins",
    number: "01",
    tag: "CI/CD · AKS",
    title: "Standardizing AKS deployments with Jenkins",
    summary:
      "Replacing inconsistent manual deploy scripts with a repeatable, credential-safe multistage Jenkins pipeline across dev, stage, and prod.",
    problem:
      "Different teams were deploying to AKS manually with inconsistent scripts, leading to environment drift, configuration surprises, and avoidable deployment failures.",
    approach: [
      "Built multistage Jenkins pipelines with explicit stages: checkout, build, test, image build, push to ACR, and deploy to AKS.",
      "Centralized environment variables and registry credentials inside Jenkins, removing hardcoded secrets from repositories.",
      "Separated dev, stage, and prod workloads using dedicated AKS namespaces and standardized resource labels."
    ],
    result:
      "Predictable, auditable AKS deployments across every environment, faster rollback capability, and cleaner debugging during incidents.",
    outcomes: [
      { label: "Environments", value: "dev / stage / prod" },
      { label: "Secrets in Git", value: "Eliminated" },
      { label: "Deploy Flow", value: "Fully standardized" }
    ],
    snippet: {
      filename: "deployment-namespace.yaml",
      language: "yaml",
      label: "Illustrative AKS deployment strategy",
      code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: service-api
  namespace: prod
  labels:
    app: service-api
    env: prod
spec:
  replicas: 3
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxUnavailable: 0
      maxSurge: 1
  selector:
    matchLabels:
      app: service-api
  template:
    metadata:
      labels:
        app: service-api
        env: prod
    spec:
      containers:
        - name: api
          image: registry.azurecr.io/service-api:v1.4.2
          readinessProbe:
            httpGet: { path: /healthz, port: 8080 }
            initialDelaySeconds: 5`
    }
  },
  {
    id: "infra-app-alignment",
    number: "02",
    tag: "Terraform · Azure DevOps",
    title: "Aligning Infrastructure and Application releases",
    summary:
      "Bringing modular Terraform provisioning and application rollouts into one governed Azure DevOps release workflow.",
    problem:
      "Infrastructure changes were handled separately from application releases, causing recurring mismatches between deployed services and underlying Azure resources.",
    approach: [
      "Authored reusable Terraform modules and workspaces for Azure networking (VNets, NSGs, Application Gateway, and Load Balancers).",
      "Embedded Terraform plan and apply stages directly inside Azure DevOps YAML pipelines alongside application deployment.",
      "Added SonarQube quality gates, automated tests, and manual approvals prior to production promotion."
    ],
    result:
      "Faster, repeatable provisioning, fewer manual infrastructure edits, and consistent environments across the entire release pipeline.",
    outcomes: [
      { label: "Infra Drift", value: "Prevented via IaC" },
      { label: "Release Gates", value: "SonarQube + Approval" },
      { label: "Provisioning", value: "Modular & reusable" }
    ],
    snippet: {
      filename: "azure-pipelines.yml",
      language: "yaml",
      label: "Illustrative Azure DevOps Terraform + Deploy stage",
      code: `stages:
  - stage: TerraformPlan
    jobs:
      - job: Plan
        pool: { vmImage: ubuntu-latest }
        steps:
          - task: TerraformTaskV4@4
            inputs:
              command: plan
              environmentServiceNameAzureRM: azure-prod-sc
  - stage: QualityGate
    dependsOn: TerraformPlan
    jobs:
      - job: SonarQube
        steps:
          - task: SonarQubeAnalyze@6
          - task: SonarQubePublish@6
  - stage: ApplyAndDeploy
    dependsOn: QualityGate
    condition: succeeded()
    jobs:
      - deployment: Production
        environment: prod-approval
        strategy:
          runOnce:
            deploy:
              steps:
                - script: terraform apply -auto-approve tfplan
                - script: helm upgrade --install app ./chart -n prod`
    }
  }
];
