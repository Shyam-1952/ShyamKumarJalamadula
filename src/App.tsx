import { MotionConfig } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { About } from "./components/About";
import { CaseStudies } from "./components/CaseStudies";
import { CommandPalette } from "./components/CommandPalette";
import { Contact } from "./components/Contact";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { INTRO_STORAGE_KEY, TenRingsIntro } from "./components/TenRingsIntro";
import { useTheme } from "./utils/useTheme";

const shouldShowIntro = (): boolean => {
  if (typeof window === "undefined") return false;
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return false;
    }
    return window.sessionStorage.getItem(INTRO_STORAGE_KEY) !== "1";
  } catch {
    return false;
  }
};

function App() {
  const { theme, toggleTheme } = useTheme();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [showIntro, setShowIntro] = useState<boolean>(shouldShowIntro);
  const [introRunKey, setIntroRunKey] = useState(0);
  const [navOverride, setNavOverride] = useState<{
    id: string;
    nonce: number;
  } | null>(null);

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

      <div className="min-h-screen bg-bg text-fg">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-fg"
        >
          Skip to main content
        </a>

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenPalette={() => setPaletteOpen(true)}
          activeOverride={navOverride}
        />

        <main id="main-content">
          <Hero onReplayIntro={handleReplayIntro} />
          <About onReplayIntro={handleReplayIntro} />
          <Experience />
          <Projects />
          <CaseStudies />
          <Skills />
          <Contact />
        </main>

        <Footer />

        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
          onNavigate={(id) => setNavOverride({ id, nonce: Date.now() })}
          onReplayIntro={handleReplayIntro}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
