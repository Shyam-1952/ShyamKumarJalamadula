import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { profile } from "../data/profile";
import { BrandIcon } from "./BrandIcons";

export const INTRO_STORAGE_KEY = "ten-devops-rings-seen";

export const TEN_RINGS = [
  { id: "docker", label: "Docker", domain: "Containerization", icon: "docker", color: "#38bdf8", core: "#e0f2fe" },
  { id: "kubernetes", label: "Kubernetes", domain: "AKS Orchestration", icon: "kubernetes", color: "#60a5fa", core: "#dbeafe" },
  { id: "azure", label: "Azure", domain: "Cloud Infrastructure", icon: "azure", color: "#38bdf8", core: "#e0f2fe" },
  { id: "cicd", label: "CI/CD", domain: "Azure DevOps · Jenkins", icon: "jenkins", color: "#60a5fa", core: "#dbeafe" },
  { id: "linux", label: "Linux", domain: "Systems & Admin", icon: "linux", color: "#38bdf8", core: "#f0f9ff" },
  { id: "terraform", label: "Terraform", domain: "Infrastructure as Code", icon: "terraform", color: "#a78bfa", core: "#ede9fe" },
  { id: "observability", label: "Observability", domain: "Prometheus · Grafana", icon: "prometheus", color: "#34d399", core: "#d1fae5" },
  { id: "security", label: "Security", domain: "SonarQube · Trivy", icon: "sonarqube", color: "#38bdf8", core: "#e0f2fe" },
  { id: "git", label: "Git", domain: "Version Control", icon: "github", color: "#60a5fa", core: "#dbeafe" },
  { id: "automation", label: "Automation", domain: "Ansible · Bash", icon: "ansible", color: "#a78bfa", core: "#ede9fe" }
] as const;

type RingConfig = {
  radiusFactor: number;
  tiltX: number;
  tiltZ: number;
  speed: number;
  appearAt: number;
  color: string;
  core: string;
  arcOffset: number;
};

const RING_CONFIGS: RingConfig[] = [
  { radiusFactor: 1.0, tiltX: 1.12, tiltZ: -0.26, speed: 0.00058, appearAt: 220, color: "#38bdf8", core: "#e0f2fe", arcOffset: 0.0 },
  { radiusFactor: 0.94, tiltX: -1.04, tiltZ: 0.42, speed: -0.00066, appearAt: 360, color: "#60a5fa", core: "#dbeafe", arcOffset: 0.9 },
  { radiusFactor: 0.88, tiltX: 0.78, tiltZ: 0.94, speed: 0.00072, appearAt: 500, color: "#38bdf8", core: "#e0f2fe", arcOffset: 1.7 },
  { radiusFactor: 0.82, tiltX: -0.82, tiltZ: -0.78, speed: -0.00078, appearAt: 640, color: "#60a5fa", core: "#dbeafe", arcOffset: 2.5 },
  { radiusFactor: 0.76, tiltX: 1.24, tiltZ: 0.16, speed: 0.00084, appearAt: 780, color: "#38bdf8", core: "#f0f9ff", arcOffset: 3.3 },
  { radiusFactor: 0.70, tiltX: -0.62, tiltZ: 1.12, speed: -0.0009, appearAt: 920, color: "#a78bfa", core: "#ede9fe", arcOffset: 4.1 },
  { radiusFactor: 0.64, tiltX: 0.92, tiltZ: -0.86, speed: 0.00096, appearAt: 1060, color: "#34d399", core: "#d1fae5", arcOffset: 4.9 },
  { radiusFactor: 0.58, tiltX: -1.18, tiltZ: -0.22, speed: -0.00102, appearAt: 1200, color: "#38bdf8", core: "#e0f2fe", arcOffset: 5.5 },
  { radiusFactor: 0.52, tiltX: 0.54, tiltZ: 0.68, speed: 0.00108, appearAt: 1340, color: "#60a5fa", core: "#dbeafe", arcOffset: 0.4 },
  { radiusFactor: 0.46, tiltX: -0.76, tiltZ: -0.48, speed: -0.00116, appearAt: 1480, color: "#a78bfa", core: "#ede9fe", arcOffset: 2.1 }
];

const TOTAL_MS = 3950;
const SYNC_START = 2150;
const EXPAND_START = 3080;
const EXIT_MS = 400;
const FOV = 740;

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeOutCubic = (t: number) => {
  const u = 1 - t;
  return 1 - u * u * u;
};
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const createGlowSprite = (size: number, inner: string, mid: string, outer: string) => {
  const off = document.createElement("canvas");
  off.width = size;
  off.height = size;
  const gctx = off.getContext("2d");
  if (!gctx) return off;
  const r = size / 2;
  const grad = gctx.createRadialGradient(r, r, 0, r, r, r);
  grad.addColorStop(0, inner);
  grad.addColorStop(0.28, mid);
  grad.addColorStop(0.62, outer);
  grad.addColorStop(1, "rgba(0,0,0,0)");
  gctx.fillStyle = grad;
  gctx.fillRect(0, 0, size, size);
  return off;
};

type TenRingsIntroProps = {
  onComplete: () => void;
};

export const TenRingsIntro = ({ onComplete }: TenRingsIntroProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const finishedRef = useRef(false);
  const exitTimerRef = useRef<number | null>(null);
  const [exiting, setExiting] = useState(false);
  const [activeRingIdx, setActiveRingIdx] = useState(0);

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors.
    }
    setExiting(true);
    exitTimerRef.current = window.setTimeout(onComplete, EXIT_MS);
  }, [onComplete]);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors.
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      if (exitTimerRef.current !== null) window.clearTimeout(exitTimerRef.current);
    };
  }, [finish]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const isMobile = width < 640;
    const segs = isMobile ? 48 : 80;
    const arcSegs = isMobile ? 12 : 18;
    const particleCount = isMobile ? 28 : 84;
    const maxDpr = isMobile ? 1.25 : 2;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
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

    const onVis = () => {
      if (document.hidden) finish();
    };
    document.addEventListener("visibilitychange", onVis);

    const haloSprite = createGlowSprite(
      256,
      "rgba(56, 189, 248, 0.30)",
      "rgba(59, 130, 246, 0.14)",
      "rgba(139, 92, 246, 0.05)"
    );
    const sparkSprites = [
      createGlowSprite(24, "rgba(224,242,254,1)", "rgba(56,189,248,0.8)", "rgba(56,189,248,0.12)"),
      createGlowSprite(24, "rgba(237,233,254,1)", "rgba(167,139,250,0.8)", "rgba(167,139,250,0.12)"),
      createGlowSprite(24, "rgba(209,250,229,1)", "rgba(52,211,153,0.75)", "rgba(52,211,153,0.12)")
    ];

    // Pre-computed trig table + reusable ring vertex buffers
    const cosT = new Float32Array(segs + 1);
    const sinT = new Float32Array(segs + 1);
    const rx = new Float32Array(segs + 1);
    const ry = new Float32Array(segs + 1);
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      cosT[i] = Math.cos(a);
      sinT[i] = Math.sin(a);
    }

    // Typed particle arrays
    const pAngle = new Float32Array(particleCount);
    const pRad = new Float32Array(particleCount);
    const pSpeed = new Float32Array(particleCount);
    const pSize = new Float32Array(particleCount);
    const pTilt = new Float32Array(particleCount);
    const pAlpha = new Float32Array(particleCount);
    const pHue = new Uint8Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      pAngle[i] = Math.random() * Math.PI * 2;
      pRad[i] = 0.4 + Math.random() * 0.88;
      pSpeed[i] = (0.5 + Math.random() * 1.1) * (i % 2 === 0 ? 1 : -1);
      pSize[i] = 6 + Math.random() * 12;
      pTilt[i] = (Math.random() - 0.5) * 1.1;
      pAlpha[i] = 0.38 + Math.random() * 0.55;
      pHue[i] = i % 7 === 0 ? 2 : i % 3 === 0 ? 1 : 0;
    }

    let px = 0;
    let py = 0;
    let psc = 1;
    const project = (ca: number, sa: number, r: number, cxT: number, sxT: number, czT: number, szT: number, cx: number, cy: number) => {
      const x0 = ca * r;
      const y0 = sa * r;
      const y1 = y0 * cxT;
      const z1 = y0 * sxT;
      const x2 = x0 * czT - y1 * szT;
      const y2 = x0 * szT + y1 * czT;
      psc = FOV / (FOV + z1 + 140);
      px = cx + x2 * psc;
      py = cy + y2 * psc;
    };

    const startTime = performance.now();
    let rafId = 0;
    let lastShownRing = -1;

    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    const tick = (now: number) => {
      if (finishedRef.current) return;
      const elapsed = now - startTime;
      const cx = width * 0.5;
      const cy = height * 0.5;
      const baseR = Math.min(width, height) * (isMobile ? 0.36 : 0.32);

      const awakeT = easeOutCubic(clamp01(elapsed / 560));
      const syncT = easeInOutCubic(clamp01((elapsed - SYNC_START) / (EXPAND_START - SYNC_START)));
      const expandT = easeOutCubic(clamp01((elapsed - EXPAND_START) / (TOTAL_MS - EXPAND_START)));

      // Update active domain label sequentially during Scene 2
      const nextRing = Math.min(
        9,
        Math.max(0, Math.floor((elapsed - 200) / 160))
      );
      if (nextRing !== lastShownRing && elapsed < SYNC_START + 250) {
        lastShownRing = nextRing;
        setActiveRingIdx(nextRing);
      }

      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = `rgba(4, 6, 10, ${(1 - expandT * 0.92).toFixed(3)})`;
      ctx.fillRect(0, 0, width, height);

      ctx.globalCompositeOperation = "lighter";

      // Soft central atmospheric halo (no harsh blinding flash)
      const haloSize = baseR * (1.35 + awakeT * 0.65 + syncT * 0.3 + expandT * 1.6);
      const haloAlpha = (0.28 + awakeT * 0.16 + syncT * 0.18) * (1 - expandT * 0.95);
      if (haloAlpha > 0.01) {
        ctx.globalAlpha = clamp01(haloAlpha);
        ctx.drawImage(haloSprite, cx - haloSize * 0.5, cy - haloSize * 0.5, haloSize, haloSize);
      }

      // Draw all 10 Infrastructure Rings
      const align = 1 - syncT;
      const radiusMult = 1 - syncT * 0.18 + expandT * 2.55;
      const speedBoost = 1 + syncT * 2.2;

      for (let rIdx = 0; rIdx < RING_CONFIGS.length; rIdx++) {
        const cfg = RING_CONFIGS[rIdx];
        const appear = easeOutCubic(clamp01((elapsed - cfg.appearAt) / 420));
        if (appear <= 0.01) continue;

        const alpha = appear * (1 - expandT * 0.98);
        const r = baseR * cfg.radiusFactor * (0.45 + appear * 0.55) * radiusMult;
        // Synchronize toward harmonious concentric orientation in Scene 3
        const tx = cfg.tiltX * align + 0.16 * (rIdx % 2 === 0 ? 1 : -1) * (1 - align);
        const tz = cfg.tiltZ * align;
        const cxT = Math.cos(tx);
        const sxT = Math.sin(tx);
        const czT = Math.cos(tz);
        const szT = Math.sin(tz);

        for (let i = 0; i <= segs; i++) {
          project(cosT[i], sinT[i], r, cxT, sxT, czT, szT, cx, cy);
          rx[i] = px;
          ry[i] = py;
        }

        // Glow pass
        ctx.beginPath();
        ctx.moveTo(rx[0], ry[0]);
        for (let i = 1; i <= segs; i++) ctx.lineTo(rx[i], ry[i]);
        ctx.closePath();

        ctx.strokeStyle = cfg.color;
        ctx.globalAlpha = alpha * 0.18;
        ctx.lineWidth = isMobile ? 6.5 : 8.5;
        ctx.stroke();

        // Crisp core filament
        ctx.strokeStyle = cfg.core;
        ctx.globalAlpha = alpha * 0.78;
        ctx.lineWidth = isMobile ? 1.1 : 1.35;
        ctx.stroke();

        // Traveling luminous orbital arc
        const arcLen = Math.PI * 0.28;
        const phase = cfg.arcOffset + elapsed * cfg.speed * speedBoost;
        ctx.beginPath();
        for (let i = 0; i <= arcSegs; i++) {
          const a = phase + (i / arcSegs) * arcLen;
          project(Math.cos(a), Math.sin(a), r, cxT, sxT, czT, szT, cx, cy);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = cfg.color;
        ctx.globalAlpha = alpha * 0.55;
        ctx.lineWidth = isMobile ? 4.2 : 5.5;
        ctx.stroke();

        ctx.strokeStyle = cfg.core;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = isMobile ? 1.6 : 2.1;
        ctx.stroke();
      }

      // Orbiting particles
      const tSec = elapsed * 0.001;
      const pBase = awakeT * (1 - expandT * 0.9);
      if (pBase > 0.01) {
        for (let i = 0; i < particleCount; i++) {
          const a = pAngle[i] + tSec * pSpeed[i] * (1 + syncT * 1.8);
          const pr = baseR * pRad[i] * (1 - syncT * 0.35 + expandT * 2.6);
          const pt = pTilt[i] * align;
          project(Math.cos(a), Math.sin(a), pr, Math.cos(pt), Math.sin(pt), Math.cos(pt * 0.5), Math.sin(pt * 0.5), cx, cy);
          const s = pSize[i] * psc * (1 + expandT * 0.6);
          ctx.globalAlpha = pAlpha[i] * pBase;
          ctx.drawImage(sparkSprites[pHue[i]], px - s * 0.5, py - s * 0.5, s, s);
        }
      }

      // Subtle convergence pulse rings on release
      if (expandT > 0.02) {
        for (let w = 0; w < 2; w++) {
          const local = clamp01((expandT - w * 0.16) / 0.84);
          if (local <= 0) continue;
          const wr = baseR * (0.45 + easeOutCubic(local) * 2.9);
          ctx.beginPath();
          ctx.arc(cx, cy, wr, 0, Math.PI * 2);
          ctx.strokeStyle = w === 0 ? "#38bdf8" : "#a78bfa";
          ctx.globalAlpha = (1 - local) * 0.42;
          ctx.lineWidth = (1 - local) * 2.5 + 0.8;
          ctx.stroke();
        }
      }

      // Central core emblem
      if (coreRef.current) {
        const sc = (0.68 + awakeT * 0.32) * (1 + syncT * 0.14 + expandT * 0.55);
        const op = awakeT * (1 - clamp01((expandT - 0.15) / 0.6));
        coreRef.current.style.transform = `translate3d(-50%, -50%, 0) scale(${sc.toFixed(3)})`;
        coreRef.current.style.opacity = op.toFixed(2);
      }

      if (labelRef.current) {
        const inOp = easeOutCubic(clamp01((elapsed - 260) / 360));
        const outOp = 1 - clamp01((elapsed - (EXPAND_START - 120)) / 360);
        labelRef.current.style.opacity = (inOp * outOp).toFixed(2);
      }

      if (elapsed >= TOTAL_MS) {
        finish();
        return;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [finish]);

  const active = TEN_RINGS[activeRingIdx];

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Ten Infrastructure Rings introduction"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: EXIT_MS / 1000, ease: [0.22, 1, 0.36, 1] }}
          className="no-print fixed inset-0 z-[100] overflow-hidden bg-[#04060a]"
        >
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          />

          {/* Central SK energy core */}
          <div
            ref={coreRef}
            style={{ left: "50%", top: "50%", opacity: 0 }}
            className="pointer-events-none absolute z-10 flex h-20 w-20 items-center justify-center rounded-2xl border border-sky-400/50 bg-[#070d1a]/95 shadow-[0_0_38px_rgba(56,189,248,0.38)] will-change-transform sm:h-24 sm:w-24"
          >
            <div className="flex flex-col items-center gap-1">
              <BrandIcon name={active.icon} className="h-7 w-7 sm:h-8 sm:w-8" colored />
              <span className="font-mono text-[9px] font-medium uppercase tracking-[0.2em] text-[#93c5fd]">
                {String(activeRingIdx + 1).padStart(2, "0")}/10
              </span>
            </div>
          </div>

          {/* Bottom live domain caption */}
          <div
            ref={labelRef}
            style={{ opacity: 0 }}
            className="pointer-events-none absolute inset-x-0 bottom-10 z-20 flex flex-col items-center gap-1.5 px-4 text-center sm:bottom-12"
          >
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#7dd3fc]">
              Ring {String(activeRingIdx + 1).padStart(2, "0")} · {active.label} — {active.domain}
            </p>
            <p className="font-display text-lg font-semibold tracking-tight text-[#f4f6fa] sm:text-xl">
              {profile.name}
            </p>
          </div>

          {/* Skip control */}
          <button
            type="button"
            onClick={finish}
            className="fixed right-5 top-5 z-30 inline-flex h-9 items-center gap-2 rounded-full border border-[#2e3a52] bg-[#0a0f1c]/90 px-4 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#e2e8f0] transition-colors hover:border-[#38bdf8] hover:text-white"
          >
            <span>Skip</span>
            <span aria-hidden="true" className="text-[#38bdf8]">→</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
