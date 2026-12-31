import { useState, type ReactNode } from "react";
import { IconCheck, IconCopy } from "./Icons";

type CodeBlockProps = {
  filename: string;
  language: "yaml" | "hcl" | "groovy";
  code: string;
  label?: string;
};

const highlightLine = (line: string, language: CodeBlockProps["language"]): ReactNode => {
  const trimmed = line.trimStart();
  if (trimmed.startsWith("#") || trimmed.startsWith("//")) {
    return <span className="text-slate-400 italic">{line}</span>;
  }

  if (language === "yaml") {
    const match = line.match(/^(\s*-?\s*)([A-Za-z0-9_.-]+)(:)(\s.*)?$/);
    if (match) {
      const [, indent, key, colon, rest = ""] = match;
      return (
        <>
          <span>{indent}</span>
          <span className="text-sky-300">{key}</span>
          <span className="text-slate-400">{colon}</span>
          <span className="text-emerald-300">{rest}</span>
        </>
      );
    }
  }

  if (language === "hcl") {
    const blockMatch = line.match(/^(\s*)(module|resource|variable|locals)(\s+)("[^"]+")(\s*\{)?$/);
    if (blockMatch) {
      const [, indent, kw, sp, name, brace = ""] = blockMatch;
      return (
        <>
          <span>{indent}</span>
          <span className="text-sky-300">{kw}</span>
          <span>{sp}</span>
          <span className="text-emerald-300">{name}</span>
          <span className="text-slate-300">{brace}</span>
        </>
      );
    }
    const attrMatch = line.match(/^(\s*)([a-z_]+)(\s*=\s*)(.+)$/);
    if (attrMatch) {
      const [, indent, attr, eq, val] = attrMatch;
      return (
        <>
          <span>{indent}</span>
          <span className="text-sky-200">{attr}</span>
          <span className="text-slate-400">{eq}</span>
          <span className="text-emerald-300">{val}</span>
        </>
      );
    }
  }

  if (language === "groovy") {
    const stageMatch = line.match(/^(\s*)(pipeline|agent|environment|stages|stage|steps|withCredentials)(\b.*)$/);
    if (stageMatch) {
      const [, indent, kw, rest] = stageMatch;
      return (
        <>
          <span>{indent}</span>
          <span className="text-sky-300">{kw}</span>
          <span className="text-emerald-200">{rest}</span>
        </>
      );
    }
  }

  return <span className="text-slate-200">{line}</span>;
};

export const CodeBlock = ({ filename, language, code, label }: CodeBlockProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const lines = code.split("\n");

  return (
    <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#060a14]">
      <div className="flex items-center justify-between gap-3 border-b border-slate-800/90 bg-slate-900/70 px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
          </div>
          <span className="truncate font-mono text-xs text-slate-200">
            {filename}
          </span>
          {label && (
            <span className="hidden truncate rounded border border-slate-700/80 bg-slate-800/60 px-2 py-0.5 font-mono text-xs text-slate-300 sm:inline">
              {label}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy ${filename} snippet`}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-800/70 px-2.5 py-1 font-mono text-xs text-slate-200 transition hover:border-sky-500/50 hover:text-sky-200"
        >
          {copied ? (
            <>
              <IconCheck className="h-3.5 w-3.5 text-emerald-400" />
              <span className="text-emerald-300">Copied</span>
            </>
          ) : (
            <>
              <IconCopy className="h-3.5 w-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <div className="overflow-x-auto p-4">
        <pre className="font-mono text-xs leading-6 sm:text-[13px]">
          <code>
            {lines.map((line, idx) => (
              <div key={`${idx}-${line.slice(0, 12)}`} className="flex">
                <span
                  aria-hidden="true"
                  className="mr-4 w-5 shrink-0 select-none text-right text-slate-500"
                >
                  {idx + 1}
                </span>
                <span className="whitespace-pre">{highlightLine(line, language)}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
};
