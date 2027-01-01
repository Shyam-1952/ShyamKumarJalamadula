import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import {
  skillCategories,
  skillFilters,
  type SkillGroupKey
} from "../data/skills";
import { handleTabKeyDown } from "../utils/tabs";
import { BrandIcon } from "./BrandIcons";
import {
  DirectionalRule,
  HeadingReveal,
  MOTION,
  VIEWPORT_ONCE,
  itemLift
} from "./MotionPrimitives";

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
      className="scroll-mt-14 py-20 sm:py-24"
    >
      <div className="container-page space-y-8">
        <DirectionalRule />

        <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1.5">
            <h2 id="skills-heading" className="text-xl font-semibold text-fg sm:text-2xl">
              <HeadingReveal>Technical skills</HeadingReveal>
            </h2>
            <p className="text-sm text-fg-muted">
              Cloud infrastructure, delivery automation, containers, security, and operations.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="no-print flex flex-wrap gap-5 border-b border-border sm:border-b-0"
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
                  className={`relative pb-2 text-xs font-medium transition-colors duration-200 sm:pb-1 ${
                    active ? "text-fg" : "text-fg-muted hover:text-fg"
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="skills-filter-underline"
                      transition={MOTION.springIndicator}
                      className="absolute inset-x-0 bottom-[-1px] h-[2px] rounded-full bg-accent sm:bottom-[-4px]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          variants={itemLift}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          id="skills-tabpanel"
          role="tabpanel"
          aria-labelledby={`skills-tab-${filter}`}
          className="divide-y divide-border border-y border-border"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((category, rowIdx) => (
              <motion.div
                layout
                key={category.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{
                  duration: 0.28,
                  delay: rowIdx * 0.03,
                  ease: MOTION.ease
                }}
                className="grid gap-3 py-6 lg:grid-cols-12 lg:items-start lg:gap-10"
              >
                <div className="lg:col-span-3">
                  <h3 className="text-sm font-semibold text-fg">
                    {category.name}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-fg-muted">
                    {category.description}
                  </p>
                </div>

                <ul className="flex flex-wrap gap-2 lg:col-span-9">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="tag transition-colors duration-150 hover:border-accent hover:text-fg"
                    >
                      <BrandIcon name={item} className="h-3.5 w-3.5" colored />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
