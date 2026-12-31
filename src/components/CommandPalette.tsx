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
  IconGitHub,
  IconMoon,
  IconPlay,
  IconSearch,
  IconSun,
  IconX
} from "./Icons";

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
  group: "Navigation" | "Actions";
  label: string;
  hint?: string;
  keywords: string;
  icon: "nav" | "copy" | "theme" | "print" | "github" | "replay";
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
        group: "Navigation" as const,
        label: `Go to ${link.label}`,
        hint: `#${link.id}`,
        keywords: `${link.label} section jump scroll`,
        icon: "nav" as const,
        action: () => {
          onNavigate(link.id);
          const el = document.getElementById(link.id);
          el?.scrollIntoView({ behavior: "smooth" });
          onClose();
        }
      })),
      {
        id: "action-copy-email",
        group: "Actions",
        label: copiedEmail ? "Email copied to clipboard" : "Copy email address",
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
            }, 650);
          }
        }
      },
      {
        id: "action-theme",
        group: "Actions",
        label: `Switch to ${theme === "dark" ? "Light" : "Dark"} mode`,
        hint: theme === "dark" ? "Dark active" : "Light active",
        keywords: "theme dark light mode appearance color",
        icon: "theme",
        action: () => {
          onToggleTheme();
          onClose();
        }
      },
      {
        id: "action-print-resume",
        group: "Actions",
        label: "Print / Save Resume as PDF",
        hint: "Ctrl+P",
        keywords: "resume cv pdf download print export",
        icon: "print",
        action: () => {
          onClose();
          window.setTimeout(() => window.print(), 180);
        }
      },
      {
        id: "action-replay-intro",
        group: "Actions",
        label: "Replay cinematic intro",
        hint: "3D rings",
        keywords: "intro animation replay ten rings opening cinematic",
        icon: "replay",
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
        keywords: "github code repos open external",
        icon: "github",
        action: () => {
          window.open(profile.githubUrl, "_blank", "noopener,noreferrer");
          onClose();
        }
      }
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
      setActiveIndex((prev) =>
        filtered.length ? (prev + 1) % filtered.length : 0
      );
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
      return copiedEmail ? (
        <IconCheck className="h-4 w-4 text-emerald-400" />
      ) : (
        <IconCopy className="h-4 w-4" />
      );
    }
    if (item.icon === "theme") {
      return theme === "dark" ? (
        <IconSun className="h-4 w-4" />
      ) : (
        <IconMoon className="h-4 w-4" />
      );
    }
    if (item.icon === "print") return <IconDownload className="h-4 w-4" />;
    if (item.icon === "replay") return <IconPlay className="h-4 w-4" />;
    if (item.icon === "github") return <IconGitHub className="h-4 w-4" />;
    return <IconArrowUpRight className="h-4 w-4" />;
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="no-print fixed inset-0 z-[70] flex items-start justify-center bg-slate-950/65 px-4 pt-[12vh] backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyDown}
            className="card-surface w-full max-w-lg overflow-hidden shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-slate-800/80 px-4 py-3.5">
              <IconSearch className="h-4 w-4 shrink-0 text-slate-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sections or actions..."
                className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded-md border border-slate-700/80 p-1 text-slate-400 transition hover:text-slate-100"
              >
                <IconX className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="max-h-[340px] overflow-y-auto p-2" role="listbox">
              {filtered.length === 0 ? (
                <p className="px-3 py-8 text-center text-sm text-slate-400">
                  No matching commands for &ldquo;{query}&rdquo;.
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const selected = idx === activeIndex;
                  const showGroup =
                    idx === 0 || filtered[idx - 1].group !== item.group;
                  return (
                    <div key={item.id}>
                      {showGroup && (
                        <p className="px-3 pb-1.5 pt-2 font-mono text-xs uppercase tracking-[0.14em] text-slate-400">
                          {item.group}
                        </p>
                      )}
                      <button
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={item.action}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                          selected
                            ? "bg-sky-500/15 text-sky-200"
                            : "text-slate-200 hover:bg-slate-800/50"
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          <span className="shrink-0 text-sky-400">
                            {renderIcon(item)}
                          </span>
                          <span className="truncate font-medium">
                            {item.label}
                          </span>
                        </span>
                        {item.hint && (
                          <span className="shrink-0 font-mono text-xs text-slate-400">
                            {item.hint}
                          </span>
                        )}
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-slate-800/80 px-4 py-2 font-mono text-xs text-slate-400">
              <span>↑↓ navigate · ↵ select</span>
              <span>esc close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
