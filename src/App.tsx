import { MotionConfig } from "framer-motion";
import { useEffect, useState } from "react";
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
import { useTheme } from "./utils/useTheme";

function App() {
  const { theme, toggleTheme } = useTheme();
  const [paletteOpen, setPaletteOpen] = useState(false);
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

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-canvas text-ink">
        {/* Whisper-quiet archival paper grain */}
        <div
          aria-hidden="true"
          className="no-print paper-grain pointer-events-none fixed inset-0 z-0"
        />

        {/* Accessible skip link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-ink"
        >
          Skip to main content
        </a>

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenPalette={() => setPaletteOpen(true)}
          activeOverride={navOverride}
        />

        <main id="main-content" className="relative z-10">
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <CaseStudies />
          <Contact />
        </main>

        <div className="relative z-10">
          <Footer />
        </div>

        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
          onNavigate={(id) => setNavOverride({ id, nonce: Date.now() })}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
