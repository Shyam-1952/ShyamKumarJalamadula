import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { navLinks, profile } from "../data/profile";
import type { Theme } from "../utils/useTheme";
import {
  BrandMark,
  IconMenu,
  IconMoon,
  IconSearch,
  IconSun,
  IconX
} from "./Icons";

type NavbarProps = {
  theme: Theme;
  onToggleTheme: () => void;
  onOpenPalette: () => void;
  activeOverride?: { id: string; nonce: number } | null;
};

export const Navbar = ({
  theme,
  onToggleTheme,
  onOpenPalette,
  activeOverride
}: NavbarProps) => {
  const [activeId, setActiveId] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const scrollLockRef = useRef<number>(0);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001
  });

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
    scrollLockRef.current = Date.now() + 850;
  };

  useEffect(() => {
    if (!activeOverride) return;
    handleNavClick(activeOverride.id);
  }, [activeOverride]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      if (Date.now() < scrollLockRef.current) return;
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveId(navLinks[navLinks.length - 1].id);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const elements = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < scrollLockRef.current) return;
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5]
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <motion.header
      initial={{ y: -14, opacity: 0.9 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || mobileOpen
          ? "border-slate-800/90 bg-canvas/90 backdrop-blur-xl"
          : "border-transparent bg-canvas/60 backdrop-blur-md"
      }`}
    >
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: "0% 50%" }}
        className="h-[2px] w-full bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-400"
      />

      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#top"
          onClick={() => handleNavClick("")}
          className="inline-flex min-w-0 shrink-0 items-center gap-2.5 rounded-lg py-1 font-display transition hover:opacity-90"
        >
          <BrandMark className="h-9 w-9 shrink-0" />
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="whitespace-nowrap text-sm font-bold tracking-tight text-slate-50 sm:text-base">
              {profile.name}
            </span>
            <span className="hidden font-sans text-xs font-medium text-slate-400 sm:block">
              {profile.title}
            </span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-0.5 rounded-full border border-slate-800/80 bg-surface/70 p-1 lg:flex lg:gap-1">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => handleNavClick(link.id)}
                className={`relative whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? "text-slate-50"
                    : "text-slate-300 hover:text-slate-50"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full border border-sky-500/35 bg-sky-500/15"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            className="hidden h-9 items-center gap-1.5 rounded-xl border border-slate-800 bg-surface/90 px-2.5 text-xs font-medium text-slate-300 transition hover:border-sky-500/40 hover:text-slate-50 sm:inline-flex"
          >
            <IconSearch className="h-3.5 w-3.5" />
            <span className="hidden font-mono xl:inline">⌘K</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-surface/90 text-slate-200 transition hover:border-sky-500/40 hover:text-sky-300"
          >
            {theme === "dark" ? (
              <IconSun className="h-4 w-4" />
            ) : (
              <IconMoon className="h-4 w-4" />
            )}
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-surface/90 text-slate-200 transition hover:border-sky-500/40 hover:text-white lg:hidden"
          >
            {mobileOpen ? (
              <IconX className="h-5 w-5" />
            ) : (
              <IconMenu className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile / Tablet menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-t border-slate-800/80 bg-canvas/95 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
              {navLinks.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => handleNavClick(link.id)}
                    className={`rounded-xl px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? "border border-sky-500/30 bg-sky-500/10 text-sky-200"
                        : "text-slate-200 hover:bg-surface-elevated hover:text-white"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
