import { motion } from "framer-motion";
import { focusAreas } from "../data/experience";
import { aboutCopy, certifications, education } from "../data/profile";
import { fadeUp } from "./MotionPrimitives";

export const About = () => {
  const hasCredentials = education.length > 0 || certifications.length > 0;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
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
            <h2
              id="about-heading"
              className="text-sm font-semibold text-fg"
            >
              About
            </h2>
          </div>

          <div className="space-y-8 md:col-span-9">
            <div className="max-w-[65ch] space-y-4">
              <p className="text-base font-medium leading-[1.65] text-fg sm:text-lg">
                {aboutCopy.lead}
              </p>
              {aboutCopy.paragraphs.map((para) => (
                <p
                  key={para.slice(0, 24)}
                  className="text-[15px] leading-[1.7] text-fg-secondary"
                >
                  {para}
                </p>
              ))}
            </div>

            <dl className="grid gap-x-8 gap-y-4 border-t border-border pt-6 sm:grid-cols-2">
              {aboutCopy.facts.map((fact) => (
                <div key={fact.label} className="space-y-0.5">
                  <dt className="text-xs text-fg-muted">{fact.label}</dt>
                  <dd className="text-sm font-medium text-fg">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <div className="space-y-3 border-t border-border pt-6">
              <h3 className="text-xs font-medium text-fg-muted">
                How I approach platform work
              </h3>
              <div className="grid gap-6 sm:grid-cols-3">
                {focusAreas.map((area) => (
                  <div key={area.title} className="space-y-1.5">
                    <h4 className="text-sm font-semibold text-fg">
                      {area.title}
                    </h4>
                    <p className="text-xs leading-relaxed text-fg-muted">
                      {area.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {hasCredentials && (
              <div className="grid gap-8 border-t border-border pt-6 sm:grid-cols-2">
                {education.length > 0 && (
                  <div className="space-y-3">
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
                  </div>
                )}

                {certifications.length > 0 && (
                  <div className="space-y-3">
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
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
