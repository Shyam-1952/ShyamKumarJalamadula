import { motion, useReducedMotion } from "framer-motion";
import { heroMetrics, profile } from "../data/profile";
import { BrandIcon, CORE_BRAND_STRIP } from "./BrandIcons";
import { HeroOrbitalCore } from "./HeroOrbitalCore";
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

export const Hero = ({ onReplayIntro }: { onReplayIntro: () => void }) => {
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
      className="relative scroll-mt-14 overflow-x-clip pb-16 pt-24 sm:pb-20 sm:pt-28 lg:pb-24 lg:pt-32"
    >
      {/* Restrained atmospheric infrastructure grid behind hero only */}
      <div
        aria-hidden="true"
        className="no-print infra-grid-fade pointer-events-none absolute inset-x-0 top-0 h-[760px]"
      />

      <div className="container-page relative z-10">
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

        {/* Full-width balanced 12-column hero with interactive orbital core */}
        <HeroScrollStage>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
            {/* Left: Identity, positioning, CTAs & authentic tech brand strip */}
            <div className="space-y-6 lg:col-span-7">
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.04, ease: MOTION.ease }}
                className="inline-flex flex-wrap items-center gap-2.5 text-xs font-medium text-fg-muted"
              >
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-positive">
                  <span className="h-1.5 w-1.5 rounded-full bg-positive" aria-hidden="true" />
                  {profile.availability}
                </span>
                <a
                  href={profile.locationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-shift hover:text-fg"
                >
                  <span>{profile.location}</span>
                </a>
              </motion.div>

              <div className="space-y-3">
                <h1 className="font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-fg sm:text-5xl xl:text-[3.75rem]">
                  <WordReveal text={profile.name} immediate delay={0.08} />
                </h1>
                <motion.p
                  initial={reduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.48, delay: 0.24, ease: MOTION.ease }}
                  className="font-display text-lg font-medium leading-snug text-accent sm:text-xl lg:text-2xl"
                >
                  {profile.roleTitle} · {profile.focusArea}
                </motion.p>
              </div>

              <motion.p
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.31, ease: MOTION.ease }}
                className="max-w-[66ch] text-[15px] leading-[1.7] text-fg-secondary sm:text-base"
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
                    <span>Explore case studies</span>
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

                <button
                  type="button"
                  onClick={onReplayIntro}
                  className="btn-secondary font-mono text-xs"
                >
                  <span>Replay 10 Rings</span>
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

              {/* Recognizable official DevOps brand iconography strip */}
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.46, ease: MOTION.ease }}
                className="no-print flex flex-wrap items-center gap-3 pt-3"
                aria-label="Core DevOps technologies"
              >
                {CORE_BRAND_STRIP.slice(0, 10).map((tech) => (
                  <span
                    key={tech.key}
                    title={tech.name}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong"
                  >
                    <BrandIcon name={tech.name} className="h-4 w-4" colored />
                  </span>
                ))}
              </motion.div>
            </div>

            {/* Right: Persistent Interactive Ten Infrastructure Rings Core */}
            <motion.div
              initial={reduced ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: MOTION.ease }}
              className="no-print lg:col-span-5"
            >
              <HeroOrbitalCore />
            </motion.div>
          </div>
        </HeroScrollStage>

        {/* Full-width hairline sweep + staggered summary metrics */}
        <DirectionalRule className="mt-14 sm:mt-16" delay={0.4} />

        <motion.dl
          variants={metricsStagger}
          initial={reduced ? false : "hidden"}
          animate="visible"
          className="grid gap-8 pt-8 sm:grid-cols-3 lg:gap-12"
        >
          {heroMetrics.map((metric) => (
            <motion.div
              key={metric.label}
              variants={itemLift}
              className="space-y-1"
            >
              <dd className="tabular-nums font-display text-2xl font-bold tracking-[-0.025em] text-fg sm:text-[2rem]">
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
