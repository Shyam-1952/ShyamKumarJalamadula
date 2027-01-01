import { type ReactNode } from "react";
import { CopyButton } from "./CopyButton";

type CodeBlockProps = {
  filename: string;
  language: "yaml" | "hcl" | "groovy";
  code: string;
  label?: string;
};

type TokenRule = {
  pattern: RegExp;
  colorVar: string;
  weight?: string;
};

const KEYWORDS: Record<CodeBlockProps["language"], Set<string>> = {
  yaml: new Set(["true", "false", "null", "yes", "no", "on", "off"]),
  hcl: new Set([
    "module",
    "resource",
    "variable",
    "locals",
    "output",
    "provider",
    "terraform",
    "data",
    "for_each",
    "backend",
    "required_providers",
    "features",
    "true",
    "false"
  ]),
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
    "withSonarQubeEnv",
    "timeout",
    "waitForQualityGate",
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
  { pattern: /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/, colorVar: "var(--code-str)" },
  { pattern: /\$\{\{?[^}]+\}?\}|\$[A-Z_][A-Z0-9_]*/, colorVar: "var(--code-var)" },
  { pattern: /\b\d+(?:\.\d+)*\b/, colorVar: "var(--code-num)" },
  { pattern: /[A-Za-z_][A-Za-z0-9_.-]*(?=\s*:)/, colorVar: "var(--code-key)" },
  { pattern: /[A-Za-z_][A-Za-z0-9_-]*(?=\s*=)/, colorVar: "var(--code-key)" },
  { pattern: /[A-Za-z_][A-Za-z0-9_]*/, colorVar: "var(--code-text)" },
  { pattern: /[{}\[\](),:=]+/, colorVar: "var(--code-line)" }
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
        <span key={`t-${keyOffset}-${lastIndex}`} style={{ color: "var(--code-text)" }}>
          {text.slice(lastIndex, match.index)}
        </span>
      );
    }

    const token = match[0];
    let color = "var(--code-text)";
    let fontWeight: number | undefined;
    for (let i = 0; i < TOKEN_RULES.length; i++) {
      if (match[i + 1] !== undefined) {
        if (i === 5) {
          if (KEYWORDS[language].has(token)) {
            color = "var(--code-key)";
            fontWeight = 500;
          }
        } else {
          color = TOKEN_RULES[i].colorVar;
        }
        break;
      }
    }

    nodes.push(
      <span key={`k-${keyOffset}-${match.index}`} style={{ color, fontWeight }}>
        {token}
      </span>
    );
    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    nodes.push(
      <span key={`r-${keyOffset}-${lastIndex}`} style={{ color: "var(--code-text)" }}>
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
    return (
      <span className="italic" style={{ color: "var(--code-comment)" }}>
        {line}
      </span>
    );
  }

  if (commentIndex > 0) {
    return (
      <>
        {tokenizeSegment(line.slice(0, commentIndex), language, 0)}
        <span className="italic" style={{ color: "var(--code-comment)" }}>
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
  const lines = code.split("\n");

  return (
    <div className="code-plate overflow-hidden rounded-xl">
      <div className="code-plate-header flex flex-wrap items-center justify-between gap-2 px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className="rounded px-1.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wide"
            style={{
              backgroundColor: "rgba(91, 162, 245, 0.14)",
              color: "#7db7f8"
            }}
          >
            {language}
          </span>
          <span className="truncate font-mono text-xs font-medium text-[#e6e8ec]">
            {filename}
          </span>
          {label && (
            <span className="hidden truncate font-mono text-[11px] text-[#9aa1ae] md:inline">
              · {label}
            </span>
          )}
        </div>
        <CopyButton value={code} label={`Copy ${filename} snippet`} tone="code" />
      </div>
      <div className="overflow-x-auto p-4">
        <pre className="font-mono text-xs leading-6 sm:text-[13px]">
          <code>
            {lines.map((line, idx) => (
              <div key={`${idx}-${line.slice(0, 12)}`} className="flex">
                <span
                  aria-hidden="true"
                  className="tabular-nums mr-4 w-6 shrink-0 select-none text-right"
                  style={{ color: "var(--code-line)" }}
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
