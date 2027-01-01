import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { navLinks, profile } from "../data/profile";
import type { Theme } from "../utils/useTheme";
import { BrandMark, IconMenu, IconMoon, IconSearch, IconSun, IconX } from "./Icons";
import { EASE_OUT_EXPO } from "./MotionPrimitives";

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

  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 36,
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
      setScrolled(window.scrollY > 18);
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
      { rootMargin: "-22% 0px -58% 0px", threshold: [0.1, 0.25, 0.5] }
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
    <>
      <header
        style={{ backgroundColor: "var(--nav-bg)" }}
        className={`fixed inset-x-0 top-0 z-50 backdrop-blur-md transition-colors duration-200 ${
          scrolled || mobileOpen ? "rule-b" : ""
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="editorial-container flex h-[68px] items-center justify-between gap-4"
        >
          <a
            href="#top"
            onClick={() => handleNavClick("")}
            className="inline-flex min-w-0 shrink-0 items-center gap-3 transition-opacity hover:opacity-80"
          >
            <BrandMark className="h-[30px] w-[30px] shrink-0" />
            <span className="hidden text-[13px] font-semibold tracking-[-0.01em] text-ink sm:inline">
              {profile.name}
            </span>
            <span className="text-[13px] font-semibold tracking-[-0.01em] text-ink sm:hidden">
              Shyam Kumar
            </span>
          </a>

          {/* Center navigation — minimalist typographic strip */}
          <div className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => handleNavClick(link.id)}
                  className={`relative py-2 text-[13px] font-medium tracking-[-0.005em] transition-colors ${
                    isActive ? "text-ink" : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-rule"
                      transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                      className="absolute inset-x-0 bottom-0 h-[1.5px] bg-accent"
                    />
                  )}
                </a>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open command palette"
              className="hidden h-9 items-center gap-2 rounded-full border border-rule px-3 text-xs font-medium text-ink-secondary transition-colors hover:border-rule-strong hover:text-ink sm:inline-flex"
            >
              <IconSearch className="h-3.5 w-3.5" />
              <span className="hidden xl:inline">Index</span>
              <span className="hidden font-mono text-[10px] text-ink-muted xl:inline">
                ⌘K
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-rule text-ink-secondary transition-colors hover:border-rule-strong hover:text-ink"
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
              aria-controls="mobile-nav-overlay"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-rule text-ink transition-colors hover:border-rule-strong lg:hidden"
            >
              {mobileOpen ? (
                <IconX className="h-4 w-4" />
              ) : (
                <IconMenu className="h-4 w-4" />
              )}
            </button>
          </div>
        </nav>

        {/* Precision scroll progress hairline */}
        {!reduced && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX, transformOrigin: "0% 50%" }}
            className="pointer-events-none h-[1.5px] w-full bg-accent"
          />
        )}
      </header>

      {/* Full-height editorial mobile navigation overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-canvas px-6 pb-10 pt-24 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="divide-y divide-rule rule-t rule-b">
              {navLinks.map((link, idx) => {
                const isActive = activeId === link.id;
                return (
                  <motion.a
                    key={link.id}
                    href={link.href}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.32, ease: EASE_OUT_EXPO }}
                    onClick={() => handleNavClick(link.id)}
                    className={`flex items-baseline justify-between py-4 transition-colors ${
                      isActive ? "text-accent" : "text-ink hover:text-accent"
                    }`}
                  >
                    <span className="font-serif text-4xl leading-none tracking-[-0.02em]">
                      {link.label}
                    </span>
                    <span className="tabular-nums font-mono text-xs text-ink-muted">
                      0{idx + 1}
                    </span>
                  </motion.a>
                );
              })}
            </nav>

            <div className="space-y-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenPalette();
                }}
                className="cta-outline w-full justify-between"
              >
                <span>Open quick index</span>
                <IconSearch className="h-4 w-4" />
              </button>
              <div className="flex items-center justify-between font-mono text-xs text-ink-muted">
                <span>{profile.location}</span>
                <span>{profile.availability}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
