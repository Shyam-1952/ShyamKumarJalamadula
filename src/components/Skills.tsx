import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import {
  skillCategories,
  skillFilters,
  type SkillGroupKey
} from "../data/skills";
import { handleTabKeyDown } from "../utils/tabs";
import { DrawRule, EASE_OUT_EXPO } from "./MotionPrimitives";

const SKILL_KEYS = skillFilters.map((f) => f.key);

export const Skills = () => {
  const [filter, setFilter] = useState<SkillGroupKey>("all");

  const visible =
    filter === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.group === filter);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-20 bg-canvas py-24 sm:py-28 lg:py-36"
    >
      <div className="editorial-container space-y-12 sm:space-y-16">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="space-y-3 lg:col-span-6">
            <p className="tabular-nums font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              02 — Capabilities
            </p>
            <h2
              id="skills-heading"
              className="font-serif text-[clamp(2.5rem,5vw,4.25rem)] font-normal leading-[1.02] tracking-[-0.02em] text-ink"
            >
              Technical <span className="italic">Index</span>
            </h2>
          </div>

          <div className="space-y-5 lg:col-span-6 lg:justify-self-end lg:text-right">
            <p className="max-w-[46ch] text-sm leading-relaxed text-ink-secondary lg:ml-auto sm:text-[15px]">
              Organized across cloud infrastructure, IaC, delivery automation,
              container orchestration, security scanning, and operations.
            </p>

            {/* Underline filter bar — zero boxy pills */}
            <div
              role="tablist"
              aria-label="Filter capabilities by domain"
              className="no-print flex flex-wrap gap-x-6 gap-y-2 lg:justify-end"
            >
              {skillFilters.map((item) => {
                const active = filter === item.key;
                return (
                  <button
                    key={item.key}
                    id={`skills-tab-${item.key}`}
                    type="button"
                    role="tab"
                    tabIndex={active ? 0 : -1}
                    aria-selected={active}
                    aria-controls="skills-tabpanel"
                    onClick={() => setFilter(item.key)}
                    onKeyDown={(e) =>
                      handleTabKeyDown(e, SKILL_KEYS, item.key, setFilter, "skills-tab")
                    }
                    className={`relative pb-1.5 text-xs font-medium tracking-[-0.005em] transition-colors sm:text-[13px] ${
                      active ? "text-ink" : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {item.label}
                    {active && (
                      <motion.span
                        layoutId="skills-filter-rule"
                        transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                        className="absolute inset-x-0 bottom-0 h-[1.5px] bg-accent"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <DrawRule />

        {/* Swiss Technical Catalog Matrix — full-width hairline rows, zero card soup */}
        <div
          id="skills-tabpanel"
          role="tabpanel"
          aria-labelledby={`skills-tab-${filter}`}
          className="divide-y divide-rule rule-b"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((category, idx) => (
              <motion.article
                layout
                key={category.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3, delay: idx * 0.03, ease: EASE_OUT_EXPO }}
                className="group grid gap-5 py-8 transition-colors hover:bg-canvas-alt/60 md:grid-cols-12 md:items-start md:gap-8 md:px-3"
              >
                <div className="flex items-baseline gap-4 md:col-span-4">
                  <span className="tabular-nums font-mono text-xs text-ink-muted transition-colors group-hover:text-accent">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div className="space-y-1">
                    <h3 className="font-serif text-2xl leading-tight text-ink sm:text-[1.75rem]">
                      {category.name}
                    </h3>
                    <p className="text-xs leading-relaxed text-ink-muted">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div className="pl-8 md:col-span-7 md:pl-0 md:pt-1.5">
                  <p className="text-[15px] leading-[1.9] text-ink-secondary">
                    {category.items.map((item, i) => (
                      <span key={item} className="inline">
                        <span className="text-ink transition-colors group-hover:text-ink">
                          {item}
                        </span>
                        {i < category.items.length - 1 && (
                          <span
                            aria-hidden="true"
                            className="mx-2.5 text-ink-muted"
                          >
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </p>
                </div>

                <div className="hidden text-right md:col-span-1 md:block md:pt-2">
                  <span className="tabular-nums font-mono text-xs text-ink-muted">
                    ({String(category.items.length).padStart(2, "0")})
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
