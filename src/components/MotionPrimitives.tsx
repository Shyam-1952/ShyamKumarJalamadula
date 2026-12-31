import { animate, useInView, useReducedMotion, type Variants } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04
    }
  }
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: EASE_OUT
    }
  }
};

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
      duration: 0.9,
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
