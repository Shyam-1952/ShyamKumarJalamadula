import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants
} from "framer-motion";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";

/**
 * Unified Motion Architecture Tokens
 * Single source of truth for curves, springs, durations & stagger cadence.
 * Compositor-friendly (transform, opacity, clip-path, pathLength) only.
 */
export const MOTION = {
  ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
  easeSoft: [0.16, 1, 0.3, 1] as [number, number, number, number],
  springIndicator: {
    type: "spring" as const,
    stiffness: 420,
    damping: 36,
    mass: 0.72
  },
  springMagnetic: {
    type: "spring" as const,
    stiffness: 340,
    damping: 24,
    mass: 0.45
  },
  springTilt: {
    type: "spring" as const,
    stiffness: 260,
    damping: 26,
    mass: 0.6
  },
  dur: {
    micro: 0.16,
    ui: 0.24,
    reveal: 0.52,
    mask: 0.58,
    rule: 0.68
  },
  stagger: {
    word: 0.06,
    tight: 0.05,
    list: 0.065
  }
} as const;

export const VIEWPORT_ONCE = { once: true, amount: "some" as const };

/**
 * Reactive media-query hook with clean listener teardown.
 * Avoids CSS !important hacks and disables desktop-only motion on touch/mobile.
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mql = window.matchMedia(query);
    const update = () => setMatches(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, [query]);

  return matches;
}

export const makeStagger = (
  staggerChildren = MOTION.stagger.list,
  delayChildren = 0.04
): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren, delayChildren }
  }
});

export const itemLift: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: MOTION.dur.reveal, ease: MOTION.ease }
  }
};

/**
 * Choreographed word-by-word masked reveal with intact screen-reader text.
 */
export const WordReveal = ({
  text,
  delay = 0.08,
  immediate = false,
  className = ""
}: {
  text: string;
  delay?: number;
  immediate?: boolean;
  className?: string;
}) => {
  const reduced = useReducedMotion();
  const words = text.split(" ");

  if (reduced) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={`inline-block ${className}`} aria-label={text}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          aria-hidden="true"
          className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-top"
        >
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: immediate ? "78%" : "102%", opacity: immediate ? 0.12 : 0 }}
            {...(immediate
              ? { animate: { y: "0%", opacity: 1 } }
              : { whileInView: { y: "0%", opacity: 1 }, viewport: VIEWPORT_ONCE })}
            transition={{
              duration: MOTION.dur.mask,
              delay: delay + idx * MOTION.stagger.word,
              ease: MOTION.easeSoft
            }}
          >
            {word}
            {idx < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
};

/**
 * Baseline single-line mask for section headings (distinct motion role from body copy).
 */
export const HeadingReveal = ({
  children,
  className = ""
}: {
  children: ReactNode;
  className?: string;
}) => {
  const reduced = useReducedMotion();
  if (reduced) return <span className={className}>{children}</span>;

  return (
    <span className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em]">
      <motion.span
        className={`inline-block will-change-transform ${className}`}
        initial={{ y: "95%", opacity: 0 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.5, ease: MOTION.easeSoft }}
      >
        {children}
      </motion.span>
    </span>
  );
};

/**
 * Horizontal divider rule that draws from left to right on scroll entrance.
 */
export const DirectionalRule = ({
  className = "",
  delay = 0
}: {
  className?: string;
  delay?: number;
}) => {
  const reduced = useReducedMotion();
  return (
    <motion.div
      aria-hidden="true"
      initial={reduced ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: MOTION.dur.rule, delay, ease: MOTION.ease }}
      style={{ transformOrigin: "left center" }}
      className={`h-px w-full bg-border ${className}`}
    />
  );
};

/**
 * Subtle scroll-linked hero recession (desktop only; zero scroll hijacking).
 */
export const HeroScrollStage = ({
  children,
  className = ""
}: {
  children: ReactNode;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const active = !reduced && isDesktop;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 34]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.985]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={active ? { y, scale, opacity, transformOrigin: "top left" } : undefined}
        className={active ? "will-change-transform" : undefined}
      >
        {children}
      </motion.div>
    </div>
  );
};

/**
 * Scroll-scrubbed clip-path reveal + subtle scale settle for project previews.
 * Smoothly progresses forward & reverses naturally with scroll position.
 */
export const ScrollMaskFrame = ({
  children,
  className = ""
}: {
  children: ReactNode;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 94%", "start 46%"]
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 180, damping: 32, mass: 0.35 });
  const clipPath = useTransform(
    smooth,
    [0, 1],
    ["inset(6% 0% 0% 0% round 8px)", "inset(0% 0% 0% 0% round 8px)"]
  );
  const scale = useTransform(smooth, [0, 1], [1.03, 1]);
  const opacity = useTransform(smooth, [0, 0.45, 1], [0.45, 0.9, 1]);

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={`overflow-hidden rounded-lg ${className}`}>
      <motion.div
        style={{ clipPath, scale, opacity }}
        className="will-change-[clip-path,transform,opacity]"
      >
        {children}
      </motion.div>
    </div>
  );
};

/**
 * Pointer-only subtle 3D perspective tilt (±2.2° max) + delicate cursor sheen.
 * Triggers zero React re-renders via MotionValues. Disabled on touch/mobile.
 */
export const TiltShowcaseCard = ({
  children,
  className = ""
}: {
  children: ReactNode;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const enabled = !reduced && finePointer && isDesktop;

  const rxRaw = useMotionValue(0);
  const ryRaw = useMotionValue(0);
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const sheenOpacity = useMotionValue(0);

  const rotateX = useSpring(rxRaw, MOTION.springTilt);
  const rotateY = useSpring(ryRaw, MOTION.springTilt);
  const sheenBg = useMotionTemplate`radial-gradient(420px circle at ${gx}% ${gy}%, rgba(96, 165, 250, 0.09), transparent 65%)`;

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rxRaw.set((0.5 - py) * 3.6);
    ryRaw.set((px - 0.5) * 4.4);
    gx.set(px * 100);
    gy.set(py * 100);
    sheenOpacity.set(1);
  };

  const handleLeave = () => {
    rxRaw.set(0);
    ryRaw.set(0);
    sheenOpacity.set(0);
  };

  return (
    <div style={enabled ? { perspective: 1100 } : undefined} className={className}>
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={enabled ? { rotateX, rotateY, transformStyle: "preserve-3d" } : undefined}
        className="relative overflow-hidden rounded-lg will-change-transform"
      >
        {children}
        {enabled && (
          <motion.div
            aria-hidden="true"
            style={{ background: sheenBg, opacity: sheenOpacity }}
            transition={{ duration: MOTION.dur.ui }}
            className="pointer-events-none absolute inset-0 rounded-lg"
          />
        )}
      </motion.div>
    </div>
  );
};

/**
 * Scroll-synchronized vertical timeline rail (draws forward & back with scroll).
 */
export const ScrollTimelineRail = ({
  children,
  className = ""
}: {
  children: ReactNode;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 82%", "end 58%"]
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 200, damping: 32 });

  return (
    <div ref={ref} className={`relative pl-5 ${className}`}>
      <div
        aria-hidden="true"
        className="absolute bottom-2 left-[3px] top-2 w-px bg-border"
      />
      <motion.div
        aria-hidden="true"
        style={{
          scaleY: reduced ? 1 : scaleY,
          transformOrigin: "top center"
        }}
        className="absolute bottom-2 left-[3px] top-2 w-px bg-accent"
      />
      {children}
    </div>
  );
};

/**
 * Subtle pointer-only magnetic wrapper (max ±4px displacement).
 */
export const Magnetic = ({
  children,
  strength = 0.16,
  className = ""
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const enabled = !reduced && finePointer;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, MOTION.springMagnetic);
  const y = useSpring(rawY, MOTION.springMagnetic);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = Math.max(-22, Math.min(22, e.clientX - (rect.left + rect.width / 2)));
    const dy = Math.max(-16, Math.min(16, e.clientY - (rect.top + rect.height / 2)));
    rawX.set(dx * strength);
    rawY.set(dy * strength);
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={enabled ? { x, y } : undefined}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.div>
  );
};
