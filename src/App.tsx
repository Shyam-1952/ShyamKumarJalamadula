import { TechMarquee } from "./components/TechMarquee";
import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useTransform
} from "framer-motion";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { CaseStudies } from "./components/CaseStudies";
import { CommandPalette } from "./components/CommandPalette";
import { Contact } from "./components/Contact";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { Skills } from "./components/Skills";
import { TenRingsIntro } from "./components/TenRingsIntro";
import { useTheme } from "./utils/useTheme";

const INTRO_SESSION_KEY = "portfolio-intro-seen";

const shouldShowIntroOnLoad = (): boolean => {
  if (typeof window === "undefined") return false;
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return false;
    }
    return window.sessionStorage.getItem(INTRO_SESSION_KEY) !== "1";
  } catch {
    return false;
  }
};

const Band = ({
  alt = false,
  children
}: {
  alt?: boolean;
  children: ReactNode;
}) => (
  <div className={alt ? "section-band-alt relative" : "relative"}>
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">{children}</div>
  </div>
);

function App() {
  const { theme, toggleTheme } = useTheme();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [showIntro, setShowIntro] = useState<boolean>(shouldShowIntroOnLoad);
  const [introRunKey, setIntroRunKey] = useState(0);
  const [navOverride, setNavOverride] = useState<{
    id: string;
    nonce: number;
  } | null>(null);

  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const gridY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const glowY = useTransform(scrollYProgress, [0, 0.6], [0, 150]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5], [0.95, 0.25]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handlePaletteNavigate = (id: string) => {
    setNavOverride({ id, nonce: Date.now() });
  };

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    setIntroRunKey((prev) => prev + 1);
    setShowIntro(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {showIntro && (
        <TenRingsIntro key={introRunKey} onComplete={handleIntroComplete} />
      )}

      <div className="relative isolate min-h-screen overflow-x-clip bg-canvas text-slate-100">
        {/* Accessible skip link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-sky-400 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
        >
          Skip to main content
        </a>

        {/* Layered atmospheric backdrop: blueprint grid, ambient pools & micro-grain */}
        <div
          aria-hidden="true"
          className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <motion.div
            style={reducedMotion ? undefined : { y: gridY }}
            className="bg-grid-blueprint mask-radial-fade absolute inset-x-0 top-0 h-[860px] opacity-85 will-change-transform"
          />
          <motion.div
            style={
              reducedMotion
                ? undefined
                : { y: glowY, opacity: glowOpacity }
            }
            className="animate-slow-breathe absolute left-1/2 top-[-220px] h-[540px] w-[980px] -translate-x-1/2 rounded-full bg-sky-500/[0.11] blur-[120px] will-change-transform"
          />
          <div className="ambient-pool-emerald absolute -left-48 top-[38%] h-[420px] w-[420px] rounded-full blur-[120px]" />
          <div className="ambient-pool-indigo absolute -right-48 top-[68%] h-[460px] w-[460px] rounded-full blur-[130px]" />
          <div className="bg-noise absolute inset-0 opacity-[0.025]" />
        </div>

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenPalette={() => setPaletteOpen(true)}
          activeOverride={navOverride}
        />

        <main id="main-content" className="relative z-10 pt-20">
          <Band>
            <Hero />
          </Band>

          <TechMarquee />

          <Band>
            <Skills />
          </Band>

          <Band alt>
            <Experience />
          </Band>

          <Band>
            <CaseStudies />
          </Band>

          <Band alt>
            <Contact />
          </Band>
        </main>

        <div className="relative z-10">
          <Footer />
        </div>

        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
          onNavigate={handlePaletteNavigate}
          onReplayIntro={handleReplayIntro}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
