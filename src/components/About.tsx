import { motion } from "framer-motion";
import { focusAreas } from "../data/experience";
import { aboutCopy, certifications, education } from "../data/profile";
import {
  EASE_OUT,
  RuleDraw,
  fadeUp,
  staggerContainer,
  staggerItem
} from "./MotionPrimitives";

export const About = () => {
  const hasCredentials = education.length > 0 || certifications.length > 0;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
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
            <h2 id="about-heading" className="text-sm font-semibold text-fg">
              About
            </h2>
          </motion.div>

          <div className="space-y-8 md:col-span-9">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: "some" }}
              className="max-w-[65ch] space-y-4"
            >
              <motion.p
                variants={staggerItem}
                className="text-base font-medium leading-[1.65] text-fg sm:text-lg"
              >
                {aboutCopy.lead}
              </motion.p>
              {aboutCopy.paragraphs.map((para) => (
                <motion.p
                  key={para.slice(0, 24)}
                  variants={staggerItem}
                  className="text-[15px] leading-[1.7] text-fg-secondary"
                >
                  {para}
                </motion.p>
              ))}
            </motion.div>

            <RuleDraw delay={0.08} />

            <motion.dl
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: "some" }}
              className="grid gap-x-8 gap-y-4 sm:grid-cols-2"
            >
              {aboutCopy.facts.map((fact) => (
                <motion.div
                  key={fact.label}
                  variants={staggerItem}
                  className="space-y-0.5"
                >
                  <dt className="text-xs text-fg-muted">{fact.label}</dt>
                  <dd className="text-sm font-medium text-fg">{fact.value}</dd>
                </motion.div>
              ))}
            </motion.dl>

            <RuleDraw delay={0.12} />

            <div className="space-y-4">
              <motion.h3
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.4, ease: EASE_OUT }}
                className="text-xs font-medium text-fg-muted"
              >
                How I approach platform work
              </motion.h3>
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: "some" }}
                className="grid gap-6 sm:grid-cols-3"
              >
                {focusAreas.map((area) => (
                  <motion.div
                    key={area.title}
                    variants={staggerItem}
                    className="space-y-1.5"
                  >
                    <h4 className="text-sm font-semibold text-fg">
                      {area.title}
                    </h4>
                    <p className="text-xs leading-relaxed text-fg-muted">
                      {area.description}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {hasCredentials && (
              <>
                <RuleDraw delay={0.1} />
                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: "some" }}
                  className="grid gap-8 sm:grid-cols-2"
                >
                  {education.length > 0 && (
                    <motion.div variants={staggerItem} className="space-y-3">
                      <h3 className="text-xs font-medium text-fg-muted">
                        Education
                      </h3>
                      <div className="space-y-4">
                        {education.map((item) => (
                          <div key={`${item.title}-${item.issuer}`} className="space-y-0.5">
                            <p className="text-sm font-semibold text-fg">{item.title}</p>
                            <p className="text-xs text-fg-secondary">{item.issuer}</p>
                            <p className="font-mono text-xs text-fg-muted">{item.period}</p>
                            {item.detail && (
                              <p className="text-xs text-fg-muted">{item.detail}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {certifications.length > 0 && (
                    <motion.div variants={staggerItem} className="space-y-3">
                      <h3 className="text-xs font-medium text-fg-muted">
                        Certifications
                      </h3>
                      <div className="space-y-4">
                        {certifications.map((item) => (
                          <div key={`${item.title}-${item.issuer}`} className="space-y-0.5">
                            <p className="text-sm font-semibold text-fg">{item.title}</p>
                            <p className="text-xs text-fg-secondary">{item.issuer}</p>
                            <p className="font-mono text-xs text-fg-muted">{item.period}</p>
                            {item.detail && (
                              <p className="text-xs text-fg-muted">{item.detail}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
