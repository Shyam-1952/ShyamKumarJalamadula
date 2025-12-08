import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Skills } from "./components/Skills";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Projects";
import { CaseStudies } from "./components/CaseStudies";
import { Contact } from "./components/Contact";

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 space-y-24">
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <CaseStudies />
        <Contact />
      </main>
    </div>
  );
}

export default App;
