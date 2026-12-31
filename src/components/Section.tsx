import { motion } from "framer-motion";
import type { ReactNode } from "react";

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
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-8 sm:space-y-10"
    >
      <div className="max-w-2xl space-y-3">
        <p className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-sky-400">
          <span className="text-slate-400">{index}</span>
          <span aria-hidden="true" className="text-slate-500">
            /
          </span>
          <span>{eyebrow}</span>
        </p>
        <h2
          id={`${id}-heading`}
          className="font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl lg:text-4xl"
        >
          {title}
        </h2>
        {description && (
          <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
            {description}
          </p>
        )}
      </div>
      {children}
    </motion.div>
  </section>
);
