import { useState } from "react";
import { copyToClipboard } from "../utils/clipboard";
import { IconCheck, IconCopy } from "./Icons";

type CopyButtonProps = {
  value: string;
  label: string;
  tone?: "default" | "code";
};

export const CopyButton = ({
  value,
  label,
  tone = "default"
}: CopyButtonProps) => {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  const handleCopy = async () => {
    const ok = await copyToClipboard(value);
    setStatus(ok ? "copied" : "error");
    window.setTimeout(() => setStatus("idle"), 2000);
  };

  const baseClass =
    tone === "code"
      ? "border-[#32322d] bg-[#1f1f1b] text-[#e6e2d8] hover:border-[#8fb4ff] hover:text-white"
      : "border-rule text-ink-secondary hover:border-ink hover:text-ink";

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      aria-label={label}
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium transition-colors ${baseClass}`}
    >
      {status === "copied" ? (
        <>
          <IconCheck className="h-3 w-3 text-[#50c496]" />
          <span className={tone === "code" ? "text-[#7fd4b1]" : "text-ok"}>
            Copied
          </span>
        </>
      ) : status === "error" ? (
        <span className={tone === "code" ? "text-[#edc078]" : "text-warn"}>
          Failed
        </span>
      ) : (
        <>
          <IconCopy className="h-3 w-3" />
          <span>Copy</span>
        </>
      )}
    </button>
  );
};
