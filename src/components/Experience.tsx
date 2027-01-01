import { motion } from "framer-motion";
import { experiences } from "../data/experience";
import { DrawRule, EASE_OUT_EXPO, staggerContainer, staggerItem } from "./MotionPrimitives";

export const Experience = () => (
  <section
    id="experience"
    aria-labelledby="experience-heading"
    className="scroll-mt-20 bg-canvas-alt py-24 sm:py-28 lg:py-36"
  >
    <div className="editorial-container space-y-12 sm:space-y-16">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="space-y-3">
          <p className="tabular-nums font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
            03 — Experience
          </p>
          <h2
            id="experience-heading"
            className="font-serif text-[clamp(2.5rem,5vw,4.25rem)] font-normal leading-[1.02] tracking-[-0.02em] text-ink"
          >
            Career <span className="italic">Dossier</span>
          </h2>
        </div>
        <p className="max-w-[38ch] text-sm leading-relaxed text-ink-muted">
          Production software support, cloud infrastructure automation, and
          CI/CD release ownership.
        </p>
      </div>

      <DrawRule />

      {experiences.map((exp) => (
        <article
          key={`${exp.company}-${exp.period}`}
          className="grid gap-10 lg:grid-cols-12 lg:gap-12"
        >
          {/* Left monumental period anchor & metadata */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="space-y-6 lg:col-span-5"
          >
            <div className="space-y-2">
              <p className="tabular-nums font-serif text-[clamp(2.5rem,4.8vw,4rem)] leading-none tracking-[-0.025em] text-ink">
                2026 <span className="italic text-accent">—</span> Present
              </p>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                {exp.period} · {exp.type}
              </p>
            </div>

            <div className="space-y-1.5 rule-t pt-6">
              <h3 className="font-serif text-3xl leading-tight text-ink">
                {exp.role}
              </h3>
              <p className="text-base font-medium text-accent">{exp.company}</p>
              <p className="text-xs text-ink-muted">
                {exp.focus} · {exp.location}
              </p>
            </div>
          </motion.div>

          {/* Right editorial narrative & hairline-ruled achievements */}
          <div className="space-y-8 lg:col-span-7">
            <p className="text-lg leading-[1.6] text-ink sm:text-xl">
              {exp.summary}
            </p>

            <motion.ul
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: "some" }}
              className="divide-y divide-rule rule-t rule-b"
            >
              {exp.highlights.map((item, idx) => (
                <motion.li
                  key={item}
                  variants={staggerItem}
                  className="grid gap-3 py-5 sm:grid-cols-12 sm:items-baseline"
                >
                  <span className="tabular-nums font-mono text-xs text-accent sm:col-span-1">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[15px] leading-relaxed text-ink-secondary sm:col-span-11">
                    {item}
                  </span>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </article>
      ))}
    </div>
  </section>
);
