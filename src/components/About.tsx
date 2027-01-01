import { motion } from "framer-motion";
import { focusAreas } from "../data/experience";
import { aboutCopy, certifications, education } from "../data/profile";
import { DrawRule, EASE_OUT_EXPO, staggerContainer, staggerItem } from "./MotionPrimitives";

export const About = () => {
  const hasCredentials = education.length > 0 || certifications.length > 0;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 bg-canvas-alt py-24 sm:py-28 lg:py-36"
    >
      <div className="editorial-container">
        <DrawRule className="mb-12 sm:mb-16" />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left sticky editorial index */}
          <div className="lg:col-span-3">
            <div className="lg:sticky lg:top-28 space-y-3">
              <p className="tabular-nums font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                01 — Approach
              </p>
              <h2
                id="about-heading"
                className="font-serif text-4xl leading-[1.05] tracking-[-0.02em] text-ink sm:text-5xl"
              >
                About
              </h2>
            </div>
          </div>

          {/* Right magazine manifesto & borderless ledger */}
          <div className="space-y-14 lg:col-span-9">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
              className="balance-text font-serif text-[clamp(1.75rem,3.3vw,2.75rem)] leading-[1.18] tracking-[-0.015em] text-ink"
            >
              {aboutCopy.lead}
            </motion.p>

            {/* Two-column editorial prose */}
            <div className="grid gap-8 md:grid-cols-2 md:gap-12">
              {aboutCopy.paragraphs.map((para) => (
                <p
                  key={para.slice(0, 24)}
                  className="text-[15px] leading-[1.75] text-ink-secondary"
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Razor-ruled profile facts ledger (zero boxes) */}
            <dl className="grid gap-x-8 gap-y-6 rule-t pt-8 sm:grid-cols-2 lg:grid-cols-4">
              {aboutCopy.facts.map((fact) => (
                <div key={fact.label} className="space-y-1.5">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                    {fact.label}
                  </dt>
                  <dd className="text-sm font-medium text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>

            {/* Operating principles as open horizontal rows */}
            <div className="space-y-2 pt-2">
              <p className="pb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                Operating Principles
              </p>
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: "some" }}
                className="divide-y divide-rule rule-t rule-b"
              >
                {focusAreas.map((area, idx) => (
                  <motion.div
                    key={area.title}
                    variants={staggerItem}
                    className="grid gap-3 py-6 md:grid-cols-12 md:items-baseline md:gap-6"
                  >
                    <span className="tabular-nums font-mono text-xs text-accent md:col-span-1">
                      0{idx + 1}
                    </span>
                    <h3 className="font-serif text-2xl leading-tight text-ink md:col-span-4">
                      {area.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-secondary md:col-span-7">
                      {area.description}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Optional Education & Certifications — only rendered when populated */}
            {hasCredentials && (
              <div className="grid gap-12 pt-4 md:grid-cols-2">
                {education.length > 0 && (
                  <div className="space-y-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                      Education
                    </p>
                    <div className="divide-y divide-rule rule-t rule-b">
                      {education.map((item) => (
                        <div key={`${item.title}-${item.issuer}`} className="py-5">
                          <p className="font-mono text-xs text-accent">{item.period}</p>
                          <h3 className="mt-1 font-serif text-2xl text-ink">{item.title}</h3>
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
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                      Certifications
                    </p>
                    <div className="divide-y divide-rule rule-t rule-b">
                      {certifications.map((item) => (
                        <div key={`${item.title}-${item.issuer}`} className="py-5">
                          <p className="font-mono text-xs text-accent">{item.period}</p>
                          <h3 className="mt-1 font-serif text-2xl text-ink">{item.title}</h3>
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
          </div>
        </div>
      </div>
    </section>
  );
};
