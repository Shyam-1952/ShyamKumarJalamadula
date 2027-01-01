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
import { MOTION } from "./MotionPrimitives";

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
  const progressX = useSpring(scrollYProgress, {
    stiffness: 280,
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
      setScrolled(window.scrollY > 8);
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
      { rootMargin: "-20% 0px -60% 0px", threshold: [0.1, 0.25, 0.5] }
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
      initial={reduced ? false : { y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.42, ease: MOTION.ease }}
      style={{ backgroundColor: "var(--nav-bg)" }}
      className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition-colors duration-200 ${
        scrolled || mobileOpen ? "border-border" : "border-transparent"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="container-page flex h-14 items-center justify-between gap-4"
      >
        <a
          href="#top"
          onClick={() => handleNavClick("")}
          className="group inline-flex min-w-0 shrink-0 items-center gap-2.5 text-sm font-semibold tracking-tight text-fg transition-opacity hover:opacity-85"
        >
          <span className="transition-transform duration-200 group-hover:scale-105">
            <BrandMark className="h-7 w-7 shrink-0" />
          </span>
          <span className="hidden truncate sm:inline">{profile.name}</span>
          <span className="sm:hidden">Shyam Kumar</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => handleNavClick(link.id)}
                className={`relative isolate rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors duration-200 ${
                  isActive ? "text-fg" : "text-fg-muted hover:text-fg"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={MOTION.springIndicator}
                    className="absolute inset-0 -z-10 rounded-md bg-surface-hover"
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open quick navigation"
            title="Quick navigation (⌘K)"
            className="icon-btn hidden sm:inline-flex"
          >
            <IconSearch />
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="icon-btn relative overflow-hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={reduced ? false : { opacity: 0, rotate: -35, scale: 0.7 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={reduced ? undefined : { opacity: 0, rotate: 35, scale: 0.7 }}
                transition={{ duration: 0.18, ease: MOTION.ease }}
                className="inline-flex"
              >
                {theme === "dark" ? <IconSun /> : <IconMoon />}
              </motion.span>
            </AnimatePresence>
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="icon-btn md:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={mobileOpen ? "close" : "open"}
                initial={reduced ? false : { opacity: 0, scale: 0.75 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduced ? undefined : { opacity: 0, scale: 0.75 }}
                transition={{ duration: 0.14 }}
                className="inline-flex"
              >
                {mobileOpen ? <IconX /> : <IconMenu />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </nav>

      {/* Subtle scroll progress rule along navbar bottom edge */}
      {!reduced && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: progressX, transformOrigin: "0% 50%" }}
          className="pointer-events-none h-[1.5px] w-full bg-accent/80"
        />
      )}

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: MOTION.ease }}
            className="overflow-hidden border-t border-border bg-bg md:hidden"
          >
            <div className="container-page flex flex-col gap-1 py-4">
              {navLinks.map((link, idx) => {
                const isActive = activeId === link.id;
                return (
                  <motion.a
                    key={link.id}
                    href={link.href}
                    initial={reduced ? false : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.035, duration: 0.22, ease: MOTION.ease }}
                    onClick={() => handleNavClick(link.id)}
                    className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-surface-hover text-fg"
                        : "text-fg-secondary hover:bg-surface-hover hover:text-fg"
                    }`}
                  >
                    {link.label}
                  </motion.a>
                );
              })}
              <motion.button
                type="button"
                initial={reduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.035, duration: 0.22, ease: MOTION.ease }}
                onClick={() => {
                  setMobileOpen(false);
                  onOpenPalette();
                }}
                className="btn-secondary mt-2 justify-start"
              >
                <IconSearch />
                <span>Quick actions</span>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
