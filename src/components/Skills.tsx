import { AnimatePresence, motion } from "framer-motion";
import { useState, type ReactNode } from "react";
import {
  skillCategories,
  skillFilters,
  type SkillDomain,
  type SkillGroupKey
} from "../data/skills";
import { handleTabKeyDown } from "../utils/tabs";
import {
  IconCloud,
  IconContainer,
  IconGitBranch,
  IconLayers,
  IconShield,
  IconTerminal
} from "./Icons";
import { Section } from "./Section";
import { SpotlightCard } from "./SpotlightCard";
import { TechIcon } from "./TechIcon";

const domainIcons: Record<SkillDomain, ReactNode> = {
  cloud: <IconCloud className="h-5 w-5 text-sky-400" />,
  delivery: <IconGitBranch className="h-5 w-5 text-sky-400" />,
  containers: <IconContainer className="h-5 w-5 text-sky-400" />,
  iac: <IconLayers className="h-5 w-5 text-emerald-400" />,
  security: <IconShield className="h-5 w-5 text-emerald-400" />,
  systems: <IconTerminal className="h-5 w-5 text-sky-400" />
};

const SKILL_KEYS = skillFilters.map((f) => f.key);

export const Skills = () => {
  const [filter, setFilter] = useState<SkillGroupKey>("all");

  const visibleCategories =
    filter === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.group === filter);

  return (
    <Section
      id="skills"
      index="01"
      eyebrow="Technical Stack"
      title="Tools I ship production systems with"
      description="Focused across Microsoft Azure, automated delivery pipelines, container orchestration, Infrastructure as Code, and cloud-native observability."
    >
      {/* Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter skills by domain"
        className="flex flex-wrap gap-2"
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
              className={`relative rounded-xl border px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                active
                  ? "border-sky-500/40 text-sky-100"
                  : "border-slate-800 bg-surface/60 text-slate-300 hover:border-slate-700 hover:text-white"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="skills-filter-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-sky-500/15"
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Asymmetrical bento grid (Cloud & Networking spans 2 cols in All Stack view) */}
      <div
        id="skills-tabpanel"
        role="tabpanel"
        aria-labelledby={`skills-tab-${filter}`}
        className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {visibleCategories.map((category) => {
            const isWide = filter === "all" && category.id === "cloud";
            return (
              <motion.article
                layout
                key={category.id}
                initial={{ opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.97 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className={isWide ? "md:col-span-2 lg:col-span-2" : ""}
              >
                <SpotlightCard className="card-surface-interactive top-accent-line group flex h-full flex-col gap-5 p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-2.5">
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-sky-500/25 bg-sky-500/10 transition-transform duration-300 group-hover:scale-105 group-hover:border-sky-400/50">
                        {domainIcons[category.id]}
                      </div>
                      <h3 className="font-display text-lg font-bold text-slate-50 sm:text-xl">
                        {category.name}
                      </h3>
                      <p className="max-w-lg text-sm leading-relaxed text-slate-400">
                        {category.description}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-slate-700/80 bg-slate-900/80 px-2.5 py-0.5 font-mono text-xs text-slate-300">
                      {category.items.length}
                    </span>
                  </div>
                  <div className="mt-auto flex flex-wrap gap-2">
                    {category.items.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/70 bg-slate-900/80 px-2.5 py-1 font-mono text-xs text-slate-200 transition-colors hover:border-sky-500/40"
                      >
                        <TechIcon name={item} className="h-3.5 w-3.5 text-sky-400" />
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </div>
    </Section>
  );
};
