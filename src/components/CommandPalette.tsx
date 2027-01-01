import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { navLinks, profile } from "../data/profile";
import { copyToClipboard } from "../utils/clipboard";
import type { Theme } from "../utils/useTheme";
import {
  IconArrowRight,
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
import { MOTION } from "./MotionPrimitives";

type CommandPaletteProps = {
  open: boolean;
  onClose: () => void;
  theme: Theme;
  onToggleTheme: () => void;
  onNavigate: (id: string) => void;
  onReplayIntro: () => void;
};

type CommandItem = {
  id: string;
  group: "Sections" | "Actions";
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
  onNavigate,
  onReplayIntro
}: CommandPaletteProps) => {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const items: CommandItem[] = useMemo(
    () => [
      ...navLinks.map((link) => ({
        id: `nav-${link.id}`,
        group: "Sections" as const,
        label: link.label,
        hint: `#${link.id}`,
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
        label: `Switch to ${theme === "dark" ? "light" : "dark"} mode`,
        hint: theme === "dark" ? "Dark" : "Light",
        keywords: "theme dark light mode appearance",
        icon: "theme",
        action: () => {
          onToggleTheme();
          onClose();
        }
      },
      {
        id: "action-resume",
        group: "Actions",
        label: profile.resumePdfUrl ? "Download resume (PDF)" : "Print / save resume",
        hint: profile.resumePdfUrl ? "PDF" : "⌘P",
        keywords: "resume cv pdf download print",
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
        id: "action-replay-rings",
        group: "Actions",
        label: "Replay Ten Infrastructure Rings intro",
        hint: "3D rings",
        keywords: "intro ten rings animation replay opening cinematic",
        icon: "nav",
        action: () => {
          onClose();
          window.scrollTo({ top: 0, behavior: "auto" });
          window.setTimeout(onReplayIntro, 80);
        }
      },
      {
        id: "action-github",
        group: "Actions",
        label: "Open GitHub profile",
        hint: profile.githubLabel,
        keywords: "github code repos",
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
              keywords: "linkedin profile connect",
              icon: "linkedin" as const,
              action: () => {
                window.open(profile.linkedinUrl, "_blank", "noopener,noreferrer");
                onClose();
              }
            }
          ]
        : [])
    ],
    [copiedEmail, onClose, onNavigate, onReplayIntro, onToggleTheme, theme]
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
      return copiedEmail ? <IconCheck className="text-positive" /> : <IconCopy />;
    }
    if (item.icon === "theme") {
      return theme === "dark" ? <IconSun /> : <IconMoon />;
    }
    if (item.icon === "print") {
      return profile.resumePdfUrl ? <IconDownload /> : <IconFileText />;
    }
    if (item.icon === "github") return <IconGitHub />;
    if (item.icon === "linkedin") return <IconLinkedIn />;
    return <IconArrowRight />;
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          onClick={onClose}
          className="no-print fixed inset-0 z-[70] flex items-start justify-center bg-black/50 px-4 pt-[12vh] backdrop-blur-[2px]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -6 }}
            transition={{ duration: 0.2, ease: MOTION.ease }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyDown}
            className="w-full max-w-lg overflow-hidden rounded-xl border border-border-strong bg-bg shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-border px-4 py-3">
              <IconSearch className="shrink-0 text-fg-muted" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section or action..."
                className="w-full bg-transparent text-sm text-fg placeholder:text-fg-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="rounded-md p-1 text-fg-muted hover:text-fg"
              >
                <IconX />
              </button>
            </div>

            <div className="max-h-[340px] overflow-y-auto p-1.5" role="listbox">
              {filtered.length === 0 ? (
                <p className="px-3 py-8 text-center text-sm text-fg-muted">
                  No results for &ldquo;{query}&rdquo;.
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const selected = idx === activeIndex;
                  const showGroup =
                    idx === 0 || filtered[idx - 1].group !== item.group;
                  return (
                    <div key={item.id}>
                      {showGroup && (
                        <p className="px-2.5 pb-1 pt-2 text-[11px] font-medium text-fg-muted">
                          {item.group}
                        </p>
                      )}
                      <button
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={item.action}
                        className={`relative isolate flex w-full items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left text-sm transition-colors ${
                          selected
                            ? "text-fg"
                            : "text-fg-secondary hover:text-fg"
                        }`}
                      >
                        {selected && (
                          <motion.span
                            layoutId="palette-active-row"
                            transition={MOTION.springIndicator}
                            className="absolute inset-0 -z-10 rounded-lg bg-surface-hover"
                          />
                        )}
                        <span className="flex min-w-0 items-center gap-2.5">
                          <span className="shrink-0 text-fg-muted">
                            {renderIcon(item)}
                          </span>
                          <span className="truncate font-medium">
                            {item.label}
                          </span>
                        </span>
                        {item.hint && (
                          <span className="shrink-0 font-mono text-xs text-fg-muted">
                            {item.hint}
                          </span>
                        )}
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-border px-4 py-2 font-mono text-[11px] text-fg-muted">
              <span>↑↓ navigate · ↵ select</span>
              <span>esc close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
