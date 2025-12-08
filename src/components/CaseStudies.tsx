import { Section } from "./Section";

const caseStudies = [
  {
    title: "Standardizing AKS deployments with Jenkins",
    problem:
      "Different teams were deploying to AKS manually with inconsistent scripts, leading to environment drift and failures.",
    approach: [
      "Created Jenkins pipelines with clear stages: checkout, build, test, image build, push to ACR, and deploy to AKS.",
      "Configured environment variables and credentials centrally, avoiding secrets in code.",
      "Used namespaces and labels in AKS to separate dev, stage, and prod workloads."
    ],
    result:
      "Predictable AKS deployments across environments and easier rollback/debugging during incidents."
  },
  {
    title: "Aligning Infrastructure and Application releases",
    problem:
      "Infrastructure changes were handled separately from application releases, causing mismatch between what was deployed and what infra existed.",
    approach: [
      "Built Terraform modules and workspaces for reusable Azure networking (VNets, NSGs, Application Gateway, Load Balancers).",
      "Integrated Terraform plan/apply stages into Azure DevOps pipelines alongside application deployment.",
      "Added manual approvals and quality gates (SonarQube, tests) before promoting to production."
    ],
    result:
      "Faster provisioning, fewer manual infra changes, and consistent environments across the release pipeline."
  }
];

export const CaseStudies = () => {
  return (
    <Section
      id="case-studies"
      title="DevOps Case Studies"
      eyebrow="How I solve problems"
    >
      <div className="grid gap-5 md:grid-cols-2">
        {caseStudies.map((cs) => (
          <article
            key={cs.title}
            className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4 flex flex-col gap-3"
          >
            <h3 className="text-sm font-semibold text-slate-100">
              {cs.title}
            </h3>
            <div className="space-y-1.5 text-xs text-slate-300">
              <p>
                <span className="font-semibold text-slate-200">Problem:</span>{" "}
                {cs.problem}
              </p>
              <div>
                <p className="font-semibold text-slate-200">Approach:</p>
                <ul className="mt-1 space-y-1">
                  {cs.approach.map((step) => (
                    <li key={step}>• {step}</li>
                  ))}
                </ul>
              </div>
              <p>
                <span className="font-semibold text-slate-200">Result:</span>{" "}
                {cs.result}
              </p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
};
