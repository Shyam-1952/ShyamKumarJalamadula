import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { navLinks, profile } from "../data/profile";
import type { Theme } from "../utils/useTheme";
import { BrandMark, IconMenu, IconMoon, IconSearch, IconSun, IconX } from "./Icons";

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
    <header
      style={{ backgroundColor: "var(--nav-bg)" }}
      className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition-colors ${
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
          className="inline-flex min-w-0 shrink-0 items-center gap-2.5 text-sm font-semibold tracking-tight text-fg transition-opacity hover:opacity-80"
        >
          <BrandMark className="h-7 w-7 shrink-0" />
          <span className="hidden truncate sm:inline">{profile.name}</span>
          <span className="sm:hidden">Shyam Kumar</span>
        </a>

        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => handleNavClick(link.id)}
                className={`text-[13px] font-medium transition-colors ${
                  isActive ? "text-fg" : "text-fg-muted hover:text-fg"
                }`}
              >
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
            className="icon-btn"
          >
            {theme === "dark" ? <IconSun /> : <IconMoon />}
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
            {mobileOpen ? <IconX /> : <IconMenu />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="overflow-hidden border-t border-border bg-bg md:hidden"
          >
            <div className="container-page flex flex-col gap-1 py-4">
              {navLinks.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => handleNavClick(link.id)}
                    className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-surface-hover text-fg"
                        : "text-fg-secondary hover:bg-surface-hover hover:text-fg"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenPalette();
                }}
                className="btn-secondary mt-2 justify-start"
              >
                <IconSearch />
                <span>Quick actions</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
