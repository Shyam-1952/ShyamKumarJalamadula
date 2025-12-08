import { Section } from "./Section";

export const Experience = () => {
  return (
    <Section
      id="experience"
      title="Experience"
      eyebrow="Where I&apos;ve been focusing"
    >
      <div className="relative border-l border-slate-800 pl-6">
        <div className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full bg-sky-400" />
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-slate-100">
            Software Engineer · SmartBeings Software Innovations
          </h3>
          <p className="text-xs text-slate-400">
            Bengaluru · Nov 2023 – Present
          </p>
          <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
            <li>
              • Designed and maintained CI/CD pipelines in Azure DevOps and
              Jenkins to automate build, test, and deployment for microservices.
            </li>
            <li>
              • Provisioned complete Azure environments with Terraform including
              VNets, NSGs, Load Balancers, Azure SQL, App Services, Storage, and
              AKS.
            </li>
            <li>
              • Containerized applications with Docker and deployed to AKS using
              best practices for namespaces, ingress, and scaling.
            </li>
            <li>
              • Integrated SonarQube and Trivy into pipelines to enforce code
              quality and vulnerability checks.
            </li>
            <li>
              • Configured Prometheus and Grafana dashboards with alerting, and set up Azure Monitor for end to-end observability.
            </li>
            <li>
              • Improved release efficiency by ~40% and saved 20+ manual hours
              with reusable Terraform modules and automation.
            </li>
          </ul>
        </div>
      </div>
    </Section>
  );
};
