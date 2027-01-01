export type CaseStudySnippet = {
  id: string;
  filename: string;
  language: "yaml" | "hcl" | "groovy";
  label: string;
  code: string;
};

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
  snippets: CaseStudySnippet[];
};

export const caseStudies: CaseStudy[] = [
  {
    id: "aks-jenkins",
    number: "01",
    tag: "CI/CD · AKS · Helm",
    title: "Standardizing AKS deployments with Jenkins",
    summary:
      "Replacing ad-hoc manual deploy scripts with a repeatable, credential-safe multistage Jenkins pipeline across dev, stage, and prod.",
    problem:
      "Different services were deployed to AKS manually with inconsistent scripts, introducing environment drift, configuration surprises, and avoidable rollback friction.",
    approach: [
      "Built multistage Jenkins pipelines covering checkout, test, SonarQube quality gate, Trivy container scan, ACR image push, and atomic Helm deploy.",
      "Centralized environment variables and registry credentials inside Jenkins, removing hardcoded secrets from source repositories.",
      "Separated dev, stage, and prod workloads with dedicated AKS namespaces, consistent labels, and readiness probes."
    ],
    result:
      "Predictable, auditable AKS deployments across every environment, automatic Helm rollback on failed health checks, and clearer telemetry during incident triage.",
    outcomes: [
      { label: "Environments", value: "dev / stage / prod" },
      { label: "Secrets in Git", value: "Eliminated" },
      { label: "Rollout Safety", value: "Helm --atomic + probes" }
    ],
    snippets: [
      {
        id: "deployment-yaml",
        filename: "deployment-namespace.yaml",
        language: "yaml",
        label: "Representative AKS deployment manifest",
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
          image: imageinfosystems.azurecr.io/service-api:v1.4.2
          ports:
            - containerPort: 8080
          readinessProbe:
            httpGet:
              path: /healthz
              port: 8080
            initialDelaySeconds: 5
            periodSeconds: 10
          livenessProbe:
            httpGet:
              path: /healthz
              port: 8080
            initialDelaySeconds: 15
            periodSeconds: 20`
      }
    ]
  },
  {
    id: "infra-app-alignment",
    number: "02",
    tag: "Terraform · Azure DevOps",
    title: "Aligning Infrastructure and Application releases",
    summary:
      "Bringing modular Terraform provisioning, artifact-passed plans, and Helm application rollouts into one governed Azure DevOps workflow.",
    problem:
      "Infrastructure updates were executed separately from application releases, creating recurring mismatches between deployed services and underlying Azure resources.",
    approach: [
      "Authored reusable Terraform modules with remote azurerm state and workspace separation for VNets, NSGs, Application Gateway, Load Balancers, and AKS.",
      "Passed the exact reviewed tfplan file between stages using pipeline artifacts so the approved plan is always the exact plan applied.",
      "Enforced SonarQube quality gates and a manual production environment approval before running terraform apply and Helm rollout."
    ],
    result:
      "Repeatable provisioning with zero plan/apply divergence, fewer manual portal edits, and consistent alignment between infrastructure and deployed workloads.",
    outcomes: [
      { label: "Plan Integrity", value: "Artifact-passed tfplan" },
      { label: "Release Gates", value: "SonarQube + Approval" },
      { label: "State Strategy", value: "Remote azurerm backend" }
    ],
    snippets: [
      {
        id: "ado-pipeline",
        filename: "azure-pipelines.yml",
        language: "yaml",
        label: "Representative Azure DevOps Terraform + Helm pipeline",
        code: `trigger:
  branches:
    include: [main]

stages:
  - stage: TerraformPlan
    displayName: "Terraform Init & Plan"
    jobs:
      - job: Plan
        pool: { vmImage: ubuntu-latest }
        steps:
          - task: TerraformInstaller@1
            inputs:
              terraformVersion: '1.7.5'
          - task: TerraformTaskV4@4
            displayName: "Terraform Init"
            inputs:
              provider: azurerm
              command: init
              backendServiceArm: azure-prod-sc
              backendAzureRmResourceGroupName: rg-tfstate
              backendAzureRmStorageAccountName: sttfstateprod
              backendAzureRmContainerName: tfstate
              backendAzureRmKey: platform.tfstate
          - task: TerraformTaskV4@4
            displayName: "Terraform Plan"
            inputs:
              provider: azurerm
              command: plan
              environmentServiceNameAzureRM: azure-prod-sc
              commandOptions: '-out=$(Build.ArtifactStagingDirectory)/tfplan'
          - publish: $(Build.ArtifactStagingDirectory)/tfplan
            artifact: tfplan

  - stage: QualityGate
    dependsOn: TerraformPlan
    jobs:
      - job: SonarQube
        pool: { vmImage: ubuntu-latest }
        steps:
          - task: SonarQubeAnalyze@6
          - task: SonarQubePublish@6
            inputs:
              pollingTimeoutSec: '300'

  - stage: ApplyAndDeploy
    dependsOn: QualityGate
    condition: succeeded()
    jobs:
      - deployment: Production
        environment: prod-approval
        pool: { vmImage: ubuntu-latest }
        strategy:
          runOnce:
            deploy:
              steps:
                - download: current
                  artifact: tfplan
                - task: TerraformTaskV4@4
                  displayName: "Terraform Init"
                  inputs:
                    provider: azurerm
                    command: init
                    backendServiceArm: azure-prod-sc
                    backendAzureRmResourceGroupName: rg-tfstate
                    backendAzureRmStorageAccountName: sttfstateprod
                    backendAzureRmContainerName: tfstate
                    backendAzureRmKey: platform.tfstate
                - task: TerraformTaskV4@4
                  displayName: "Terraform Apply (approved plan)"
                  inputs:
                    provider: azurerm
                    command: apply
                    environmentServiceNameAzureRM: azure-prod-sc
                    commandOptions: '-auto-approve $(Pipeline.Workspace)/tfplan/tfplan'
                - script: helm upgrade --install app ./chart -n prod --atomic`
      },
      {
        id: "vnet-module",
        filename: "modules/network/main.tf",
        language: "hcl",
        label: "Representative Azure VNet + NSG module",
        code: `resource "azurerm_virtual_network" "this" {
  name                = "vnet-platform-\${var.environment}"
  address_space       = [var.vnet_cidr]
  location            = var.location
  resource_group_name = var.resource_group_name
  tags                = var.tags
}

resource "azurerm_subnet" "aks" {
  name                 = "snet-aks-\${var.environment}"
  resource_group_name  = var.resource_group_name
  virtual_network_name = azurerm_virtual_network.this.name
  address_prefixes     = [var.aks_subnet_cidr]
}

resource "azurerm_network_security_group" "aks" {
  name                = "nsg-aks-\${var.environment}"
  location            = var.location
  resource_group_name = var.resource_group_name
  tags                = var.tags
}

resource "azurerm_subnet_network_security_group_association" "aks" {
  subnet_id                 = azurerm_subnet.aks.id
  network_security_group_id = azurerm_network_security_group.aks.id
}`
      }
    ]
  }
];
