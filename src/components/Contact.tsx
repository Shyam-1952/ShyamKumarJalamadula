import { motion } from "framer-motion";
import { useState, type FormEvent } from "react";
import { profile } from "../data/profile";
import { copyToClipboard } from "../utils/clipboard";
import { CopyButton } from "./CopyButton";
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
import { EASE_OUT } from "./MotionPrimitives";
import { Section } from "./Section";

const DEFAULT_SUBJECT = `Opportunity for ${profile.title}`;

export const Contact = () => {
  const [phoneVisible, setPhoneVisible] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState(DEFAULT_SUBJECT);
  const [message, setMessage] = useState("");
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const buildBody = () => {
    const lines = [
      message.trim() || `Hi ${profile.name},`,
      "",
      ...(senderName.trim() ? [`From: ${senderName.trim()}`] : []),
      ...(senderEmail.trim() ? [`Reply-to: ${senderEmail.trim()}`] : [])
    ];
    return lines.join("\n").trim();
  };

  const getGmailUrl = (su = subject, body = buildBody()) =>
    `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      profile.email
    )}&su=${encodeURIComponent(su.trim() || DEFAULT_SUBJECT)}&body=${encodeURIComponent(
      body
    )}`;

  const getMailtoUrl = (su = subject, body = buildBody()) =>
    `mailto:${profile.email}?subject=${encodeURIComponent(
      su.trim() || DEFAULT_SUBJECT
    )}&body=${encodeURIComponent(body)}`;

  const handleSendViaGmail = (e: FormEvent) => {
    e.preventDefault();
    if (!message.trim()) {
      setFeedback({
        type: "error",
        text: "Please write a short message before sending."
      });
      return;
    }

    const url = getGmailUrl();
    const opened = window.open(url, "_blank", "noopener,noreferrer");
    if (opened) {
      setFeedback({
        type: "success",
        text: "Opened Gmail compose with your message ready to send."
      });
    } else {
      window.location.href = getMailtoUrl();
      setFeedback({
        type: "success",
        text: "Popup blocked—opening your default mail app instead."
      });
    }
  };

  const handleCopyDraft = async () => {
    const draft = [
      `To: ${profile.email}`,
      `Subject: ${subject.trim() || DEFAULT_SUBJECT}`,
      "",
      buildBody()
    ].join("\n");
    const ok = await copyToClipboard(draft);
    setFeedback(
      ok
        ? { type: "success", text: "Message draft copied to clipboard." }
        : {
            type: "error",
            text: `Could not copy automatically. Email: ${profile.email}`
          }
    );
  };

  const inputClass =
    "w-full rounded-xl border border-slate-700/80 bg-[#060a14] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-400 transition focus:border-sky-400 focus:outline-none";

  return (
    <Section
      id="contact"
      index="04"
      eyebrow="Let's work together"
      title="Let's connect for opportunities"
      description="Open to software support, DevOps, cloud, and platform engineering roles—ready to join immediately."
    >
      <div className="grid items-start gap-6 lg:grid-cols-[1.2fr,0.9fr]">
        {/* Working email composer wrapped in sleek 1px gradient border frame */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="gradient-frame shadow-xl shadow-sky-950/20"
        >
        <form
          onSubmit={handleSendViaGmail}
          className="card-surface top-accent-line space-y-4 border-0 p-6 sm:p-8"
          noValidate
        >
          <div className="space-y-1">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-sky-400">
              Send a Message
            </p>
            <p className="text-sm leading-relaxed text-slate-300">
              Write your note below—it opens pre-filled in Gmail (no desktop
              mail app required), or use your default email app.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="contact-name"
                className="block font-mono text-xs text-slate-300"
              >
                Your name
              </label>
              <input
                id="contact-name"
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Recruiter or hiring manager"
                className={inputClass}
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-email"
                className="block font-mono text-xs text-slate-300"
              >
                Your email
              </label>
              <input
                id="contact-email"
                type="email"
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="you@company.com"
                className={inputClass}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="contact-subject"
              className="block font-mono text-xs text-slate-300"
            >
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="contact-message"
              className="block font-mono text-xs text-slate-300"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (feedback) setFeedback(null);
              }}
              placeholder={`Hi ${profile.name}, we'd love to discuss an opportunity with you...`}
              className={`${inputClass} resize-y`}
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <motion.button
              type="submit"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-300"
            >
              <IconMail className="h-4 w-4" />
              <span>Send via Gmail</span>
              <IconArrowUpRight className="h-4 w-4" />
            </motion.button>

            <motion.a
              href={getMailtoUrl()}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-surface-elevated px-4 py-3 text-sm font-medium text-slate-100 transition-colors hover:border-sky-400/50 hover:text-sky-200"
            >
              <span>Mail App</span>
            </motion.a>

            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleCopyDraft}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-surface-elevated px-4 py-3 text-sm font-medium text-slate-100 transition-colors hover:border-emerald-400/50 hover:text-emerald-200"
            >
              <IconCopy className="h-4 w-4" />
              <span>Copy draft</span>
            </motion.button>
          </div>

          {feedback && (
            <p
              role="status"
              aria-live="polite"
              className={`inline-flex items-center gap-2 text-xs font-medium ${
                feedback.type === "error"
                  ? "text-amber-300"
                  : "text-emerald-300"
              }`}
            >
              {feedback.type === "success" && (
                <IconCheck className="h-3.5 w-3.5 shrink-0" />
              )}
              <span>{feedback.text}</span>
            </p>
          )}
        </form>
        </motion.div>

        {/* Direct contact channels */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, delay: 0.1, ease: EASE_OUT }}
          className="card-surface top-accent-line space-y-4 p-6 sm:p-8"
        >
          <div className="space-y-1">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-slate-400">
              Direct Channels
            </p>
            <p className="inline-flex items-center gap-2 text-sm text-slate-300">
              <IconMapPin className="h-4 w-4 shrink-0 text-sky-400" />
              <span>
                {profile.location} · Work mode: {profile.workModes}
              </span>
            </p>
          </div>

          {/* Email */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800/90 bg-[#060a14] p-4">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-sky-500/25 bg-sky-500/10 text-sky-400">
                <IconMail className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-xs text-slate-400">Email</p>
                <a
                  href={getGmailUrl(DEFAULT_SUBJECT, "")}
                  target="_blank"
                  rel="noreferrer"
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
        </motion.div>
      </div>
    </Section>
  );
};
