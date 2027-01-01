import { AnimatePresence, motion } from "framer-motion";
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
      setScrolled(window.scrollY > 12);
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
        rootMargin: "-22% 0px -58% 0px",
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
    <header
      style={{ backgroundColor: "var(--nav-bg)" }}
      className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition-colors duration-200 ${
        scrolled || mobileOpen ? "border-hairline" : "border-transparent"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8"
      >
        <a
          href="#top"
          onClick={() => handleNavClick("")}
          className="inline-flex min-w-0 shrink-0 items-center gap-2.5 rounded-lg py-1 transition-opacity hover:opacity-85"
        >
          <BrandMark className="h-8 w-8 shrink-0" />
          <span className="truncate font-display text-sm font-bold tracking-tight text-ink sm:text-[15px]">
            {profile.name}
          </span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => handleNavClick(link.id)}
                className={`relative rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors ${
                  isActive
                    ? "text-ink"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    className="absolute inset-x-3 -bottom-[1px] h-[2px] rounded-full bg-accent"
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
            className="hidden h-9 items-center gap-2 rounded-lg border border-hairline bg-surface px-2.5 text-xs font-medium text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink sm:inline-flex"
          >
            <IconSearch className="h-3.5 w-3.5" />
            <span className="hidden font-mono text-[11px] text-ink-muted xl:inline">
              ⌘K
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-hairline bg-surface text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink"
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
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-hairline bg-surface text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink lg:hidden"
          >
            {mobileOpen ? (
              <IconX className="h-4 w-4" />
            ) : (
              <IconMenu className="h-4 w-4" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile & Tablet menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-hidden border-t border-hairline bg-canvas lg:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4 sm:px-6">
              {navLinks.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => handleNavClick(link.id)}
                    className={`rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-surface-elevated text-accent"
                        : "text-ink-secondary hover:bg-surface-elevated hover:text-ink"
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
                className="mt-2 inline-flex items-center gap-2 rounded-lg border border-hairline bg-surface px-3.5 py-2.5 text-sm font-medium text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink sm:hidden"
              >
                <IconSearch className="h-4 w-4" />
                <span>Quick actions</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
