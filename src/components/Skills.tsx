import { Section } from "./Section";
import { skillCategories } from "../data/skills";

export const Skills = () => {
  return (
    <Section id="skills" title="Skills & Tools" eyebrow="Tech stack">
      <p className="text-sm text-slate-300 max-w-2xl">
        I work across the full DevOps toolchain: from provisioning Azure
        infrastructure with Terraform to shipping containerized workloads with
        CI/CD pipelines and end-to-end observability.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {skillCategories.map((category) => (
          <div
            key={category.name}
            className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4"
          >
            <h3 className="text-sm font-semibold text-slate-100 mb-2">
              {category.name}
            </h3>
            <ul className="space-y-1.5 text-xs text-slate-300">
              {category.items.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-sky-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
};
