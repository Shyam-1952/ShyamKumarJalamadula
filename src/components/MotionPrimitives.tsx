import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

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
      duration: 0.55,
      ease: EASE_OUT_EXPO
    }
  }
};

/**
 * Editorial masked baseline reveal — zero layout shift, pure transform.
 */
export const BaselineReveal = ({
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
  if (reduced) return <span className={`block ${className}`}>{children}</span>;

  return (
    <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
      <motion.span
        className={`block will-change-transform ${className}`}
        initial={{ y: immediate ? "72%" : "100%", opacity: immediate ? 0.15 : 0 }}
        {...(immediate
          ? { animate: { y: "0%", opacity: 1 } }
          : {
              whileInView: { y: "0%", opacity: 1 },
              viewport: { once: true, amount: "some" }
            })}
        transition={{
          duration: immediate ? 0.72 : 0.65,
          delay,
          ease: EASE_OUT_EXPO
        }}
      >
        {children}
      </motion.span>
    </span>
  );
};

/**
 * Architectural horizontal rule that draws itself from left to right.
 */
export const DrawRule = ({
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
      transition={{ duration: 0.75, delay, ease: EASE_OUT_EXPO }}
      style={{ transformOrigin: "left center", backgroundColor: "var(--rule)" }}
      className={`h-px w-full ${className}`}
    />
  );
};
