import { MotionConfig } from "framer-motion";
import { CaseStudies } from "./components/CaseStudies";
import { Contact } from "./components/Contact";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative isolate min-h-screen bg-canvas text-slate-100">
        {/* Accessible skip link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-sky-400 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
        >
          Skip to main content
        </a>

        {/* Subtle architectural blueprint backdrop & ambient horizon glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[760px] overflow-hidden"
        >
          <div className="bg-grid-blueprint mask-radial-fade absolute inset-0 opacity-80" />
          <div className="animate-slow-breathe absolute left-1/2 top-[-220px] h-[520px] w-[960px] -translate-x-1/2 rounded-full bg-sky-500/[0.09] blur-[120px]" />
        </div>

        <Navbar />

        <main
          id="main-content"
          className="relative z-10 mx-auto max-w-6xl px-4 pt-20 sm:px-6 lg:px-8"
        >
          <Hero />
          <div className="divide-y divide-slate-800/70">
            <Skills />
            <Experience />
            <Projects />
            <CaseStudies />
            <Contact />
          </div>
        </main>

        <div className="relative z-10">
          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
