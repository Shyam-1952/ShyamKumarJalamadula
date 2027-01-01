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
      ? "border-[#303642] bg-[#1a1f28] text-[#d5d9e2] hover:border-[#5ba2f5]/60 hover:text-white"
      : "border-hairline bg-surface text-ink-secondary hover:border-hairline-strong hover:text-ink";

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      aria-label={label}
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs font-medium transition-colors ${baseClass}`}
    >
      {status === "copied" ? (
        <>
          <IconCheck className="h-3.5 w-3.5 text-[#48c094]" />
          <span className={tone === "code" ? "text-[#78d5b0]" : "text-ok"}>
            Copied
          </span>
        </>
      ) : status === "error" ? (
        <span className={tone === "code" ? "text-[#edc076]" : "text-warn"}>
          Failed
        </span>
      ) : (
        <>
          <IconCopy className="h-3.5 w-3.5" />
          <span>Copy</span>
        </>
      )}
    </button>
  );
};
