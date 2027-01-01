import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE_EDITORIAL } from "./MotionPrimitives";

type SectionProps = {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  children: ReactNode;
};

export const Section = ({
  id,
  index,
  eyebrow,
  title,
  description,
  children
}: SectionProps) => (
  <section
    id={id}
    aria-labelledby={`${id}-heading`}
    className="scroll-mt-20 py-16 sm:py-20 lg:py-24"
  >
    <div className="space-y-10 sm:space-y-12">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
        className="grid gap-4 border-b border-hairline pb-7 lg:grid-cols-12 lg:items-end"
      >
        <div className="space-y-2.5 lg:col-span-7">
          <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
            <span className="tabular-nums text-accent">{index}</span>
            <span aria-hidden="true">/</span>
            <span>{eyebrow}</span>
          </p>
          <h2
            id={`${id}-heading`}
            className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-[2.125rem] lg:leading-[1.15]"
          >
            {title}
          </h2>
        </div>

        {description && (
          <p className="max-w-[52ch] text-sm leading-relaxed text-ink-secondary lg:col-span-5 lg:justify-self-end lg:text-right sm:text-[15px]">
            {description}
          </p>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.45, delay: 0.05, ease: EASE_EDITORIAL }}
      >
        {children}
      </motion.div>
    </div>
  </section>
);
