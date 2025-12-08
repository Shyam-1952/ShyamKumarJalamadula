import { Section } from "./Section";
import { projects } from "../data/projects";

export const Projects = () => {
  return (
    <Section
      id="projects"
      title="Featured Projects"
      eyebrow="Real-world work"
    >
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.name}
            className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4 flex flex-col gap-3"
          >
            <div>
              <h3 className="text-sm font-semibold text-slate-100">
                {project.name}
              </h3>
              <p className="text-xs text-slate-400">{project.role}</p>
            </div>
            <p className="text-xs text-slate-300">{project.description}</p>
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-slate-700 px-2 py-0.5 text-[10px] uppercase tracking-wide text-slate-300"
                >
                  {t}
                </span>
              ))}
            </div>
            <ul className="mt-1 space-y-1.5 text-[11px] text-slate-300">
              {project.highlights.map((h) => (
                <li key={h}>• {h}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
};
