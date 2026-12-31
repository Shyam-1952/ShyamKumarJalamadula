import { useState, type ReactNode } from "react";
import { copyToClipboard } from "../utils/clipboard";
import { IconCheck, IconCopy } from "./Icons";

type CodeBlockProps = {
  filename: string;
  language: "yaml" | "hcl" | "groovy";
  code: string;
  label?: string;
};

type TokenRule = {
  pattern: RegExp;
  className: string;
};

const KEYWORDS: Record<CodeBlockProps["language"], Set<string>> = {
  yaml: new Set(["true", "false", "null", "yes", "no", "on", "off"]),
  hcl: new Set(["module", "resource", "variable", "locals", "output", "provider", "terraform", "data", "for_each", "true", "false"]),
  groovy: new Set([
    "pipeline",
    "agent",
    "any",
    "environment",
    "stages",
    "stage",
    "steps",
    "withCredentials",
    "usernamePassword",
    "sh",
    "post",
    "always",
    "success",
    "failure",
    "def",
    "return"
  ])
};

const TOKEN_RULES: TokenRule[] = [
  { pattern: /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/, className: "text-emerald-300" },
  { pattern: /\$\{[^}]+\}|\$[A-Z_][A-Z0-9_]*/, className: "text-amber-300" },
  { pattern: /\b\d+(?:\.\d+)*\b/, className: "text-purple-300" },
  { pattern: /[A-Za-z_][A-Za-z0-9_.-]*(?=\s*:)/, className: "text-sky-300" },
  { pattern: /[A-Za-z_][A-Za-z0-9_-]*(?=\s*=)/, className: "text-sky-200" },
  { pattern: /[A-Za-z_][A-Za-z0-9_]*/, className: "" },
  { pattern: /[{}\[\](),:=]+/, className: "text-slate-400" }
];

const MASTER_TOKEN_RE = new RegExp(
  TOKEN_RULES.map((r) => `(${r.pattern.source})`).join("|"),
  "g"
);

const tokenizeSegment = (
  text: string,
  language: CodeBlockProps["language"],
  keyOffset: number
): ReactNode[] => {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  MASTER_TOKEN_RE.lastIndex = 0;

  while ((match = MASTER_TOKEN_RE.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(
        <span key={`t-${keyOffset}-${lastIndex}`} className="text-slate-200">
          {text.slice(lastIndex, match.index)}
        </span>
      );
    }

    const token = match[0];
    let cls = "text-slate-200";
    for (let i = 0; i < TOKEN_RULES.length; i++) {
      if (match[i + 1] !== undefined) {
        if (i === 5) {
          cls = KEYWORDS[language].has(token)
            ? "text-sky-300 font-medium"
            : "text-slate-200";
        } else {
          cls = TOKEN_RULES[i].className;
        }
        break;
      }
    }

    nodes.push(
      <span key={`k-${keyOffset}-${match.index}`} className={cls}>
        {token}
      </span>
    );
    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    nodes.push(
      <span key={`r-${keyOffset}-${lastIndex}`} className="text-slate-200">
        {text.slice(lastIndex)}
      </span>
    );
  }

  return nodes;
};

const highlightLine = (
  line: string,
  language: CodeBlockProps["language"]
): ReactNode => {
  // Split trailing line comment while ignoring # or // inside quotes
  let inSingle = false;
  let inDouble = false;
  let commentIndex = -1;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    const prev = line[i - 1];
    if (ch === "'" && !inDouble && prev !== "\\") inSingle = !inSingle;
    else if (ch === '"' && !inSingle && prev !== "\\") inDouble = !inDouble;
    else if (!inSingle && !inDouble) {
      if (ch === "#" && language !== "groovy") {
        commentIndex = i;
        break;
      }
      if (ch === "/" && line[i + 1] === "/" && language !== "yaml") {
        commentIndex = i;
        break;
      }
    }
  }

  if (commentIndex === 0) {
    return <span className="italic text-slate-400">{line}</span>;
  }

  if (commentIndex > 0) {
    return (
      <>
        {tokenizeSegment(line.slice(0, commentIndex), language, 0)}
        <span className="italic text-slate-400">
          {line.slice(commentIndex)}
        </span>
      </>
    );
  }

  return tokenizeSegment(line, language, 0);
};

export const CodeBlock = ({
  filename,
  language,
  code,
  label
}: CodeBlockProps) => {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  const handleCopy = async () => {
    const ok = await copyToClipboard(code);
    setStatus(ok ? "copied" : "error");
    window.setTimeout(() => setStatus("idle"), 2000);
  };

  const lines = code.split("\n");

  return (
    <div className="keep-dark overflow-hidden rounded-xl border border-slate-800 bg-[#060a14]">
      <div className="keep-dark-header flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/90 bg-slate-900/70 px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="rounded bg-sky-500/15 px-1.5 py-0.5 font-mono text-xs uppercase text-sky-300">
            {language}
          </span>
          <span className="truncate font-mono text-xs text-slate-100">
            {filename}
          </span>
          {label && (
            <span className="hidden truncate rounded border border-slate-700/80 bg-slate-800/60 px-2 py-0.5 font-mono text-xs text-slate-300 md:inline">
              {label}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-live="polite"
          aria-label={`Copy ${filename} snippet`}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-800/70 px-2.5 py-1 font-mono text-xs text-slate-200 transition hover:border-sky-500/50 hover:text-sky-200"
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
                <span className="whitespace-pre">
                  {highlightLine(line, language)}
                </span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
};
