import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE_OUT, MaskLine } from "./MotionPrimitives";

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
    className="scroll-mt-24 py-16 sm:py-20 lg:py-24"
  >
    <div className="space-y-8 sm:space-y-10">
      <div className="max-w-2xl space-y-3.5">
        <motion.p
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-sky-400"
        >
          <span className="text-slate-400">{index}</span>
          <span aria-hidden="true" className="text-slate-500">
            /
          </span>
          <span>{eyebrow}</span>
        </motion.p>

        <h2
          id={`${id}-heading`}
          className="font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl lg:text-4xl"
        >
          <MaskLine delay={0.05}>{title}</MaskLine>
        </h2>

        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6, delay: 0.12, ease: EASE_OUT }}
          style={{ transformOrigin: "0% 50%" }}
          className="h-[2px] w-14 rounded-full bg-gradient-to-r from-sky-400 to-emerald-400"
        />

        {description && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5, delay: 0.14, ease: EASE_OUT }}
            className="text-sm leading-relaxed text-slate-300 sm:text-base"
          >
            {description}
          </motion.p>
        )}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT }}
        className="space-y-8"
      >
        {children}
      </motion.div>
    </div>
  </section>
);
