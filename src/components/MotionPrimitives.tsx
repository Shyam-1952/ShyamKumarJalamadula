import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants
} from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const SPRING_UI = {
  type: "spring" as const,
  stiffness: 340,
  damping: 30
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.065,
      delayChildren: 0.05
    }
  }
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: EASE_OUT
    }
  }
};

type MaskLineProps = {
  children: ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
};

/**
 * Editorial masked baseline reveal (zero layout shift, pure transform).
 */
export const MaskLine = ({
  children,
  delay = 0,
  immediate = false,
  className = ""
}: MaskLineProps) => {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  return (
    <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
      <motion.span
        className={`block will-change-transform ${className}`}
        initial={{ y: immediate ? "65%" : "100%", opacity: immediate ? 0.35 : 0 }}
        {...(immediate
          ? { animate: { y: "0%", opacity: 1 } }
          : {
              whileInView: { y: "0%", opacity: 1 },
              viewport: { once: true, amount: "some" }
            })}
        transition={{
          duration: immediate ? 0.62 : 0.58,
          delay,
          ease: EASE_OUT
        }}
      >
        {children}
      </motion.span>
    </span>
  );
};

type ParallaxLayerProps = {
  children: ReactNode;
  offset?: number;
  className?: string;
};

/**
 * Subtle GPU-composited scroll-linked parallax shift.
 * Automatically disables movement under prefers-reduced-motion.
 */
export const ParallaxLayer = ({
  children,
  offset = 32,
  className = ""
}: ParallaxLayerProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={reducedMotion ? undefined : { y }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
};

type SectionDividerProps = {
  className?: string;
};

/**
 * Sleek scroll-triggered horizontal rule sweep between bands.
 */
export const SectionDivider = ({ className = "" }: SectionDividerProps) => (
  <div className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`} aria-hidden="true">
    <motion.div
      initial={{ scaleX: 0, opacity: 0.3 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.75, ease: EASE_OUT }}
      style={{ transformOrigin: "0% 50%" }}
      className="h-px w-full bg-gradient-to-r from-sky-500/40 via-slate-700/50 to-transparent"
    />
  </div>
);

type AnimatedStatProps = {
  value: string;
  className?: string;
};

/**
 * Smoothly counts numeric metrics like "~40%", "20+ hrs", or "2+ yrs"
 * once scrolled into view. Falls back instantly under reduced motion.
 */
export const AnimatedStat = ({ value, className }: AnimatedStatProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const reducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const match = value.match(/^([^0-9]*)(\d+)(.*)$/);
    if (!match || reducedMotion || !inView) {
      setDisplay(value);
      return;
    }

    const [, prefix, numStr, suffix] = match;
    const target = Number(numStr);
    const controls = animate(0, target, {
      duration: 1.0,
      ease: EASE_OUT,
      onUpdate: (latest) => {
        setDisplay(`${prefix}${Math.round(latest)}${suffix}`);
      },
      onComplete: () => {
        setDisplay(value);
      }
    });

    return () => controls.stop();
  }, [value, inView, reducedMotion]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
};
