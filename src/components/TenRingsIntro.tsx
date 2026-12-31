import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { profile } from "../data/profile";
import { BrandMark } from "./Icons";
import { TechIcon } from "./TechIcon";

type TenRingsIntroProps = {
  onComplete: () => void;
};

type OrbitTool = {
  name: string;
  short: string;
  ring: 0 | 1;
  angleOffset: number;
};

const ORBIT_TOOLS: OrbitTool[] = [
  // Outer ring (6 icons)
  { name: "Azure", short: "Azure", ring: 0, angleOffset: 0 },
  { name: "Terraform", short: "Terraform", ring: 0, angleOffset: Math.PI / 3 },
  { name: "Docker", short: "Docker", ring: 0, angleOffset: (2 * Math.PI) / 3 },
  { name: "AKS", short: "AKS", ring: 0, angleOffset: Math.PI },
  { name: "Jenkins", short: "Jenkins", ring: 0, angleOffset: (4 * Math.PI) / 3 },
  { name: "GitHub", short: "GitHub", ring: 0, angleOffset: (5 * Math.PI) / 3 },
  // Inner counter-rotating ring (6 icons)
  { name: "Helm", short: "Helm", ring: 1, angleOffset: Math.PI / 6 },
  { name: "Ansible", short: "Ansible", ring: 1, angleOffset: Math.PI / 2 },
  { name: "Prometheus", short: "Prometheus", ring: 1, angleOffset: (5 * Math.PI) / 6 },
  { name: "Grafana", short: "Grafana", ring: 1, angleOffset: (7 * Math.PI) / 6 },
  { name: "SonarQube", short: "SonarQube", ring: 1, angleOffset: (3 * Math.PI) / 2 },
  { name: "Linux", short: "Linux", ring: 1, angleOffset: (11 * Math.PI) / 6 }
];

const TOTAL_DURATION_MS = 4650;
const CONVERGE_START = 2250;
const BLAST_START = 3450;
const REVEAL_START = 4050;

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const easeInQuart = (t: number) => t * t * t * t;

type Particle = {
  angle: number;
  radius: number;
  speed: number;
  size: number;
  alpha: number;
  tilt: number;
  hue: "cyan" | "ice" | "emerald";
};

export const TenRingsIntro = ({ onComplete }: TenRingsIntroProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const iconRefs = useRef<(HTMLDivElement | null)[]>([]);
  const coreRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const finishedRef = useRef(false);
  const exitTimerRef = useRef<number | null>(null);
  const [exiting, setExiting] = useState(false);

  const finishIntro = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    try {
      window.sessionStorage.setItem("portfolio-intro-seen", "1");
    } catch {
      // Ignore storage errors in restricted contexts.
    }
    setExiting(true);
    exitTimerRef.current = window.setTimeout(onComplete, 480);
  };

  useEffect(() => {
    try {
      window.sessionStorage.setItem("portfolio-intro-seen", "1");
    } catch {
      // Ignore storage errors in restricted contexts.
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") finishIntro();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const isMobile = width < 640;
    const particleCount = isMobile ? 54 : 110;
    const particles: Particle[] = Array.from({ length: particleCount }, (_, i) => ({
      angle: Math.random() * Math.PI * 2,
      radius: 0.45 + Math.random() * 0.95,
      speed: (0.45 + Math.random() * 1.1) * (i % 2 === 0 ? 1 : -1),
      size: 1.1 + Math.random() * 2.2,
      alpha: 0.35 + Math.random() * 0.6,
      tilt: (Math.random() - 0.5) * 0.9,
      hue: i % 9 === 0 ? "emerald" : i % 3 === 0 ? "ice" : "cyan"
    }));

    const startTime = performance.now();
    let rafId = 0;

    const project3D = (
      angle: number,
      radius: number,
      tiltX: number,
      tiltZ: number,
      cx: number,
      cy: number
    ) => {
      // Base circle on XY plane, tilted in X (depth foreshortening) and rolled in Z
      const x0 = Math.cos(angle) * radius;
      const y0 = Math.sin(angle) * radius;
      const z0 = 0;

      // Tilt around X axis
      const y1 = y0 * Math.cos(tiltX) - z0 * Math.sin(tiltX);
      const z1 = y0 * Math.sin(tiltX) + z0 * Math.cos(tiltX);

      // Roll around Z axis
      const x2 = x0 * Math.cos(tiltZ) - y1 * Math.sin(tiltZ);
      const y2 = x0 * Math.sin(tiltZ) + y1 * Math.cos(tiltZ);

      const fov = 720;
      const scale = fov / (fov + z1 + 120);
      return {
        x: cx + x2 * scale,
        y: cy + y2 * scale,
        z: z1,
        scale
      };
    };

    const drawEnergyRing = (
      cx: number,
      cy: number,
      radius: number,
      tiltX: number,
      tiltZ: number,
      glowAlpha: number,
      phase: number,
      color: string,
      dashArc: boolean
    ) => {
      const segments = 96;
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i <= segments; i++) {
        const a = (i / segments) * Math.PI * 2;
        const p = project3D(a, radius, tiltX, tiltZ, cx, cy);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.closePath();
      ctx.strokeStyle = color;
      ctx.globalAlpha = glowAlpha * 0.28;
      ctx.lineWidth = isMobile ? 6 : 9;
      ctx.shadowColor = color;
      ctx.shadowBlur = isMobile ? 16 : 26;
      ctx.stroke();

      ctx.globalAlpha = glowAlpha * 0.92;
      ctx.lineWidth = isMobile ? 1.4 : 1.9;
      ctx.shadowBlur = 10;
      ctx.stroke();

      // Luminous traveling energy pulse arc along the ring (Ten Rings energy effect)
      if (dashArc) {
        for (let arcIdx = 0; arcIdx < 2; arcIdx++) {
          const arcStart = phase + arcIdx * Math.PI;
          const arcLen = Math.PI * 0.42;
          ctx.beginPath();
          for (let i = 0; i <= 24; i++) {
            const a = arcStart + (i / 24) * arcLen;
            const p = project3D(a, radius, tiltX, tiltZ, cx, cy);
            if (i === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          }
          ctx.strokeStyle = "#e0f2fe";
          ctx.globalAlpha = glowAlpha;
          ctx.lineWidth = isMobile ? 2.6 : 3.4;
          ctx.shadowColor = "#38bdf8";
          ctx.shadowBlur = 22;
          ctx.stroke();
        }
      }
      ctx.restore();
    };

    const tick = (now: number) => {
      if (finishedRef.current) return;

      const elapsed = now - startTime;
      const cx = width / 2;
      const cy = height / 2;
      const baseR = Math.min(width, height) * (isMobile ? 0.34 : 0.31);

      const awakeT = easeOutCubic(clamp01(elapsed / 850));
      const assembleT = easeOutCubic(clamp01((elapsed - 250) / 900));
      const convergeT = easeInOutCubic(
        clamp01((elapsed - CONVERGE_START) / (BLAST_START - CONVERGE_START))
      );
      const blastT = easeOutCubic(
        clamp01((elapsed - BLAST_START) / (REVEAL_START - BLAST_START))
      );
      const revealT = easeOutCubic(
        clamp01((elapsed - REVEAL_START) / (TOTAL_DURATION_MS - REVEAL_START))
      );

      // Clear with deep cinematic obsidian
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = `rgba(3, 6, 12, ${1 - revealT * 0.85})`;
      ctx.fillRect(0, 0, width, height);

      // Central ambient energy bloom
      const bloomRadius =
        baseR * (0.65 + awakeT * 0.55 + convergeT * 0.35 + blastT * 3.2);
      const bloomAlpha =
        (0.14 + awakeT * 0.14 + convergeT * 0.28 + blastT * 0.45) *
        (1 - revealT * 0.9);
      const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, bloomRadius);
      grad.addColorStop(0, `rgba(224, 242, 254, ${Math.min(0.85, bloomAlpha * 1.4)})`);
      grad.addColorStop(0.28, `rgba(56, 189, 248, ${bloomAlpha})`);
      grad.addColorStop(0.62, `rgba(14, 165, 233, ${bloomAlpha * 0.28})`);
      grad.addColorStop(1, "rgba(3, 6, 12, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Rotational speed ramps dramatically into convergence
      const speedRamp = 0.00055 + easeInQuart(convergeT) * 0.0028;
      const phaseOuter = elapsed * speedRamp;
      const phaseInner = -elapsed * (speedRamp * 1.25);

      // Tilts align smoothly into a flat circular Ten-Rings formation right before blast
      const align = 1 - convergeT;
      const outerTiltX = 1.05 * align + 0.16 * (1 - align);
      const outerTiltZ = -0.32 * align;
      const innerTiltX = -1.08 * align - 0.12 * (1 - align);
      const innerTiltZ = 0.36 * align;
      const midTiltX = 0.72 * align;
      const midTiltZ = 0.85 * align;

      const ringShrink = 1 - convergeT * 0.24 + blastT * 2.8;
      const outerR = baseR * ringShrink * (0.35 + assembleT * 0.65);
      const midR = baseR * 0.82 * ringShrink * (0.35 + assembleT * 0.65);
      const innerR = baseR * 0.62 * ringShrink * (0.35 + assembleT * 0.65);

      const ringAlpha = awakeT * (1 - revealT);

      // Subtle back-layer energy rings
      drawEnergyRing(cx, cy, midR, midTiltX, midTiltZ, ringAlpha * 0.55, phaseOuter * 1.3, "#34d399", false);
      drawEnergyRing(cx, cy, outerR, outerTiltX, outerTiltZ, ringAlpha * 0.95, phaseOuter, "#38bdf8", true);
      drawEnergyRing(cx, cy, innerR, innerTiltX, innerTiltZ, ringAlpha * 0.85, phaseInner, "#7dd3fc", true);

      // Shockwave expansion rings during blast phase
      if (blastT > 0) {
        for (let s = 0; s < 3; s++) {
          const local = clamp01((blastT - s * 0.14) / 0.86);
          if (local <= 0) continue;
          const sr = baseR * (0.25 + easeOutCubic(local) * 4.4);
          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, sr, 0, Math.PI * 2);
          ctx.strokeStyle = s === 0 ? "#e0f2fe" : s === 1 ? "#38bdf8" : "#34d399";
          ctx.globalAlpha = (1 - local) * (s === 0 ? 0.9 : 0.6);
          ctx.lineWidth = (1 - local) * (s === 0 ? 12 : 5) + 1;
          ctx.shadowColor = "#38bdf8";
          ctx.shadowBlur = 32;
          ctx.stroke();
          ctx.restore();
        }
      }

      // Orbiting & converging energy particles
      const tSec = elapsed * 0.001;
      for (const p of particles) {
        const currentAngle = p.angle + tSec * p.speed * (1 + convergeT * 2.4);
        const radScale = p.radius * (1 - convergeT * 0.42 + blastT * 3.1);
        const pr = baseR * radScale * (0.4 + assembleT * 0.6);
        const pos = project3D(
          currentAngle,
          pr,
          p.tilt * align,
          p.tilt * 0.5 * align,
          cx,
          cy
        );
        const pAlpha = p.alpha * awakeT * (1 - blastT * 0.75) * (1 - revealT);
        if (pAlpha <= 0.01) continue;

        ctx.save();
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, p.size * pos.scale * (1 + blastT * 0.8), 0, Math.PI * 2);
        ctx.fillStyle =
          p.hue === "emerald"
            ? "#34d399"
            : p.hue === "ice"
              ? "#e0f2fe"
              : "#38bdf8";
        ctx.globalAlpha = pAlpha;
        ctx.shadowColor = p.hue === "emerald" ? "#34d399" : "#38bdf8";
        ctx.shadowBlur = 12;
        ctx.fill();
        ctx.restore();
      }

      // Soft cinematic flash right at peak blast
      if (blastT > 0.05) {
        const flashAlpha = Math.sin(clamp01(blastT) * Math.PI) * 0.42;
        const flash = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(width, height) * 0.75);
        flash.addColorStop(0, `rgba(224, 242, 254, ${flashAlpha})`);
        flash.addColorStop(0.45, `rgba(56, 189, 248, ${flashAlpha * 0.45})`);
        flash.addColorStop(1, "rgba(3, 6, 12, 0)");
        ctx.fillStyle = flash;
        ctx.fillRect(0, 0, width, height);
      }

      // Glowing comet motion trails behind each orbiting tool node
      ORBIT_TOOLS.forEach((tool) => {
        const isOuter = tool.ring === 0;
        const dir = isOuter ? 1 : -1;
        const baseAngle = tool.angleOffset + (isOuter ? phaseOuter : phaseInner);
        const radius = isOuter ? outerR : innerR;
        const tiltX = isOuter ? outerTiltX : innerTiltX;
        const tiltZ = isOuter ? outerTiltZ : innerTiltZ;
        const trailLen = 0.24 + convergeT * 0.42;
        const trailFade = awakeT * (1 - clamp01((blastT - 0.1) / 0.5));
        if (trailFade <= 0.01) return;

        ctx.save();
        ctx.beginPath();
        for (let s = 0; s <= 10; s++) {
          const frac = s / 10;
          const a = baseAngle - dir * trailLen * (1 - frac);
          const pt = project3D(a, radius, tiltX, tiltZ, cx, cy);
          if (s === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = isOuter ? "#38bdf8" : "#7dd3fc";
        ctx.globalAlpha = trailFade * (0.45 + convergeT * 0.35);
        ctx.lineWidth = (isMobile ? 2.2 : 3.2) * (1 + convergeT * 0.4);
        ctx.lineCap = "round";
        ctx.shadowColor = "#38bdf8";
        ctx.shadowBlur = 16;
        ctx.stroke();
        ctx.restore();
      });

      // Position recognizable 3D-projected DevOps tool icon nodes
      ORBIT_TOOLS.forEach((tool, idx) => {
        const el = iconRefs.current[idx];
        if (!el) return;
        const isOuter = tool.ring === 0;
        const angle =
          tool.angleOffset + (isOuter ? phaseOuter : phaseInner);
        const radius = isOuter ? outerR : innerR;
        const tiltX = isOuter ? outerTiltX : innerTiltX;
        const tiltZ = isOuter ? outerTiltZ : innerTiltZ;
        const p = project3D(angle, radius, tiltX, tiltZ, cx, cy);

        const iconFadeIn = easeOutCubic(
          clamp01((elapsed - (380 + idx * 55)) / 420)
        );
        const iconFadeOut = 1 - clamp01((blastT - 0.1) / 0.55);
        const depthAlpha = 0.58 + (p.scale - 0.6) * 0.9;
        const opacity = clamp01(iconFadeIn * iconFadeOut * depthAlpha);
        const scale = p.scale * (0.65 + iconFadeIn * 0.35 + blastT * 0.35);

        el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(Math.round(100 - p.z));
      });

      // Central monogram core pulse
      if (coreRef.current) {
        const coreScale =
          (0.65 + awakeT * 0.35) * (1 + convergeT * 0.18 + blastT * 0.85);
        const coreOpacity = awakeT * (1 - clamp01((blastT - 0.25) / 0.55));
        coreRef.current.style.transform = `translate(-50%, -50%) scale(${coreScale.toFixed(3)})`;
        coreRef.current.style.opacity = coreOpacity.toFixed(3);
      }

      // Bottom subtle caption
      if (captionRef.current) {
        const capIn = easeOutCubic(clamp01((elapsed - 650) / 500));
        const capOut = 1 - clamp01((elapsed - (BLAST_START - 200)) / 420);
        captionRef.current.style.opacity = (capIn * capOut).toFixed(3);
      }

      if (elapsed >= TOTAL_DURATION_MS) {
        finishIntro();
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Cinematic DevOps portfolio intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="keep-dark no-print fixed inset-0 z-[100] overflow-hidden bg-[#03060c]"
        >
          {/* High-DPI Canvas: Energy rings, traveling arcs, particles & shockwaves */}
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="absolute inset-0 h-full w-full"
          />

          {/* Central SK reactor core */}
          <div
            ref={coreRef}
            style={{ left: "50%", top: "50%", opacity: 0 }}
            className="pointer-events-none absolute z-[120] flex flex-col items-center gap-3 will-change-transform"
          >
            <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-sky-400/60 bg-[#071122]/90 shadow-[0_0_50px_rgba(56,189,248,0.55),inset_0_0_24px_rgba(56,189,248,0.28)] sm:h-24 sm:w-24">
              <BrandMark className="h-12 w-12 sm:h-14 sm:w-14" />
            </div>
          </div>

          {/* 3D-projected recognizable DevOps tool nodes */}
          <div className="pointer-events-none absolute inset-0">
            {ORBIT_TOOLS.map((tool, idx) => (
              <div
                key={tool.name}
                ref={(el) => {
                  iconRefs.current[idx] = el;
                }}
                style={{ left: 0, top: 0, opacity: 0 }}
                className="absolute will-change-transform"
              >
                <div className="flex flex-col items-center gap-1">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/55 bg-[#061224]/90 text-sky-200 shadow-[0_0_24px_rgba(56,189,248,0.45),inset_0_1px_0_rgba(224,242,254,0.3)] backdrop-blur-sm sm:h-12 sm:w-12">
                    <TechIcon name={tool.name} className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                  <span className="rounded bg-[#03060c]/85 px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-wide text-sky-100 sm:text-[11px]">
                    {tool.short}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Subtle cinematic title caption */}
          <div
            ref={captionRef}
            style={{ opacity: 0 }}
            className="pointer-events-none absolute inset-x-0 bottom-10 z-[150] flex flex-col items-center gap-1.5 px-4 text-center sm:bottom-12"
          >
            <p className="font-mono text-xs font-medium uppercase tracking-[0.28em] text-sky-300">
              {profile.title}
            </p>
            <p className="font-display text-lg font-bold tracking-tight text-slate-50 sm:text-xl">
              {profile.name}
            </p>
          </div>

          {/* Professional Skip Intro control */}
          <button
            type="button"
            onClick={finishIntro}
            className="fixed right-5 top-5 z-[200] inline-flex items-center gap-2 rounded-full border border-sky-400/35 bg-[#071122]/80 px-4 py-2 font-mono text-xs font-medium uppercase tracking-[0.16em] text-sky-100 backdrop-blur-md transition hover:border-sky-300 hover:bg-sky-400/20"
          >
            <span>Skip Intro</span>
            <span aria-hidden="true" className="text-sky-300">
              →
            </span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
