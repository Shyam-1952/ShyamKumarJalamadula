import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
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

type QualityTier = {
  particles: number;
  ringSegments: number;
  arcSegments: number;
  trailSegments: number;
  maxDpr: number;
  isMobile: boolean;
};

type ParticleArrays = {
  angle: Float32Array;
  radius: Float32Array;
  speed: Float32Array;
  size: Float32Array;
  alpha: Float32Array;
  tilt: Float32Array;
  hue: Uint8Array; // 0=cyan, 1=ice, 2=emerald
};

const ORBIT_TOOLS: readonly OrbitTool[] = [
  // Outer ring (6 recognizable DevOps tools)
  { name: "Azure", short: "Azure", ring: 0, angleOffset: 0 },
  { name: "Terraform", short: "Terraform", ring: 0, angleOffset: Math.PI / 3 },
  { name: "Docker", short: "Docker", ring: 0, angleOffset: (2 * Math.PI) / 3 },
  { name: "AKS", short: "AKS", ring: 0, angleOffset: Math.PI },
  { name: "Jenkins", short: "Jenkins", ring: 0, angleOffset: (4 * Math.PI) / 3 },
  { name: "GitHub", short: "GitHub", ring: 0, angleOffset: (5 * Math.PI) / 3 },
  // Inner counter-rotating ring (6 tools)
  { name: "Helm", short: "Helm", ring: 1, angleOffset: Math.PI / 6 },
  { name: "Ansible", short: "Ansible", ring: 1, angleOffset: Math.PI / 2 },
  { name: "Prometheus", short: "Prometheus", ring: 1, angleOffset: (5 * Math.PI) / 6 },
  { name: "Grafana", short: "Grafana", ring: 1, angleOffset: (7 * Math.PI) / 6 },
  { name: "SonarQube", short: "SonarQube", ring: 1, angleOffset: (3 * Math.PI) / 2 },
  { name: "Linux", short: "Linux", ring: 1, angleOffset: (11 * Math.PI) / 6 }
];

const TOTAL_DURATION_MS = 4550;
const CONVERGE_START = 2200;
const BLAST_START = 3400;
const REVEAL_START = 3980;
const EXIT_MS = 460;
const FOV = 720;

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeOutCubic = (t: number) => {
  const u = 1 - t;
  return 1 - u * u * u;
};
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const easeInQuart = (t: number) => {
  const t2 = t * t;
  return t2 * t2;
};

const detectQualityTier = (width: number): QualityTier => {
  const isMobile = width < 640;
  const cores =
    typeof navigator !== "undefined" ? navigator.hardwareConcurrency || 4 : 4;
  const memory =
    typeof navigator !== "undefined"
      ? (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8
      : 8;

  if (isMobile || cores <= 4 || memory <= 4) {
    return {
      particles: isMobile ? 38 : 52,
      ringSegments: 48,
      arcSegments: 14,
      trailSegments: 7,
      maxDpr: isMobile ? 1.25 : 1.5,
      isMobile
    };
  }
  if (cores >= 8 && memory >= 8) {
    return {
      particles: 96,
      ringSegments: 80,
      arcSegments: 20,
      trailSegments: 10,
      maxDpr: 2,
      isMobile: false
    };
  }
  return {
    particles: 68,
    ringSegments: 64,
    arcSegments: 16,
    trailSegments: 8,
    maxDpr: 1.5,
    isMobile: false
  };
};

/**
 * Pre-renders a soft optical glow sprite onto an offscreen canvas ONCE.
 * Drawing sprites via drawImage is 20–50× faster than per-frame shadowBlur.
 */
const createGlowSprite = (
  size: number,
  coreColor: string,
  midColor: string,
  outerColor: string
): HTMLCanvasElement => {
  const off = document.createElement("canvas");
  off.width = size;
  off.height = size;
  const gctx = off.getContext("2d");
  if (!gctx) return off;

  const r = size / 2;
  const grad = gctx.createRadialGradient(r, r, 0, r, r, r);
  grad.addColorStop(0, coreColor);
  grad.addColorStop(0.24, midColor);
  grad.addColorStop(0.55, outerColor);
  grad.addColorStop(1, "rgba(0, 0, 0, 0)");
  gctx.fillStyle = grad;
  gctx.fillRect(0, 0, size, size);
  return off;
};

export const TenRingsIntro = ({ onComplete }: TenRingsIntroProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const iconRefs = useRef<(HTMLDivElement | null)[]>([]);
  const coreRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const finishedRef = useRef(false);
  const exitTimerRef = useRef<number | null>(null);
  const [exiting, setExiting] = useState(false);

  const finishIntro = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    try {
      window.sessionStorage.setItem("portfolio-intro-seen", "1");
    } catch {
      // Ignore storage errors in restricted browsing contexts.
    }
    setExiting(true);
    exitTimerRef.current = window.setTimeout(onComplete, EXIT_MS);
  }, [onComplete]);

  useEffect(() => {
    try {
      window.sessionStorage.setItem("portfolio-intro-seen", "1");
    } catch {
      // Ignore storage errors.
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
  }, [finishIntro]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const tier = detectQualityTier(width);
    const { ringSegments, arcSegments, trailSegments, isMobile } = tier;
    let activeParticles = tier.particles;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, tier.maxDpr);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let resizeTimer: number | null = null;
    const onResize = () => {
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 100);
    };
    window.addEventListener("resize", onResize, { passive: true });

    // Pre-rendered optical sprites (ZERO per-frame shadowBlur or createRadialGradient!)
    const bloomSprite = createGlowSprite(
      256,
      "rgba(224, 242, 254, 0.95)",
      "rgba(56, 189, 248, 0.55)",
      "rgba(14, 165, 233, 0.14)"
    );
    const particleSprites = [
      createGlowSprite(32, "rgba(224,242,254,1)", "rgba(56,189,248,0.85)", "rgba(14,165,233,0.18)"), // cyan
      createGlowSprite(32, "rgba(255,255,255,1)", "rgba(186,230,253,0.9)", "rgba(56,189,248,0.15)"), // ice
      createGlowSprite(32, "rgba(209,250,229,1)", "rgba(52,211,153,0.85)", "rgba(16,185,129,0.16)") // emerald
    ];

    // Structure-of-Arrays typed buffers for cache-friendly, zero-GC particle updates
    const pData: ParticleArrays = {
      angle: new Float32Array(tier.particles),
      radius: new Float32Array(tier.particles),
      speed: new Float32Array(tier.particles),
      size: new Float32Array(tier.particles),
      alpha: new Float32Array(tier.particles),
      tilt: new Float32Array(tier.particles),
      hue: new Uint8Array(tier.particles)
    };
    for (let i = 0; i < tier.particles; i++) {
      pData.angle[i] = Math.random() * Math.PI * 2;
      pData.radius[i] = 0.45 + Math.random() * 0.92;
      pData.speed[i] = (0.45 + Math.random() * 1.05) * (i % 2 === 0 ? 1 : -1);
      pData.size[i] = 8 + Math.random() * 14;
      pData.alpha[i] = 0.4 + Math.random() * 0.55;
      pData.tilt[i] = (Math.random() - 0.5) * 0.9;
      pData.hue[i] = i % 9 === 0 ? 2 : i % 3 === 0 ? 1 : 0;
    }

    // Pre-allocated ring vertex buffer (x, y pairs) so multi-pass additive strokes share 1 projection
    const ringX = new Float32Array(ringSegments + 1);
    const ringY = new Float32Array(ringSegments + 1);
    const cosTable = new Float32Array(ringSegments + 1);
    const sinTable = new Float32Array(ringSegments + 1);
    for (let i = 0; i <= ringSegments; i++) {
      const a = (i / ringSegments) * Math.PI * 2;
      cosTable[i] = Math.cos(a);
      sinTable[i] = Math.sin(a);
    }

    // Reusable projection output struct (zero object allocation per frame)
    let projX = 0;
    let projY = 0;
    let projZ = 0;
    let projScale = 1;

    const projectUnit = (
      ca: number,
      sa: number,
      radius: number,
      cosTiltX: number,
      sinTiltX: number,
      cosTiltZ: number,
      sinTiltZ: number,
      cx: number,
      cy: number
    ) => {
      const x0 = ca * radius;
      const y0 = sa * radius;
      const y1 = y0 * cosTiltX;
      const z1 = y0 * sinTiltX;
      const x2 = x0 * cosTiltZ - y1 * sinTiltZ;
      const y2 = x0 * sinTiltZ + y1 * cosTiltZ;
      const sc = FOV / (FOV + z1 + 120);
      projX = cx + x2 * sc;
      projY = cy + y2 * sc;
      projZ = z1;
      projScale = sc;
    };

    const drawRingAdditive = (
      cx: number,
      cy: number,
      radius: number,
      tiltX: number,
      tiltZ: number,
      alpha: number,
      phase: number,
      outerColor: string,
      coreColor: string,
      withArcs: boolean
    ) => {
      const cosX = Math.cos(tiltX);
      const sinX = Math.sin(tiltX);
      const cosZ = Math.cos(tiltZ);
      const sinZ = Math.sin(tiltZ);

      // Compute ring projection ONCE into typed arrays
      for (let i = 0; i <= ringSegments; i++) {
        projectUnit(
          cosTable[i],
          sinTable[i],
          radius,
          cosX,
          sinX,
          cosZ,
          sinZ,
          cx,
          cy
        );
        ringX[i] = projX;
        ringY[i] = projY;
      }

      // Build ring path helper
      const tracePath = () => {
        ctx.beginPath();
        ctx.moveTo(ringX[0], ringY[0]);
        for (let i = 1; i <= ringSegments; i++) {
          ctx.lineTo(ringX[i], ringY[i]);
        }
        ctx.closePath();
      };

      // Pass 1: Wide soft additive glow (no CPU shadowBlur!)
      tracePath();
      ctx.strokeStyle = outerColor;
      ctx.globalAlpha = alpha * 0.22;
      ctx.lineWidth = isMobile ? 9 : 13;
      ctx.stroke();

      // Pass 2: Focused mid-bloom
      ctx.globalAlpha = alpha * 0.42;
      ctx.lineWidth = isMobile ? 3.8 : 5.2;
      ctx.stroke();

      // Pass 3: Crisp luminous filament core
      ctx.strokeStyle = coreColor;
      ctx.globalAlpha = alpha * 0.92;
      ctx.lineWidth = isMobile ? 1.2 : 1.6;
      ctx.stroke();

      // Traveling plasma energy arcs (Ten Rings surge effect)
      if (withArcs) {
        const arcLen = Math.PI * 0.42;
        for (let arcIdx = 0; arcIdx < 2; arcIdx++) {
          const arcStart = phase + arcIdx * Math.PI;
          ctx.beginPath();
          for (let i = 0; i <= arcSegments; i++) {
            const a = arcStart + (i / arcSegments) * arcLen;
            projectUnit(
              Math.cos(a),
              Math.sin(a),
              radius,
              cosX,
              sinX,
              cosZ,
              sinZ,
              cx,
              cy
            );
            if (i === 0) ctx.moveTo(projX, projY);
            else ctx.lineTo(projX, projY);
          }
          ctx.strokeStyle = "#38bdf8";
          ctx.globalAlpha = alpha * 0.45;
          ctx.lineWidth = isMobile ? 6.5 : 8.5;
          ctx.stroke();

          ctx.strokeStyle = "#e0f2fe";
          ctx.globalAlpha = alpha;
          ctx.lineWidth = isMobile ? 2.1 : 2.7;
          ctx.stroke();
        }
      }
    };

    // Track last DOM values to avoid redundant style/layer writes
    const prevZ = new Int16Array(ORBIT_TOOLS.length).fill(-999);
    const startTime = performance.now();
    let lastFrameTime = startTime;
    let slowFrameSum = 0;
    let slowFrameCount = 0;
    let downshifted = false;
    let rafId = 0;

    // Pause cleanly if browser tab is hidden (prevents wasted CPU/battery)
    const onVisibility = () => {
      if (document.hidden) finishIntro();
    };
    document.addEventListener("visibilitychange", onVisibility);

    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    const tick = (now: number) => {
      if (finishedRef.current) return;

      // Adaptive runtime downshift if device struggles during opening frames
      const dt = now - lastFrameTime;
      lastFrameTime = now;
      if (!downshifted && dt > 0 && dt < 200 && slowFrameCount < 18) {
        slowFrameSum += dt;
        slowFrameCount++;
        if (slowFrameCount === 18 && slowFrameSum / 18 > 22) {
          activeParticles = Math.max(24, Math.floor(activeParticles * 0.55));
          downshifted = true;
        }
      }

      const elapsed = now - startTime;
      const cx = width * 0.5;
      const cy = height * 0.5;
      const baseR = Math.min(width, height) * (isMobile ? 0.34 : 0.31);

      const awakeT = easeOutCubic(clamp01(elapsed / 820));
      const assembleT = easeOutCubic(clamp01((elapsed - 240) / 880));
      const convergeT = easeInOutCubic(
        clamp01((elapsed - CONVERGE_START) / (BLAST_START - CONVERGE_START))
      );
      const blastT = easeOutCubic(
        clamp01((elapsed - BLAST_START) / (REVEAL_START - BLAST_START))
      );
      const revealT = easeOutCubic(
        clamp01((elapsed - REVEAL_START) / (TOTAL_DURATION_MS - REVEAL_START))
      );

      // Clear frame using standard source-over
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, width, height);
      if (revealT < 0.99) {
        ctx.fillStyle = `rgba(3, 6, 12, ${(1 - revealT * 0.88).toFixed(3)})`;
        ctx.fillRect(0, 0, width, height);
      }

      // Switch to GPU additive blending for all optical energy effects
      ctx.globalCompositeOperation = "lighter";

      // Ambient reactor bloom via pre-rendered sprite (zero gradient allocation!)
      const bloomSize =
        baseR * (1.5 + awakeT * 1.1 + convergeT * 0.7 + blastT * 5.2);
      const bloomAlpha =
        (0.24 + awakeT * 0.24 + convergeT * 0.35 + blastT * 0.45) *
        (1 - revealT * 0.9);
      if (bloomAlpha > 0.01) {
        ctx.globalAlpha = clamp01(bloomAlpha);
        ctx.drawImage(
          bloomSprite,
          cx - bloomSize * 0.5,
          cy - bloomSize * 0.5,
          bloomSize,
          bloomSize
        );
      }

      // Orbital velocities ramp smoothly into convergence
      const speedRamp = 0.00055 + easeInQuart(convergeT) * 0.0029;
      const phaseOuter = elapsed * speedRamp;
      const phaseInner = -elapsed * (speedRamp * 1.25);

      const align = 1 - convergeT;
      const outerTiltX = 1.05 * align + 0.16 * (1 - align);
      const outerTiltZ = -0.32 * align;
      const innerTiltX = -1.08 * align - 0.12 * (1 - align);
      const innerTiltZ = 0.36 * align;
      const midTiltX = 0.72 * align;
      const midTiltZ = 0.85 * align;

      const ringShrink = 1 - convergeT * 0.24 + blastT * 2.85;
      const ringScale = 0.35 + assembleT * 0.65;
      const outerR = baseR * ringShrink * ringScale;
      const midR = baseR * 0.82 * ringShrink * ringScale;
      const innerR = baseR * 0.62 * ringShrink * ringScale;
      const ringAlpha = awakeT * (1 - revealT);

      // 3 Counter-rotating additive Ten-Rings layers
      drawRingAdditive(cx, cy, midR, midTiltX, midTiltZ, ringAlpha * 0.52, phaseOuter * 1.3, "#34d399", "#a7f3d0", false);
      drawRingAdditive(cx, cy, outerR, outerTiltX, outerTiltZ, ringAlpha * 0.95, phaseOuter, "#0ea5e9", "#7dd3fc", true);
      drawRingAdditive(cx, cy, innerR, innerTiltX, innerTiltZ, ringAlpha * 0.88, phaseInner, "#38bdf8", "#e0f2fe", true);

      // Additive shockwave blast rings
      if (blastT > 0) {
        for (let s = 0; s < 3; s++) {
          const local = clamp01((blastT - s * 0.13) / 0.87);
          if (local <= 0) continue;
          const sr = baseR * (0.25 + easeOutCubic(local) * 4.4);
          const sa = (1 - local) * (s === 0 ? 0.85 : 0.55);
          ctx.beginPath();
          ctx.arc(cx, cy, sr, 0, Math.PI * 2);
          ctx.strokeStyle = s === 0 ? "#e0f2fe" : s === 1 ? "#38bdf8" : "#34d399";
          ctx.globalAlpha = sa * 0.45;
          ctx.lineWidth = (1 - local) * 18 + 3;
          ctx.stroke();

          ctx.globalAlpha = sa;
          ctx.lineWidth = (1 - local) * 5 + 1;
          ctx.stroke();
        }
      }

      // Orbiting & converging energy spark sprites (ZERO save/restore, ZERO shadowBlur!)
      const tSec = elapsed * 0.001;
      const pBaseAlpha = awakeT * (1 - blastT * 0.72) * (1 - revealT);
      if (pBaseAlpha > 0.01) {
        const pRadMult = (1 - convergeT * 0.42 + blastT * 3.1) * (0.4 + assembleT * 0.6);
        const speedBoost = 1 + convergeT * 2.4;
        for (let i = 0; i < activeParticles; i++) {
          const a = pData.angle[i] + tSec * pData.speed[i] * speedBoost;
          const pr = baseR * pData.radius[i] * pRadMult;
          const pt = pData.tilt[i] * align;
          projectUnit(
            Math.cos(a),
            Math.sin(a),
            pr,
            Math.cos(pt),
            Math.sin(pt),
            Math.cos(pt * 0.5),
            Math.sin(pt * 0.5),
            cx,
            cy
          );
          const sSize = pData.size[i] * projScale * (1 + blastT * 0.7);
          ctx.globalAlpha = pData.alpha[i] * pBaseAlpha;
          ctx.drawImage(
            particleSprites[pData.hue[i]],
            projX - sSize * 0.5,
            projY - sSize * 0.5,
            sSize,
            sSize
          );
        }
      }

      // Precompute ring cosines once for icon trails + DOM icons
      const oCosX = Math.cos(outerTiltX);
      const oSinX = Math.sin(outerTiltX);
      const oCosZ = Math.cos(outerTiltZ);
      const oSinZ = Math.sin(outerTiltZ);
      const iCosX = Math.cos(innerTiltX);
      const iSinX = Math.sin(innerTiltX);
      const iCosZ = Math.cos(innerTiltZ);
      const iSinZ = Math.sin(innerTiltZ);

      const trailFade = awakeT * (1 - clamp01((blastT - 0.1) / 0.5));
      const trailLen = 0.24 + convergeT * 0.4;
      const iconFadeOut = 1 - clamp01((blastT - 0.08) / 0.52);

      // Update glowing comet trails + 3D GPU-composited DevOps tool icons
      for (let idx = 0; idx < ORBIT_TOOLS.length; idx++) {
        const tool = ORBIT_TOOLS[idx];
        const isOuter = tool.ring === 0;
        const dir = isOuter ? 1 : -1;
        const baseAngle =
          tool.angleOffset + (isOuter ? phaseOuter : phaseInner);
        const radius = isOuter ? outerR : innerR;
        const cosX = isOuter ? oCosX : iCosX;
        const sinX = isOuter ? oSinX : iSinX;
        const cosZ = isOuter ? oCosZ : iCosZ;
        const sinZ = isOuter ? oSinZ : iSinZ;

        // Comet energy trail
        if (trailFade > 0.01) {
          ctx.beginPath();
          for (let s = 0; s <= trailSegments; s++) {
            const a = baseAngle - dir * trailLen * (1 - s / trailSegments);
            projectUnit(
              Math.cos(a),
              Math.sin(a),
              radius,
              cosX,
              sinX,
              cosZ,
              sinZ,
              cx,
              cy
            );
            if (s === 0) ctx.moveTo(projX, projY);
            else ctx.lineTo(projX, projY);
          }
          ctx.strokeStyle = isOuter ? "#38bdf8" : "#7dd3fc";
          ctx.globalAlpha = trailFade * (0.28 + convergeT * 0.22);
          ctx.lineWidth = isMobile ? 5 : 7;
          ctx.stroke();

          ctx.globalAlpha = trailFade * (0.65 + convergeT * 0.25);
          ctx.lineWidth = isMobile ? 1.8 : 2.4;
          ctx.stroke();
        }

        // Icon node exact position (last projected point matches baseAngle!)
        projectUnit(
          Math.cos(baseAngle),
          Math.sin(baseAngle),
          radius,
          cosX,
          sinX,
          cosZ,
          sinZ,
          cx,
          cy
        );

        const el = iconRefs.current[idx];
        if (!el) continue;

        const iconFadeIn = easeOutCubic(
          clamp01((elapsed - (360 + idx * 50)) / 400)
        );
        const depthAlpha = 0.6 + (projScale - 0.6) * 0.85;
        const opacity = clamp01(iconFadeIn * iconFadeOut * depthAlpha);
        const scale = projScale * (0.66 + iconFadeIn * 0.34 + blastT * 0.35);

        el.style.transform = `translate3d(${projX.toFixed(1)}px, ${projY.toFixed(1)}px, 0) translate3d(-50%, -50%, 0) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(2);

        // Only mutate zIndex when layer bucket actually changes (prevents layout/paint churn)
        const nextZ = Math.round(100 - projZ * 0.2);
        if (prevZ[idx] !== nextZ) {
          prevZ[idx] = nextZ;
          el.style.zIndex = String(nextZ);
        }
      }

      // Soft cinematic flash via bloom sprite at blast peak
      if (blastT > 0.04) {
        const flashAlpha = Math.sin(clamp01(blastT) * Math.PI) * 0.55;
        const flashSize = Math.max(width, height) * 1.45;
        ctx.globalAlpha = clamp01(flashAlpha);
        ctx.drawImage(
          bloomSprite,
          cx - flashSize * 0.5,
          cy - flashSize * 0.5,
          flashSize,
          flashSize
        );
      }

      // Central monogram core
      if (coreRef.current) {
        const coreScale =
          (0.65 + awakeT * 0.35) * (1 + convergeT * 0.18 + blastT * 0.82);
        const coreOpacity = awakeT * (1 - clamp01((blastT - 0.22) / 0.52));
        coreRef.current.style.transform = `translate3d(-50%, -50%, 0) scale(${coreScale.toFixed(3)})`;
        coreRef.current.style.opacity = coreOpacity.toFixed(2);
      }

      // Bottom title caption
      if (captionRef.current) {
        const capIn = easeOutCubic(clamp01((elapsed - 600) / 480));
        const capOut = 1 - clamp01((elapsed - (BLAST_START - 200)) / 420);
        captionRef.current.style.opacity = (capIn * capOut).toFixed(2);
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
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [finishIntro]);

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Cinematic DevOps portfolio intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: EXIT_MS / 1000, ease: [0.22, 1, 0.36, 1] }}
          style={{ pointerEvents: exiting ? "none" : "auto" }}
          className="keep-dark no-print fixed inset-0 z-[100] overflow-hidden bg-[#03060c] will-change-[opacity,transform]"
        >
          {/* High-DPI Canvas: Additive energy rings, sprite particles & shockwaves */}
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          />

          {/* Central SK reactor core (GPU translate3d, no heavy backdrop-blur) */}
          <div
            ref={coreRef}
            style={{ left: "50%", top: "50%", opacity: 0 }}
            className="pointer-events-none absolute z-[140] flex flex-col items-center gap-3 will-change-transform"
          >
            <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-sky-400/65 bg-[#071326]/95 shadow-[0_0_40px_rgba(56,189,248,0.48),inset_0_0_18px_rgba(56,189,248,0.22)] sm:h-24 sm:w-24">
              <BrandMark className="h-12 w-12 sm:h-14 sm:w-14" />
            </div>
          </div>

          {/* 3D-projected DevOps tool nodes (NO backdrop-blur on moving layers!) */}
          <div
            style={{ contain: "layout style paint" }}
            className="pointer-events-none absolute inset-0"
          >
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
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/60 bg-[#061428]/95 text-sky-200 shadow-[0_0_18px_rgba(56,189,248,0.38)] sm:h-12 sm:w-12">
                    <TechIcon name={tool.name} className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                  <span className="rounded bg-[#03060c]/90 px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-wide text-sky-100 sm:text-[11px]">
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

          {/* Skip Intro control */}
          <button
            type="button"
            onClick={finishIntro}
            className="fixed right-5 top-5 z-[200] inline-flex items-center gap-2 rounded-full border border-sky-400/40 bg-[#071326]/90 px-4 py-2 font-mono text-xs font-medium uppercase tracking-[0.16em] text-sky-100 transition hover:border-sky-300 hover:bg-sky-400/20"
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
