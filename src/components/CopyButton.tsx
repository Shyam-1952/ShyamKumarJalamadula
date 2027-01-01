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

  if (tone === "code") {
    return (
      <button
        type="button"
        onClick={handleCopy}
        aria-live="polite"
        aria-label={label}
        className="inline-flex h-7 shrink-0 items-center gap-1.5 rounded-md border border-[#3f3f46] bg-[#18181b] px-2.5 font-mono text-[11px] font-medium text-[#e4e4e7] transition-colors hover:border-[#71717a] hover:text-white"
      >
        {status === "copied" ? (
          <>
            <IconCheck className="h-3.5 w-3.5 text-[#34d399]" />
            <span className="text-[#6ee7b7]">Copied</span>
          </>
        ) : status === "error" ? (
          <span className="text-[#fcd34d]">Failed</span>
        ) : (
          <>
            <IconCopy className="h-3.5 w-3.5" />
            <span>Copy</span>
          </>
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      aria-label={label}
      className="btn-sm shrink-0"
    >
      {status === "copied" ? (
        <>
          <IconCheck className="h-3.5 w-3.5 text-positive" />
          <span className="text-positive">Copied</span>
        </>
      ) : status === "error" ? (
        <span>Failed</span>
      ) : (
        <>
          <IconCopy className="h-3.5 w-3.5" />
          <span>Copy</span>
        </>
      )}
    </button>
  );
};
