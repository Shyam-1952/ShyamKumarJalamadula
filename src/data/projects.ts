export type Project = {
  name: string;
  role: string;
  description: string;
  tech: string[];
  highlights: string[];
};

export const projects: Project[] = [
  {
    name: "Falconsystem · Jenkins CI/CD to AKS",
    role: "DevOps Engineer",
    description:
      "End-to-end Jenkins pipelines for Angular (frontend) and Python (backend) applications, building Docker images, pushing to ACR, and deploying to AKS.",
    tech: ["Jenkins", "Docker", "ACR", "AKS", "GitHub"],
    highlights: [
      "Implemented multistage Jenkins pipelines with build, test, image, and deploy stages.",
      "Managed Jenkins credentials for secure image pushes to Azure Container Registry.",
      "Used AKS namespaces for environment separation (dev, stage, prod)."
    ]
  },
  {
    name: "BrightPath Solutions · Azure DevOps & Terraform",
    role: "DevOps Engineer",
    description:
      "Azure DevOps YAML pipelines combined with Terraform modules to provision Azure networking and deploy workloads to AKS.",
    tech: ["Azure DevOps", "Terraform", "AKS", "Helm", "Azure Networking"],
    highlights: [
      "Created reusable Terraform modules and workspaces for VNets, NSGs, Application Gateway, and Load Balancers.",
      "Integrated SonarQube static analysis and approvals into release pipelines.",
      "Aligned infrastructure provisioning with application deployments for consistent environments."
    ]
  },
  {
    name: "Personal Portfolio · GitHub Pages & Actions",
    role: "Owner",
    description:
      "Responsive personal portfolio site deployed to GitHub Pages using GitHub Actions for CI/CD.",
    tech: ["React", "TypeScript", "Tailwind CSS", "GitHub Actions"],
    highlights: [
      "Every push to main triggers test, build, and deploy to GitHub Pages.",
      "Project designed to showcase DevOps case studies, diagrams, and code.",
      "Clean layout focused on readability and recruiter experience."
    ]
  }
];
