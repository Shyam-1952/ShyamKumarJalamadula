import { motion } from "framer-motion";
import { focusAreas } from "../data/experience";
import { aboutCopy, certifications, education, profile } from "../data/profile";
import { DevOpsTerminal } from "./DevOpsTerminal";
import {
  DirectionalRule,
  HeadingReveal,
  MOTION,
  VIEWPORT_ONCE,
  itemLift,
  makeStagger
} from "./MotionPrimitives";

const staggerList = makeStagger(MOTION.stagger.list, 0.04);

export const About = ({ onReplayIntro }: { onReplayIntro: () => void }) => {
  const hasCredentials = education.length > 0 || certifications.length > 0;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-14 py-20 sm:py-24"
    >
      <div className="container-page space-y-12">
        <DirectionalRule />

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-2">
            <h2 id="about-heading" className="text-sm font-semibold text-fg">
              <HeadingReveal>About</HeadingReveal>
            </h2>
          </div>

          <div className="space-y-10 lg:col-span-10">
            <motion.div
              variants={staggerList}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="space-y-5"
            >
              <motion.p
                variants={itemLift}
                className="max-w-[68ch] text-lg font-medium leading-[1.6] text-fg sm:text-xl"
              >
                {aboutCopy.lead}
              </motion.p>
              <div className="grid gap-6 md:grid-cols-2 lg:gap-10">
                {aboutCopy.paragraphs.map((para) => (
                  <motion.p
                    key={para.slice(0, 24)}
                    variants={itemLift}
                    className="text-[15px] leading-[1.7] text-fg-secondary"
                  >
                    {para}
                  </motion.p>
                ))}
              </div>
            </motion.div>

            <DirectionalRule delay={0.06} />

            <motion.dl
              variants={makeStagger(MOTION.stagger.tight, 0.04)}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              {aboutCopy.facts.map((fact) => (
                <motion.div key={fact.label} variants={itemLift} className="space-y-0.5">
                  <dt className="text-xs text-fg-muted">{fact.label}</dt>
                  <dd className="text-sm font-medium text-fg">
                    {fact.label === "Location" ? (
                      <a
                        href={profile.locationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-shift hover:text-accent"
                      >
                        {fact.value}
                      </a>
                    ) : (
                      fact.value
                    )}
                  </dd>
                </motion.div>
              ))}
            </motion.dl>

            <DirectionalRule delay={0.08} />

            <div className="space-y-4">
              <h3 className="text-xs font-medium text-fg-muted">
                <HeadingReveal>How I approach platform work</HeadingReveal>
              </h3>
              <motion.div
                variants={staggerList}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                className="grid gap-6 sm:grid-cols-3"
              >
                {focusAreas.map((area) => (
                  <motion.div key={area.title} variants={itemLift} className="space-y-1.5">
                    <h4 className="text-sm font-semibold text-fg">{area.title}</h4>
                    <p className="text-xs leading-relaxed text-fg-muted">
                      {area.description}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            <div className="no-print space-y-3 pt-2">
              <h3 className="text-xs font-medium text-fg-muted">
                Optional interactive CLI
              </h3>
              <DevOpsTerminal onReplayIntro={onReplayIntro} />
            </div>

            {hasCredentials && (
              <>
                <DirectionalRule delay={0.08} />
                <motion.div
                  variants={staggerList}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                  className="grid gap-8 sm:grid-cols-2"
                >
                  {education.length > 0 && (
                    <motion.div variants={itemLift} className="space-y-3">
                      <h3 className="text-xs font-medium text-fg-muted">Education</h3>
                      <div className="space-y-4">
                        {education.map((item) => (
                          <div key={`${item.title}-${item.issuer}`} className="space-y-0.5">
                            <p className="text-sm font-semibold text-fg">{item.title}</p>
                            <p className="text-xs text-fg-secondary">{item.issuer}</p>
                            <p className="font-mono text-xs text-fg-muted">{item.period}</p>
                            {item.detail && <p className="text-xs text-fg-muted">{item.detail}</p>}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {certifications.length > 0 && (
                    <motion.div variants={itemLift} className="space-y-3">
                      <h3 className="text-xs font-medium text-fg-muted">Certifications</h3>
                      <div className="space-y-4">
                        {certifications.map((item) => (
                          <div key={`${item.title}-${item.issuer}`} className="space-y-0.5">
                            <p className="text-sm font-semibold text-fg">{item.title}</p>
                            <p className="text-xs text-fg-secondary">{item.issuer}</p>
                            <p className="font-mono text-xs text-fg-muted">{item.period}</p>
                            {item.detail && <p className="text-xs text-fg-muted">{item.detail}</p>}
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
