import { motion } from "framer-motion";
import { experiences } from "../data/experience";
import { profile } from "../data/profile";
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

      <div className="space-y-1.5">
        <h2 id="experience-heading" className="text-xl font-semibold text-fg sm:text-2xl">
          <HeadingReveal>Experience</HeadingReveal>
        </h2>
        <p className="text-sm text-fg-muted">
          Production software support, Azure infrastructure automation, and release engineering.
        </p>
      </div>

      <div className="space-y-12">
        {experiences.map((exp) => (
          <article
            key={`${exp.company}-${exp.period}`}
            className="grid gap-8 border-t border-border pt-8 lg:grid-cols-12 lg:gap-12"
          >
            {/* Left role metadata column */}
            <motion.div
              variants={itemLift}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="space-y-3 lg:col-span-4"
            >
              <p className="tabular-nums font-mono text-xs text-accent">
                {exp.period}
              </p>
              <div className="space-y-1">
                <h3 className="text-xl font-semibold text-fg">{exp.role}</h3>
                <p className="text-sm font-medium text-fg-secondary">
                  {exp.company}
                </p>
                <p className="text-xs text-fg-muted">
                  {exp.focus} · {exp.type} ·{" "}
                  <a
                    href={profile.locationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-shift hover:text-accent"
                  >
                    {exp.location}
                  </a>
                </p>
              </div>
              <p className="max-w-[52ch] pt-1 text-sm leading-[1.7] text-fg-secondary">
                {exp.summary}
              </p>
            </motion.div>

            {/* Right scroll-synchronized timeline rail — single column aligned cleanly */}
            <div className="lg:col-span-8">
              <ScrollTimelineRail className="pt-1">
                <motion.ul
                  variants={bulletStagger}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                  className="space-y-4"
                >
                  {exp.highlights.map((item) => (
                    <motion.li
                      key={item}
                      variants={itemLift}
                      className="relative text-[15px] leading-relaxed text-fg-secondary"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute -left-[20px] top-[9px] h-[7px] w-[7px] rounded-full border border-accent bg-bg"
                      />
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </ScrollTimelineRail>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
