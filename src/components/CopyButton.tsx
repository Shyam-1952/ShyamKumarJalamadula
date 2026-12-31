import { useState } from "react";
import { copyToClipboard } from "../utils/clipboard";
import { IconCheck, IconCopy } from "./Icons";

type CopyButtonProps = {
  value: string;
  label: string;
  variant?: "default" | "emerald";
};

/**
 * Reusable clipboard copy control with legacy fallback and accessible feedback.
 */
export const CopyButton = ({
  value,
  label,
  variant = "default"
}: CopyButtonProps) => {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  const handleCopy = async () => {
    const ok = await copyToClipboard(value);
    setStatus(ok ? "copied" : "error");
    window.setTimeout(() => setStatus("idle"), 2000);
  };

  const hoverClass =
    variant === "emerald"
      ? "hover:border-emerald-500/50 hover:text-emerald-200"
      : "hover:border-sky-500/50 hover:text-sky-200";

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      aria-label={label}
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-200 transition ${hoverClass}`}
    >
      {status === "copied" ? (
        <>
          <IconCheck className="h-3.5 w-3.5 text-emerald-400" />
          <span className="text-emerald-300">Copied</span>
        </>
      ) : status === "error" ? (
        <span className="text-amber-300">Copy failed</span>
      ) : (
        <>
          <IconCopy className="h-3.5 w-3.5" />
          <span>Copy</span>
        </>
      )}
    </button>
  );
};
