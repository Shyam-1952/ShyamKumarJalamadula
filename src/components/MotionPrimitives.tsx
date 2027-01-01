import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants
} from "framer-motion";
import { useRef, type MouseEvent, type ReactNode } from "react";

/**
 * Shared Motion System — Calibrated Deceleration & Spring Physics
 * Micro-interactions: 150–250ms | Reveals: 450–650ms | Hero: ~850ms
 * Compositor-friendly (transform, opacity, clip-path) only.
 */
export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const SPRING_INDICATOR = {
  type: "spring" as const,
  stiffness: 420,
  damping: 34,
  mass: 0.7
};

export const SPRING_TACTILE = {
  type: "spring" as const,
  stiffness: 460,
  damping: 28
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE_OUT }
  }
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.055,
      delayChildren: 0.04
    }
  }
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.46, ease: EASE_OUT }
  }
};

/**
 * Baseline text reveal with overflow mask (zero layout shift).
 */
export const MaskedText = ({
  children,
  delay = 0,
  immediate = false,
  className = ""
}: {
  children: ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}) => {
  const reduced = useReducedMotion();
  if (reduced) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  return (
    <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
      <motion.span
        className={`block will-change-transform ${className}`}
        initial={{ y: immediate ? "68%" : "100%", opacity: immediate ? 0.2 : 0 }}
        {...(immediate
          ? { animate: { y: "0%", opacity: 1 } }
          : {
              whileInView: { y: "0%", opacity: 1 },
              viewport: { once: true, amount: "some" }
            })}
        transition={{ duration: 0.58, delay, ease: EASE_OUT }}
      >
        {children}
      </motion.span>
    </span>
  );
};

/**
 * Elegant inset clip-path reveal for preview frames and diagrams.
 */
export const ClipReveal = ({
  children,
  delay = 0,
  className = ""
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) => {
  const reduced = useReducedMotion();
  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={`will-change-[clip-path,transform,opacity] ${className}`}
      initial={{
        clipPath: "inset(8% 0% 0% 0% round 8px)",
        opacity: 0,
        scale: 0.985
      }}
      whileInView={{
        clipPath: "inset(0% 0% 0% 0% round 8px)",
        opacity: 1,
        scale: 1
      }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.65, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
};

/**
 * Subtle horizontal rule sweep triggered on scroll entrance.
 */
export const RuleDraw = ({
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
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.65, delay, ease: EASE_OUT }}
      style={{ transformOrigin: "left center" }}
      className={`h-px w-full bg-border ${className}`}
    />
  );
};

/**
 * Whisper-subtle pointer-only magnetic wrapper (max ±4px pull).
 * Uses motion values so mouse movement triggers zero React re-renders.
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
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 360, damping: 24, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 360, damping: 24, mass: 0.5 });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduced || !ref.current) return;
    if (typeof window !== "undefined" && !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }
    const rect = ref.current.getBoundingClientRect();
    const dx = Math.max(-24, Math.min(24, e.clientX - (rect.left + rect.width / 2)));
    const dy = Math.max(-18, Math.min(18, e.clientY - (rect.top + rect.height / 2)));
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
      style={reduced ? undefined : { x, y }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.div>
  );
};

/**
 * Subtle vertical scroll parallax (desktop only; automatically static on mobile/reduced motion).
 */
export const SubtleParallax = ({
  children,
  range = 12,
  className = ""
}: {
  children: ReactNode;
  range?: number;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [range, -range]);

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={reduced ? undefined : { y }}
        className="md:will-change-transform max-md:!transform-none"
      >
        {children}
      </motion.div>
    </div>
  );
};
