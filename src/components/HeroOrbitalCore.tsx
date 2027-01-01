import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { BrandIcon } from "./BrandIcons";
import { MOTION } from "./MotionPrimitives";
import { TEN_RINGS } from "./TenRingsIntro";

/**
 * Persistent Hero Visual Identity — Interactive Ten Infrastructure Rings Core.
 * Echoes the opening sequence directly inside the Hero with clickable domain nodes.
 */
export const HeroOrbitalCore = () => {
  const [selectedIdx, setSelectedIdx] = useState(2); // Azure default
  const active = TEN_RINGS[selectedIdx];

  return (
    <div className="relative flex flex-col gap-5 rounded-xl border border-border bg-surface/80 p-5 sm:p-6">
      <div className="flex items-center justify-between gap-2">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
          Ten Infrastructure Rings
        </p>
        <span className="tabular-nums font-mono text-[11px] text-accent">
          {String(selectedIdx + 1).padStart(2, "0")} / 10
        </span>
      </div>

      {/* Concentric interactive orbital SVG */}
      <div className="relative mx-auto aspect-square w-full max-w-[340px]">
        <svg viewBox="0 0 360 360" className="h-full w-full overflow-visible" role="img" aria-label="Interactive orbital map of ten core DevOps infrastructure rings">
          {/* Outer rotating orbital hairlines */}
          <g style={{ transformOrigin: "180px 180px" }} className="animate-orbit-cw">
            <circle
              cx="180"
              cy="180"
              r="150"
              fill="none"
              stroke="var(--accent)"
              strokeOpacity="0.24"
              strokeWidth="1"
              strokeDasharray="6 10"
            />
            <circle
              cx="180"
              cy="180"
              r="122"
              fill="none"
              stroke="var(--border-strong)"
              strokeOpacity="0.6"
              strokeWidth="1"
            />
          </g>

          <g style={{ transformOrigin: "180px 180px" }} className="animate-orbit-ccw">
            <circle
              cx="180"
              cy="180"
              r="94"
              fill="none"
              stroke="var(--violet)"
              strokeOpacity="0.32"
              strokeWidth="1"
              strokeDasharray="12 8"
            />
            <circle
              cx="180"
              cy="180"
              r="66"
              fill="none"
              stroke="var(--positive)"
              strokeOpacity="0.26"
              strokeWidth="1"
            />
          </g>

          {/* Subtle connector from center to selected node */}
          {TEN_RINGS.map((ring, idx) => {
            const angle = (idx / TEN_RINGS.length) * Math.PI * 2 - Math.PI / 2;
            const x = 180 + Math.cos(angle) * 144;
            const y = 180 + Math.sin(angle) * 144;
            const isSelected = idx === selectedIdx;
            if (!isSelected) return null;
            return (
              <motion.line
                key={`line-${ring.id}`}
                x1="180"
                y1="180"
                x2={x}
                y2={y}
                stroke={ring.color}
                strokeOpacity="0.55"
                strokeWidth="1.25"
                strokeDasharray="3 3"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.35, ease: MOTION.ease }}
              />
            );
          })}
        </svg>

        {/* Central active core */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-2xl border border-border-strong bg-bg text-center shadow-lg">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.18, ease: MOTION.ease }}
              className="flex flex-col items-center gap-1.5"
            >
              <BrandIcon name={active.icon} className="h-7 w-7" colored />
              <span className="font-mono text-[10px] font-medium text-fg">
                {active.label}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 10 clickable perimeter ring nodes */}
        {TEN_RINGS.map((ring, idx) => {
          const angle = (idx / TEN_RINGS.length) * Math.PI * 2 - Math.PI / 2;
          const leftPct = 50 + (Math.cos(angle) * 144 / 360) * 100;
          const topPct = 50 + (Math.sin(angle) * 144 / 360) * 100;
          const isSelected = idx === selectedIdx;

          return (
            <button
              key={ring.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              aria-label={`Inspect ring ${idx + 1}: ${ring.label}`}
              aria-pressed={isSelected}
              style={{ left: `${leftPct}%`, top: `${topPct}%` }}
              className={`absolute flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-all duration-200 hover:scale-110 ${
                isSelected
                  ? "border-accent bg-surface-hover shadow-[0_0_16px_rgba(56,189,248,0.28)]"
                  : "border-border bg-bg hover:border-border-strong"
              }`}
            >
              <BrandIcon name={ring.icon} className="h-4 w-4" colored={isSelected} />
            </button>
          );
        })}
      </div>

      {/* Selected ring readout */}
      <div className="min-h-[52px] border-t border-border pt-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: MOTION.ease }}
            className="flex items-center justify-between gap-3"
          >
            <div>
              <p className="font-display text-sm font-semibold text-fg">
                {active.label}
              </p>
              <p className="text-xs text-fg-muted">{active.domain}</p>
            </div>
            <span className="font-mono text-[11px] text-fg-muted">
              Click any node
            </span>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
