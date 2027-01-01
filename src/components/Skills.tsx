import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import {
  skillCategories,
  skillFilters,
  type SkillGroupKey
} from "../data/skills";
import { handleTabKeyDown } from "../utils/tabs";
import { EASE_EDITORIAL } from "./MotionPrimitives";
import { Section } from "./Section";

const SKILL_KEYS = skillFilters.map((f) => f.key);

export const Skills = () => {
  const [filter, setFilter] = useState<SkillGroupKey>("all");

  const visibleCategories =
    filter === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.group === filter);

  const gridColsClass =
    visibleCategories.length <= 2
      ? "grid gap-5 md:grid-cols-2"
      : "grid gap-5 md:grid-cols-2 lg:grid-cols-3";

  return (
    <Section
      id="skills"
      index="02"
      eyebrow="Technical Stack"
      title="Tools used in day-to-day delivery"
      description="Organized across Azure infrastructure, IaC, CI/CD delivery, container orchestration, security scanning, and operations."
    >
      <div className="space-y-8">
        {/* Filter tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by domain"
          className="no-print flex flex-wrap gap-2"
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
                className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors sm:text-[13px] ${
                  active
                    ? "border-accent bg-surface-elevated text-accent"
                    : "border-hairline bg-surface text-ink-secondary hover:border-hairline-strong hover:text-ink"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Balanced responsive grid — adapts to 2 columns when filtered so no orphan slot appears */}
        <div
          id="skills-tabpanel"
          role="tabpanel"
          aria-labelledby={`skills-tab-${filter}`}
          className={gridColsClass}
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, idx) => (
              <motion.article
                layout
                key={category.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{
                  duration: 0.24,
                  delay: idx * 0.025,
                  ease: EASE_EDITORIAL
                }}
                className="panel-interactive flex h-full flex-col gap-5 rounded-2xl p-6"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <div className="space-y-1.5">
                    <h3 className="font-display text-lg font-bold text-ink">
                      {category.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-muted">
                      {category.description}
                    </p>
                  </div>
                  <span className="tabular-nums shrink-0 font-mono text-xs text-ink-muted">
                    {String(category.items.length).padStart(2, "0")}
                  </span>
                </div>

                <ul className="mt-auto flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <li key={item} className="tag-chip">
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
};
