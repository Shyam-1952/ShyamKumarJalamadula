import { useState } from "react";
import { profile } from "../data/profile";
import { copyToClipboard } from "../utils/clipboard";
import {
  IconArrowUpRight,
  IconCheck,
  IconCopy,
  IconEye,
  IconGitHub,
  IconMail,
  IconMapPin,
  IconPhone
} from "./Icons";
import { Section } from "./Section";

type CopyState = { field: "email" | "phone"; ok: boolean } | null;

export const Contact = () => {
  const [copyState, setCopyState] = useState<CopyState>(null);
  const [phoneVisible, setPhoneVisible] = useState(false);

  const copyText = async (value: string, field: "email" | "phone") => {
    const ok = await copyToClipboard(value);
    setCopyState({ field, ok });
    window.setTimeout(() => setCopyState(null), 2000);
  };

  return (
    <Section
      id="contact"
      index="05"
      eyebrow="Let's work together"
      title="Let's connect for opportunities"
      description="Immediate joiner based in Angamaly, Kerala—open to software support, DevOps, cloud, and platform engineering roles across any work mode."
    >
      <div className="grid gap-6 lg:grid-cols-[1.1fr,1fr]">
        {/* Availability summary card */}
        <div className="card-surface flex flex-col justify-between gap-6 p-6 sm:p-8">
          <div className="space-y-4">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-xs font-medium text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
              {profile.availability}
            </span>
            <p className="text-base leading-relaxed text-slate-200">
              Currently working as{" "}
              <span className="font-semibold text-slate-50">
                {profile.title}
              </span>{" "}
              with hands-on experience keeping Azure environments reproducible,
              delivery pipelines fast, and AKS workloads observable.
            </p>
            <p className="inline-flex items-center gap-2 text-sm text-slate-400">
              <IconMapPin className="h-4 w-4 text-sky-400" />
              <span>
                {profile.location} · {profile.workModes}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={`mailto:${profile.email}?subject=Opportunity%20for%20Executive%20-%20Software%20Support`}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
            >
              <IconMail className="h-4 w-4" />
              <span>Send an email</span>
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-surface-elevated px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-sky-400/50 hover:text-white"
            >
              <IconGitHub className="h-4 w-4" />
              <span>GitHub</span>
              <IconArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Direct contact details */}
        <div className="card-surface space-y-4 p-6 sm:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-slate-400">
            Direct Channels
          </p>

          {/* Email */}
          <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-800/90 bg-[#060a14] p-4">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-sky-500/25 bg-sky-500/10 text-sky-400">
                <IconMail className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-xs text-slate-400">Email</p>
                <a
                  href={`mailto:${profile.email}`}
                  className="block truncate text-sm font-medium text-slate-100 hover:text-sky-300"
                >
                  {profile.email}
                </a>
              </div>
            </div>
            <button
              type="button"
              onClick={() => copyText(profile.email, "email")}
              aria-live="polite"
              aria-label="Copy email address"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-200 transition hover:border-sky-500/50 hover:text-sky-200"
            >
              {copyState?.field === "email" && copyState.ok ? (
                <>
                  <IconCheck className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-300">Copied</span>
                </>
              ) : copyState?.field === "email" && !copyState.ok ? (
                <span className="text-amber-300">Copy failed</span>
              ) : (
                <>
                  <IconCopy className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Phone (click-to-reveal to discourage automated scraping) */}
          <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-800/90 bg-[#060a14] p-4">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
                <IconPhone className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-xs text-slate-400">Phone</p>
                {phoneVisible ? (
                  <a
                    href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                    className="block truncate text-sm font-medium text-slate-100 hover:text-emerald-300"
                  >
                    {profile.phone}
                  </a>
                ) : (
                  <p className="font-mono text-sm text-slate-300">
                    +91 ••••• ••260
                  </p>
                )}
              </div>
            </div>
            {phoneVisible ? (
              <button
                type="button"
                onClick={() => copyText(profile.phone, "phone")}
                aria-live="polite"
                aria-label="Copy phone number"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-200 transition hover:border-emerald-500/50 hover:text-emerald-200"
              >
                {copyState?.field === "phone" && copyState.ok ? (
                  <>
                    <IconCheck className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Copied</span>
                  </>
                ) : copyState?.field === "phone" && !copyState.ok ? (
                  <span className="text-amber-300">Copy failed</span>
                ) : (
                  <>
                    <IconCopy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setPhoneVisible(true)}
                aria-label="Reveal phone number"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-200 transition hover:border-sky-500/50 hover:text-sky-200"
              >
                <IconEye className="h-3.5 w-3.5" />
                <span>Reveal</span>
              </button>
            )}
          </div>

          {/* GitHub */}
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between gap-3 rounded-xl border border-slate-800/90 bg-[#060a14] p-4 transition hover:border-sky-500/40"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900 text-slate-100">
                <IconGitHub className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-xs text-slate-400">GitHub</p>
                <p className="truncate text-sm font-medium text-sky-300">
                  {profile.githubLabel}
                </p>
              </div>
            </div>
            <IconArrowUpRight className="h-4 w-4 shrink-0 text-slate-400" />
          </a>
        </div>
      </div>
    </Section>
  );
};
