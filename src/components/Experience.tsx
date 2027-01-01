import { motion } from "framer-motion";
import { experiences } from "../data/experience";
import { IconMapPin } from "./Icons";
import { staggerContainer, staggerItem } from "./MotionPrimitives";
import { Section } from "./Section";

export const Experience = () => (
  <Section
    id="experience"
    index="03"
    eyebrow="Experience"
    title="Professional background"
    description="Hands-on production support, Azure infrastructure automation, and release engineering."
  >
    <div className="space-y-6">
      {experiences.map((exp) => (
        <article
          key={`${exp.company}-${exp.period}`}
          className="panel rounded-2xl p-6 sm:p-8 lg:p-10"
        >
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
            {/* Left metadata column */}
            <div className="space-y-3 lg:col-span-4">
              <span className="status-pill">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-ok"
                  aria-hidden="true"
                />
                {exp.period}
              </span>

              <div className="space-y-1">
                <h3 className="font-display text-xl font-bold text-ink">
                  {exp.role}
                </h3>
                <p className="text-sm font-semibold text-accent">
                  {exp.company}
                </p>
                <p className="text-xs font-medium text-ink-secondary">
                  {exp.focus} · {exp.type}
                </p>
              </div>

              <p className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
                <IconMapPin className="h-3.5 w-3.5 shrink-0" />
                <span>{exp.location}</span>
              </p>
            </div>

            {/* Right impact & responsibilities */}
            <div className="space-y-5 border-t border-hairline pt-6 lg:col-span-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <p className="text-[15px] leading-relaxed text-ink-secondary">
                {exp.summary}
              </p>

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
                    className="flex items-start gap-3 text-sm leading-relaxed text-ink"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </div>
        </article>
      ))}
    </div>
  </Section>
);
