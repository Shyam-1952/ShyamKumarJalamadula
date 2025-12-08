const links = [
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#case-studies", label: "Case Studies" },
  { href: "#contact", label: "Contact" }
];

export const Navbar = () => {
  return (
    <header className="fixed top-0 inset-x-0 z-40 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
        <a href="#top" className="text-sm font-semibold tracking-tight">
          <span className="text-sky-400">SHYAM</span>{" "}
          <span className="text-slate-200 hidden sm:inline">
            · DevOps Engineer
          </span>
        </a>
        <div className="hidden md:flex items-center gap-6 text-xs font-medium text-slate-300">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-sky-400 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="text-xs font-medium rounded-full border border-sky-500/60 bg-sky-500/10 px-4 py-1.5 text-sky-100 hover:bg-sky-500 hover:text-slate-950 transition"
        >
          Let&apos;s talk
        </a>
      </nav>
    </header>
  );
};
