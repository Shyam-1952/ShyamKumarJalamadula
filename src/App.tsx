import { MotionConfig } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";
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

const Band = ({
  alt = false,
  children
}: {
  alt?: boolean;
  children: ReactNode;
}) => (
  <div
    className={
      alt
        ? "border-y border-hairline bg-canvas-alt"
        : "bg-canvas"
    }
  >
    <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">{children}</div>
  </div>
);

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

  const handlePaletteNavigate = (id: string) => {
    setNavOverride({ id, nonce: Date.now() });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-canvas text-ink">
        {/* Accessible skip link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-ink"
        >
          Skip to main content
        </a>

        {/* Subtle editorial dot field behind top of hero only */}
        <div
          aria-hidden="true"
          className="no-print editorial-rule-grid pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-60"
        />

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenPalette={() => setPaletteOpen(true)}
          activeOverride={navOverride}
        />

        <main id="main-content" className="relative z-10 pt-16">
          <Band>
            <Hero />
          </Band>

          <Band alt>
            <About />
          </Band>

          <Band>
            <Skills />
          </Band>

          <Band alt>
            <Experience />
          </Band>

          <Band>
            <Projects />
          </Band>

          <Band alt>
            <CaseStudies />
          </Band>

          <Band>
            <Contact />
          </Band>
        </main>

        <Footer />

        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
          onNavigate={handlePaletteNavigate}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
