import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { navLinks, profile } from "../data/profile";
import { copyToClipboard } from "../utils/clipboard";
import type { Theme } from "../utils/useTheme";
import {
  IconArrowUpRight,
  IconCheck,
  IconCopy,
  IconDownload,
  IconFileText,
  IconGitHub,
  IconLinkedIn,
  IconMoon,
  IconSearch,
  IconSun,
  IconX
} from "./Icons";
import { EASE_OUT_EXPO } from "./MotionPrimitives";

type CommandPaletteProps = {
  open: boolean;
  onClose: () => void;
  theme: Theme;
  onToggleTheme: () => void;
  onNavigate: (id: string) => void;
};

type CommandItem = {
  id: string;
  group: "Index" | "Actions";
  label: string;
  hint?: string;
  keywords: string;
  icon: "nav" | "copy" | "theme" | "print" | "github" | "linkedin";
  action: () => void;
};

export const CommandPalette = ({
  open,
  onClose,
  theme,
  onToggleTheme,
  onNavigate
}: CommandPaletteProps) => {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const items: CommandItem[] = useMemo(
    () => [
      ...navLinks.map((link, idx) => ({
        id: `nav-${link.id}`,
        group: "Index" as const,
        label: link.label,
        hint: `0${idx + 1}`,
        keywords: `${link.label} section jump scroll`,
        icon: "nav" as const,
        action: () => {
          onNavigate(link.id);
          document.getElementById(link.id)?.scrollIntoView({ behavior: "smooth" });
          onClose();
        }
      })),
      {
        id: "action-copy-email",
        group: "Actions",
        label: copiedEmail ? "Email copied" : "Copy email address",
        hint: profile.email,
        keywords: "email copy contact mail",
        icon: "copy",
        action: async () => {
          const ok = await copyToClipboard(profile.email);
          if (ok) {
            setCopiedEmail(true);
            window.setTimeout(() => {
              setCopiedEmail(false);
              onClose();
            }, 600);
          }
        }
      },
      {
        id: "action-theme",
        group: "Actions",
        label: `Switch to ${theme === "dark" ? "Alabaster (Light)" : "Carbon (Dark)"}`,
        hint: theme === "dark" ? "Dark" : "Light",
        keywords: "theme dark light mode appearance color",
        icon: "theme",
        action: () => {
          onToggleTheme();
          onClose();
        }
      },
      {
        id: "action-resume",
        group: "Actions",
        label: profile.resumePdfUrl ? "Download CV (PDF)" : "Print / Save CV as PDF",
        hint: profile.resumePdfUrl ? "PDF" : "⌘P",
        keywords: "resume cv pdf download print export",
        icon: "print",
        action: () => {
          onClose();
          if (profile.resumePdfUrl) {
            window.open(profile.resumePdfUrl, "_blank", "noopener,noreferrer");
            return;
          }
          window.setTimeout(() => window.print(), 180);
        }
      },
      {
        id: "action-github",
        group: "Actions",
        label: "Open GitHub profile",
        hint: profile.githubLabel,
        keywords: "github code repos open external",
        icon: "github",
        action: () => {
          window.open(profile.githubUrl, "_blank", "noopener,noreferrer");
          onClose();
        }
      },
      ...(profile.linkedinUrl
        ? [
            {
              id: "action-linkedin",
              group: "Actions" as const,
              label: "Open LinkedIn profile",
              hint: profile.linkedinLabel || "LinkedIn",
              keywords: "linkedin profile connect network",
              icon: "linkedin" as const,
              action: () => {
                window.open(profile.linkedinUrl, "_blank", "noopener,noreferrer");
                onClose();
              }
            }
          ]
        : [])
    ],
    [copiedEmail, onClose, onNavigate, onToggleTheme, theme]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.hint?.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setCopiedEmail(false);
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(timer);
    };
  }, [open]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].action();
    }
  };

  const renderIcon = (item: CommandItem) => {
    if (item.icon === "copy") {
      return copiedEmail ? <IconCheck className="h-4 w-4 text-ok" /> : <IconCopy className="h-4 w-4" />;
    }
    if (item.icon === "theme") {
      return theme === "dark" ? <IconSun className="h-4 w-4" /> : <IconMoon className="h-4 w-4" />;
    }
    if (item.icon === "print") {
      return profile.resumePdfUrl ? <IconDownload className="h-4 w-4" /> : <IconFileText className="h-4 w-4" />;
    }
    if (item.icon === "github") return <IconGitHub className="h-4 w-4" />;
    if (item.icon === "linkedin") return <IconLinkedIn className="h-4 w-4" />;
    return <IconArrowUpRight className="h-4 w-4" />;
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Site index and quick actions"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="no-print fixed inset-0 z-[70] flex items-start justify-center bg-black/60 px-4 pt-[12vh] backdrop-blur-[2px]"
        >
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyDown}
            className="w-full max-w-xl rule-all bg-canvas shadow-2xl"
          >
            <div className="flex items-center gap-3 rule-b px-5 py-4">
              <IconSearch className="h-4 w-4 shrink-0 text-ink-muted" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sections or actions..."
                className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close index"
                className="p-1 text-ink-muted transition-colors hover:text-ink"
              >
                <IconX className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[360px] overflow-y-auto divide-y divide-rule" role="listbox">
              {filtered.length === 0 ? (
                <p className="px-5 py-10 text-center text-sm text-ink-muted">
                  No matches for &ldquo;{query}&rdquo;.
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const selected = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.action}
                      className={`flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors ${
                        selected
                          ? "bg-canvas-alt text-accent"
                          : "bg-transparent text-ink-secondary hover:bg-canvas-alt hover:text-ink"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span className="shrink-0">{renderIcon(item)}</span>
                        <span
                          className={
                            item.group === "Index"
                              ? "truncate font-serif text-xl leading-none"
                              : "truncate text-sm font-medium"
                          }
                        >
                          {item.label}
                        </span>
                      </span>
                      {item.hint && (
                        <span className="tabular-nums shrink-0 font-mono text-[11px] text-ink-muted">
                          {item.hint}
                        </span>
                      )}
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between rule-t px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              <span>↑↓ move · ↵ select</span>
              <span>esc close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
