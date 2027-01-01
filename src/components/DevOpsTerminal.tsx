import { useRef, useState, type FormEvent } from "react";
import { experiences } from "../data/experience";
import { profile } from "../data/profile";
import { skillCategories } from "../data/skills";

type HistoryEntry = {
  cmd: string;
  lines: string[];
};

const COMMAND_HELP = [
  "whoami     — role, focus & location",
  "skills     — list technical domains",
  "experience — current production role",
  "contact    — direct email, phone & GitHub",
  "rings      — replay the 10-ring intro",
  "clear      — clear output"
];

export const DevOpsTerminal = ({ onReplayIntro }: { onReplayIntro: () => void }) => {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<HistoryEntry[]>([
    { cmd: "whoami", lines: [`${profile.name} · ${profile.roleTitle}`, `${profile.focusArea} · ${profile.location}`] }
  ]);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleRun = (e: FormEvent) => {
    e.preventDefault();
    const raw = input.trim();
    const cmd = raw.toLowerCase();
    setInput("");
    if (!cmd) return;

    if (cmd === "clear") {
      setHistory([]);
      return;
    }

    if (cmd === "rings" || cmd === "replay") {
      setHistory((prev) => [...prev, { cmd: raw, lines: ["Launching Ten Infrastructure Rings..."] }]);
      window.scrollTo({ top: 0, behavior: "auto" });
      window.setTimeout(onReplayIntro, 80);
      return;
    }

    let lines: string[];
    switch (cmd) {
      case "help":
        lines = COMMAND_HELP;
        break;
      case "whoami":
        lines = [
          `${profile.name}`,
          `${profile.roleTitle} — ${profile.focusArea}`,
          `Location: ${profile.location} | Availability: ${profile.availability}`
        ];
        break;
      case "skills":
        lines = skillCategories.map((c) => `${c.name}: ${c.items.join(", ")}`);
        break;
      case "experience":
        lines = experiences.flatMap((ex) => [
          `${ex.role} @ ${ex.company} (${ex.period})`,
          ...ex.highlights.map((h) => `  • ${h}`)
        ]);
        break;
      case "contact":
        lines = [
          `Email:  ${profile.email}`,
          `Phone:  ${profile.phone}`,
          `GitHub: ${profile.githubUrl}`
        ];
        break;
      default:
        lines = [`Unknown command: "${raw}". Type "help" for available commands.`];
    }

    setHistory((prev) => [...prev.slice(-6), { cmd: raw, lines }]);
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="code-frame overflow-hidden rounded-lg font-mono text-xs"
    >
      <div className="code-frame-header flex items-center justify-between px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#3f3f46]" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#3f3f46]" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#3f3f46]" aria-hidden="true" />
          <span className="ml-2 text-[#e2e8f0]">shyam@azure-ops ~</span>
        </div>
        <span className="text-[11px] text-[#8c99af]">type "help"</span>
      </div>

      <div className="max-h-[210px] space-y-3 overflow-y-auto p-4 leading-relaxed">
        {history.map((entry, idx) => (
          <div key={`${entry.cmd}-${idx}`} className="space-y-1">
            <p className="text-[#7dd3fc]">
              <span className="text-[#34d399]">$</span> {entry.cmd}
            </p>
            {entry.lines.map((line, i) => (
              <p key={i} className="whitespace-pre-wrap text-[#cbd5e1]">
                {line}
              </p>
            ))}
          </div>
        ))}

        <form onSubmit={handleRun} className="flex items-center gap-2">
          <label htmlFor="cli-input" className="sr-only">
            Interactive portfolio command line
          </label>
          <span className="text-[#34d399]" aria-hidden="true">$</span>
          <input
            ref={inputRef}
            id="cli-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="help, skills, experience, contact, rings..."
            autoComplete="off"
            spellCheck={false}
            className="w-full bg-transparent text-[#f4f6fa] placeholder:text-[#64748b] focus:outline-none"
          />
        </form>
      </div>
    </div>
  );
};
