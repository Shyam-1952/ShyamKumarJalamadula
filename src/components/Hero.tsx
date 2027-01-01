import { motion, useReducedMotion } from "framer-motion";
import { heroMetrics, profile } from "../data/profile";
import {
  IconArrowRight,
  IconDownload,
  IconGitHub,
  IconLinkedIn
} from "./Icons";
import {
  DirectionalRule,
  HeroScrollStage,
  MOTION,
  Magnetic,
  WordReveal,
  itemLift,
  makeStagger
} from "./MotionPrimitives";

const metricsStagger = makeStagger(0.08, 0.44);

export const Hero = () => {
  const reduced = useReducedMotion();

  const handleResume = () => {
    if (profile.resumePdfUrl) {
      window.open(profile.resumePdfUrl, "_blank", "noopener,noreferrer");
      return;
    }
    window.print();
  };

  return (
    <section
      id="top"
      className="scroll-mt-14 pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-36"
    >
      <div className="container-page">
        {/* Print-only resume contact bar */}
        <div className="print-only mb-6 border-b border-border pb-4">
          <h1 className="text-2xl font-semibold text-fg">{profile.name}</h1>
          <p className="mt-1 text-sm text-fg-secondary">
            {profile.roleTitle} · {profile.focusArea}
          </p>
          <p className="mt-1 font-mono text-xs text-fg-muted">
            {profile.location} · {profile.email} · {profile.phone} · {profile.githubLabel}
          </p>
        </div>

        {/* Coordinated cinematic hero opening (~800ms) + scroll-linked depth exit */}
        <HeroScrollStage>
          <div className="max-w-3xl space-y-6">
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.04, ease: MOTION.ease }}
              className="inline-flex items-center gap-2 text-xs font-medium text-fg-muted"
            >
              <span
                className="h-1.5 w-1.5 rounded-full bg-positive"
                aria-hidden="true"
              />
              <span>{profile.availability}</span>
              <span aria-hidden="true">·</span>
              <span>{profile.location}</span>
            </motion.div>

            <div className="space-y-3">
              <h1 className="text-3xl font-semibold leading-[1.12] tracking-[-0.03em] text-fg sm:text-4xl lg:text-[2.75rem]">
                <WordReveal text={profile.name} immediate delay={0.08} />
              </h1>
              <motion.p
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.24, ease: MOTION.ease }}
                className="text-lg font-medium leading-snug text-fg-muted sm:text-xl"
              >
                {profile.roleTitle} — {profile.focusArea}
              </motion.p>
            </div>

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.31, ease: MOTION.ease }}
              className="max-w-[60ch] text-[15px] leading-[1.7] text-fg-secondary sm:text-base"
            >
              {profile.summary}
            </motion.p>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.46, delay: 0.38, ease: MOTION.ease }}
              className="no-print flex flex-wrap items-center gap-3 pt-1"
            >
              <Magnetic>
                <a href="#case-studies" className="btn-primary group">
                  <span>View case studies</span>
                  <IconArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>
              </Magnetic>

              <button
                type="button"
                onClick={handleResume}
                className="btn-secondary group"
              >
                <IconDownload className="transition-transform duration-200 group-hover:translate-y-0.5" />
                <span>{profile.resumePdfUrl ? "Download resume" : "Save resume"}</span>
              </button>

              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                title="GitHub"
                className="icon-btn h-10 w-10"
              >
                <IconGitHub />
              </a>

              {profile.linkedinUrl && (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  title="LinkedIn"
                  className="icon-btn h-10 w-10"
                >
                  <IconLinkedIn />
                </a>
              )}
            </motion.div>
          </div>
        </HeroScrollStage>

        {/* Hairline sweep + properly staggered metrics sequence */}
        <DirectionalRule className="mt-14 sm:mt-16" delay={0.4} />

        <motion.dl
          variants={metricsStagger}
          initial={reduced ? false : "hidden"}
          animate="visible"
          className="grid gap-8 pt-8 sm:grid-cols-3"
        >
          {heroMetrics.map((metric) => (
            <motion.div
              key={metric.label}
              variants={itemLift}
              className="space-y-1"
            >
              <dd className="tabular-nums text-2xl font-semibold tracking-[-0.025em] text-fg sm:text-[1.75rem]">
                {metric.value}
              </dd>
              <dt className="text-sm font-medium text-fg-secondary">
                {metric.label}
              </dt>
              <p className="text-xs leading-relaxed text-fg-muted">
                {metric.detail}
              </p>
            </motion.div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
};
