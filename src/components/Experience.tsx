import { motion, useReducedMotion } from "framer-motion";
import { experiences } from "../data/experience";
import {
  EASE_OUT,
  RuleDraw,
  fadeUp,
  staggerContainer,
  staggerItem
} from "./MotionPrimitives";

export const Experience = () => {
  const reduced = useReducedMotion();

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-14 py-20 sm:py-24"
    >
      <div className="container-page space-y-12">
        <RuleDraw />

        <div className="grid gap-8 md:grid-cols-12 md:gap-10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: "some" }}
            className="md:col-span-3"
          >
            <h2 id="experience-heading" className="text-sm font-semibold text-fg">
              Experience
            </h2>
          </motion.div>

          <div className="space-y-10 md:col-span-9">
            {experiences.map((exp) => (
              <article key={`${exp.company}-${exp.period}`} className="space-y-4">
                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: "some" }}
                  className="space-y-2"
                >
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

                  <p className="max-w-[65ch] pt-1 text-[15px] leading-[1.7] text-fg-secondary">
                    {exp.summary}
                  </p>
                </motion.div>

                {/* Animated vertical timeline rail + staggered milestone bullets */}
                <div className="relative pl-5 pt-1">
                  <motion.div
                    aria-hidden="true"
                    initial={reduced ? false : { scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.7, ease: EASE_OUT }}
                    style={{ transformOrigin: "top center" }}
                    className="absolute bottom-2 left-[3px] top-2 w-px bg-border-strong"
                  />

                  <motion.ul
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: "some" }}
                    className="max-w-[68ch] space-y-3"
                  >
                    {exp.highlights.map((item) => (
                      <motion.li
                        key={item}
                        variants={staggerItem}
                        className="relative text-sm leading-relaxed text-fg-secondary"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute -left-[20px] top-[8px] h-[7px] w-[7px] rounded-full border border-accent bg-bg"
                        />
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </motion.ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
