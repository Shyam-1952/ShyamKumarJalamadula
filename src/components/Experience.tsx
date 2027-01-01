import { motion } from "framer-motion";
import { experiences } from "../data/experience";
import { fadeUp } from "./MotionPrimitives";

export const Experience = () => (
  <section
    id="experience"
    aria-labelledby="experience-heading"
    className="scroll-mt-14 border-t border-border py-20 sm:py-24"
  >
    <div className="container-page">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: "some" }}
        className="grid gap-8 md:grid-cols-12 md:gap-10"
      >
        <div className="md:col-span-3">
          <h2 id="experience-heading" className="text-sm font-semibold text-fg">
            Experience
          </h2>
        </div>

        <div className="space-y-10 md:col-span-9">
          {experiences.map((exp) => (
            <article key={`${exp.company}-${exp.period}`} className="space-y-4">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-fg">{exp.role}</h3>
                  <p className="text-sm text-fg-secondary">
                    {exp.company} · {exp.focus}
                  </p>
                </div>
                <p className="tabular-nums shrink-0 font-mono text-xs text-fg-muted">
                  {exp.period}
                </p>
              </div>

              <p className="text-xs text-fg-muted">
                {exp.location} · {exp.type}
              </p>

              <p className="max-w-[65ch] text-[15px] leading-[1.7] text-fg-secondary">
                {exp.summary}
              </p>

              <ul className="max-w-[68ch] space-y-2.5 pt-1">
                {exp.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-fg-secondary"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-fg-muted"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);
