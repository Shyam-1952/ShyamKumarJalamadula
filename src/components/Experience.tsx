import { motion } from "framer-motion";
import { experiences, focusAreas } from "../data/experience";
import { IconBriefcase, IconChevronRight, IconMapPin } from "./Icons";
import {
  AnimatedStat,
  staggerContainer,
  staggerItem
} from "./MotionPrimitives";
import { Section } from "./Section";

export const Experience = () => {
  return (
    <Section
      id="experience"
      index="02"
      eyebrow="Where I've been focusing"
      title="Production engineering experience"
      description="Building dependable delivery workflows, repeatable Azure foundations, and observable Kubernetes environments."
    >
      <div className="grid gap-6 lg:grid-cols-[1.6fr,0.9fr] lg:items-start">
        {experiences.map((exp) => (
          <article
            key={`${exp.company}-${exp.period}`}
            className="card-surface space-y-6 p-6 sm:p-8"
          >
            <div className="flex flex-col gap-4 border-b border-slate-800/80 pb-6 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/10 text-sky-400">
                  <IconBriefcase className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-display text-lg font-bold text-slate-50 sm:text-xl">
                    {exp.role}
                  </h3>
                  <p className="text-sm font-medium text-sky-300">
                    {exp.company} ·{" "}
                    <span className="text-slate-300">{exp.focus}</span>
                  </p>
                  <p className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                    <IconMapPin className="h-3.5 w-3.5" />
                    <span>{exp.location}</span>
                    <span aria-hidden="true">·</span>
                    <span>{exp.type}</span>
                  </p>
                </div>
              </div>
              <span className="inline-flex w-fit shrink-0 items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-300">
                {exp.period}
              </span>
            </div>

            <p className="text-sm leading-relaxed text-slate-300 sm:text-[15px]">
              {exp.summary}
            </p>

            {/* Impact highlight pills */}
            <div className="grid gap-3 sm:grid-cols-2">
              {exp.impacts.map((impact) => (
                <div
                  key={impact.label}
                  className="rounded-xl border border-slate-800/90 bg-[#060a14] px-4 py-3 transition-colors duration-300 hover:border-emerald-500/30"
                >
                  <p className="font-display text-xl font-bold text-emerald-300">
                    <AnimatedStat value={impact.metric} />
                  </p>
                  <p className="text-xs text-slate-400">{impact.label}</p>
                </div>
              ))}
            </div>

            <motion.ul
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: "some" }}
              className="space-y-3"
            >
              {exp.highlights.map((item) => (
                <motion.li
                  key={item}
                  variants={staggerItem}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200"
                >
                  <IconChevronRight className="mt-1 h-4 w-4 shrink-0 text-sky-400" />
                  <span>{item}</span>
                </motion.li>
              ))}
            </motion.ul>

            <div className="flex flex-wrap gap-2 border-t border-slate-800/80 pt-5">
              {exp.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-slate-700/70 bg-slate-900/70 px-2.5 py-1 font-mono text-xs text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}

        {/* Engineering Philosophy Companion Card */}
        <aside className="card-surface space-y-5 p-6">
          <div className="space-y-1">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-emerald-400">
              Operating Principles
            </p>
            <h3 className="font-display text-lg font-semibold text-slate-50">
              How I approach platform work
            </h3>
          </div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: "some" }}
            className="space-y-4"
          >
            {focusAreas.map((area, idx) => (
              <motion.div
                key={area.title}
                variants={staggerItem}
                className="rounded-xl border border-slate-800/80 bg-[#060a14] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-500/30"
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-xs text-sky-400">
                    0{idx + 1}
                  </span>
                  <h4 className="text-sm font-semibold text-slate-100">
                    {area.title}
                  </h4>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {area.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </aside>
      </div>
    </Section>
  );
};
