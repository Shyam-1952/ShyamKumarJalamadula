import { motion } from "framer-motion";
import { focusAreas } from "../data/experience";
import { aboutCopy, certifications, education } from "../data/profile";
import { staggerContainer, staggerItem } from "./MotionPrimitives";
import { Section } from "./Section";

export const About = () => {
  const hasCredentials = education.length > 0 || certifications.length > 0;

  return (
    <Section
      id="about"
      index="01"
      eyebrow="About"
      title="Practical reliability over unnecessary complexity"
      description="How I work, what I focus on, and the engineering standards I bring to cloud and support teams."
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Narrative bio + quick profile ledger */}
        <div className="space-y-6 lg:col-span-7">
          <p className="text-lg font-medium leading-relaxed text-ink sm:text-xl">
            {aboutCopy.lead}
          </p>

          <div className="space-y-4">
            {aboutCopy.paragraphs.map((para) => (
              <p
                key={para.slice(0, 24)}
                className="max-w-[65ch] text-[15px] leading-relaxed text-ink-secondary"
              >
                {para}
              </p>
            ))}
          </div>

          <dl className="grid gap-x-8 gap-y-4 border-t border-hairline pt-6 sm:grid-cols-2">
            {aboutCopy.facts.map((fact) => (
              <div key={fact.label} className="space-y-0.5">
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  {fact.label}
                </dt>
                <dd className="text-sm font-medium text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right: Operating principles */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: "some" }}
          className="space-y-4 lg:col-span-5"
        >
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-ink-muted">
            Operating Principles
          </p>
          <div className="divide-y divide-hairline overflow-hidden rounded-2xl border border-hairline bg-surface">
            {focusAreas.map((area, idx) => (
              <motion.div
                key={area.title}
                variants={staggerItem}
                className="space-y-1.5 p-5"
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="tabular-nums font-mono text-xs text-accent">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display text-[15px] font-bold text-ink">
                    {area.title}
                  </h3>
                </div>
                <p className="pl-7 text-sm leading-relaxed text-ink-muted">
                  {area.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Optional Education & Certifications — only renders when real data exists */}
      {hasCredentials && (
        <div className="mt-12 grid gap-8 border-t border-hairline pt-10 md:grid-cols-2">
          {education.length > 0 && (
            <div className="space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                Education
              </p>
              <div className="space-y-3">
                {education.map((item) => (
                  <div
                    key={`${item.title}-${item.issuer}`}
                    className="panel rounded-xl p-5"
                  >
                    <p className="font-mono text-xs text-accent">{item.period}</p>
                    <h3 className="mt-1 font-display text-base font-bold text-ink">
                      {item.title}
                    </h3>
                    <p className="text-sm text-ink-secondary">{item.issuer}</p>
                    {item.detail && (
                      <p className="mt-1 text-xs text-ink-muted">{item.detail}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {certifications.length > 0 && (
            <div className="space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                Certifications
              </p>
              <div className="space-y-3">
                {certifications.map((item) => (
                  <div
                    key={`${item.title}-${item.issuer}`}
                    className="panel rounded-xl p-5"
                  >
                    <p className="font-mono text-xs text-accent">{item.period}</p>
                    <h3 className="mt-1 font-display text-base font-bold text-ink">
                      {item.title}
                    </h3>
                    <p className="text-sm text-ink-secondary">{item.issuer}</p>
                    {item.detail && (
                      <p className="mt-1 text-xs text-ink-muted">{item.detail}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </Section>
  );
};
