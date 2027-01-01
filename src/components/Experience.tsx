import { motion } from "framer-motion";
import { experiences } from "../data/experience";
import {
  DirectionalRule,
  HeadingReveal,
  MOTION,
  ScrollTimelineRail,
  VIEWPORT_ONCE,
  itemLift,
  makeStagger
} from "./MotionPrimitives";

const bulletStagger = makeStagger(MOTION.stagger.list, 0.05);

export const Experience = () => (
  <section
    id="experience"
    aria-labelledby="experience-heading"
    className="scroll-mt-14 py-20 sm:py-24"
  >
    <div className="container-page space-y-12">
      <DirectionalRule />

      <div className="grid gap-8 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-3">
          <h2 id="experience-heading" className="text-sm font-semibold text-fg">
            <HeadingReveal>Experience</HeadingReveal>
          </h2>
        </div>

        <div className="space-y-10 md:col-span-9">
          {experiences.map((exp) => (
            <article key={`${exp.company}-${exp.period}`} className="space-y-5">
              <motion.div
                variants={itemLift}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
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

              {/* Scroll-synchronized timeline rail — draws smoothly with scroll */}
              <ScrollTimelineRail className="pt-1">
                <motion.ul
                  variants={bulletStagger}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                  className="max-w-[68ch] space-y-3"
                >
                  {exp.highlights.map((item) => (
                    <motion.li
                      key={item}
                      variants={itemLift}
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
              </ScrollTimelineRail>
            </article>
          ))}
        </div>
      </div>
    </div>
  </section>
);
