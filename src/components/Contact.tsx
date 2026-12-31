import { useState } from "react";
import { profile } from "../data/profile";
import { CopyButton } from "./CopyButton";
import {
  IconArrowUpRight,
  IconEye,
  IconGitHub,
  IconMail,
  IconMapPin,
  IconPhone
} from "./Icons";
import { Section } from "./Section";

export const Contact = () => {
  const [phoneVisible, setPhoneVisible] = useState(false);

  return (
    <Section
      id="contact"
      index="04"
      eyebrow="Let's work together"
      title="Let's connect for opportunities"
      description="Open to software support, DevOps, cloud, and platform engineering roles—ready to join immediately."
    >
      <div className="grid gap-6 lg:grid-cols-[1.1fr,1fr]">
        {/* Reach-out summary card */}
        <div className="card-surface flex flex-col justify-between gap-6 p-6 sm:p-8">
          <div className="space-y-4">
            <p className="text-base leading-relaxed text-slate-200">
              Whether you&apos;re hiring for a production support or cloud
              delivery team—or want to discuss Azure, Terraform, and AKS
              workflows—feel free to send a note.
            </p>
            <p className="inline-flex items-center gap-2 text-sm text-slate-400">
              <IconMapPin className="h-4 w-4 shrink-0 text-sky-400" />
              <span>
                {profile.location} · Work mode: {profile.workModes}
              </span>
            </p>
          </div>

          <div className="pt-2">
            <a
              href={`mailto:${profile.email}?subject=Opportunity%20for%20Executive%20-%20Software%20Support`}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
            >
              <IconMail className="h-4 w-4" />
              <span>Send an email</span>
            </a>
          </div>
        </div>

        {/* Direct contact channels (single source, no duplicate buttons) */}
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
            <CopyButton value={profile.email} label="Copy email address" />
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
              <CopyButton
                value={profile.phone}
                label="Copy phone number"
                variant="emerald"
              />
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
