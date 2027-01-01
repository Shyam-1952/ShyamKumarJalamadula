import { useState, type FormEvent } from "react";
import { profile } from "../data/profile";
import { copyToClipboard } from "../utils/clipboard";
import { CopyButton } from "./CopyButton";
import {
  IconArrowUpRight,
  IconCheck,
  IconCopy,
  IconGitHub,
  IconLinkedIn,
  IconMail,
  IconMapPin,
  IconPhone
} from "./Icons";
import { Section } from "./Section";

const DEFAULT_SUBJECT = `Opportunity · ${profile.focusArea}`;

export const Contact = () => {
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState(DEFAULT_SUBJECT);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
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

  const getOutlookUrl = (su = subject, body = buildBody()) =>
    `https://outlook.office.com/mail/deeplink/compose?to=${encodeURIComponent(
      profile.email
    )}&subject=${encodeURIComponent(
      su.trim() || DEFAULT_SUBJECT
    )}&body=${encodeURIComponent(body)}`;

  const getMailtoUrl = (su = subject, body = buildBody()) =>
    `mailto:${profile.email}?subject=${encodeURIComponent(
      su.trim() || DEFAULT_SUBJECT
    )}&body=${encodeURIComponent(body)}`;

  const validateForm = () => {
    if (
      senderEmail.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim())
    ) {
      setFeedback({
        type: "error",
        text: "Please enter a valid reply-to email address."
      });
      return false;
    }
    if (!message.trim()) {
      setFeedback({
        type: "error",
        text: "Please add a short message before continuing."
      });
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Optional live backend endpoint (e.g., Formspree / Web3Forms)
    if (profile.formEndpoint) {
      setSubmitting(true);
      setFeedback(null);
      try {
        const res = await fetch(profile.formEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            name: senderName.trim(),
            email: senderEmail.trim(),
            subject: subject.trim() || DEFAULT_SUBJECT,
            message: message.trim()
          })
        });
        if (!res.ok) throw new Error("Request failed");
        setFeedback({
          type: "success",
          text: "Message sent. Thank you for reaching out."
        });
        setSenderName("");
        setSenderEmail("");
        setSubject(DEFAULT_SUBJECT);
        setMessage("");
      } catch {
        setFeedback({
          type: "error",
          text: `Could not send automatically. Please email ${profile.email} directly.`
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    const opened = window.open(getGmailUrl(), "_blank", "noopener,noreferrer");
    if (opened) {
      setFeedback({
        type: "success",
        text: "Opened a pre-filled Gmail compose tab—review and click Send there."
      });
    } else {
      window.location.href = getMailtoUrl();
      setFeedback({
        type: "success",
        text: "Popup blocked—opening your default mail app with the draft."
      });
    }
  };

  const handleOpenOutlook = () => {
    if (!validateForm()) return;
    const opened = window.open(getOutlookUrl(), "_blank", "noopener,noreferrer");
    setFeedback(
      opened
        ? {
            type: "success",
            text: "Opened a pre-filled Outlook compose tab—review and click Send there."
          }
        : {
            type: "error",
            text: "Popup blocked—use Mail App or Copy draft below."
          }
    );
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
    "w-full rounded-lg border border-hairline bg-surface-subtle px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-accent focus:outline-none";

  return (
    <Section
      id="contact"
      index="06"
      eyebrow="Contact"
      title="Get in touch"
      description="Open to software support, Azure infrastructure, DevOps, and platform engineering roles."
    >
      <div className="grid items-start gap-6 lg:grid-cols-12">
        {/* Email composer / direct form */}
        <form
          onSubmit={handleSubmit}
          className="no-print panel space-y-4 rounded-2xl p-6 sm:p-8 lg:col-span-7"
          noValidate
        >
          <div className="space-y-1">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              Compose Message
            </p>
            <p className="text-sm leading-relaxed text-ink-secondary">
              {profile.formEndpoint
                ? "Send a note directly from this form or use one of the direct channels."
                : "Draft your message below and open it pre-filled in Gmail, Outlook, or your default email client."}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="contact-name"
                className="block font-mono text-xs text-ink-secondary"
              >
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                autoComplete="name"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Recruiter or hiring manager"
                className={inputClass}
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-email"
                className="block font-mono text-xs text-ink-secondary"
              >
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                value={senderEmail}
                onChange={(e) => {
                  setSenderEmail(e.target.value);
                  if (feedback) setFeedback(null);
                }}
                placeholder="you@company.com"
                className={inputClass}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="contact-subject"
              className="block font-mono text-xs text-ink-secondary"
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
              className="block font-mono text-xs text-ink-secondary"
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
              placeholder={`Hi ${profile.name}, we'd like to discuss a role with you...`}
              className={`${inputClass} resize-y`}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="submit"
              disabled={submitting}
              className="btn-primary disabled:opacity-60"
            >
              <IconMail className="h-4 w-4" />
              <span>
                {profile.formEndpoint
                  ? submitting
                    ? "Sending..."
                    : "Send Message"
                  : "Open in Gmail"}
              </span>
              {!profile.formEndpoint && <IconArrowUpRight className="h-4 w-4" />}
            </button>

            {!profile.formEndpoint && (
              <button
                type="button"
                onClick={handleOpenOutlook}
                className="btn-secondary"
              >
                <span>Outlook</span>
                <IconArrowUpRight className="h-3.5 w-3.5" />
              </button>
            )}

            <a href={getMailtoUrl()} className="btn-secondary">
              <span>Mail App</span>
            </a>

            <button
              type="button"
              onClick={handleCopyDraft}
              className="btn-secondary"
            >
              <IconCopy className="h-4 w-4" />
              <span>Copy draft</span>
            </button>
          </div>

          {feedback && (
            <p
              role="status"
              aria-live="polite"
              className={`inline-flex items-center gap-2 text-xs font-medium ${
                feedback.type === "error" ? "text-warn" : "text-ok"
              }`}
            >
              {feedback.type === "success" && (
                <IconCheck className="h-3.5 w-3.5 shrink-0" />
              )}
              <span>{feedback.text}</span>
            </p>
          )}
        </form>

        {/* Direct contact ledger */}
        <div className="panel space-y-4 rounded-2xl p-6 sm:p-8 lg:col-span-5">
          <div className="space-y-1">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
              Direct Channels
            </p>
            <p className="inline-flex items-center gap-1.5 text-sm text-ink-secondary">
              <IconMapPin className="h-4 w-4 shrink-0 text-accent" />
              <span>{profile.location}</span>
            </p>
            <p className="text-xs text-ink-muted">
              Work modes: {profile.workModes} · {profile.availability}
            </p>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-xl border border-hairline bg-surface-subtle p-4">
            <div className="flex min-w-0 items-center gap-3">
              <IconMail className="h-4 w-4 shrink-0 text-accent" />
              <div className="min-w-0">
                <p className="font-mono text-[11px] text-ink-muted">Email</p>
                <a
                  href={`mailto:${profile.email}`}
                  className="block truncate text-sm font-medium text-ink hover:text-accent"
                >
                  {profile.email}
                </a>
              </div>
            </div>
            <CopyButton value={profile.email} label="Copy email address" />
          </div>

          <div className="flex items-center justify-between gap-3 rounded-xl border border-hairline bg-surface-subtle p-4">
            <div className="flex min-w-0 items-center gap-3">
              <IconPhone className="h-4 w-4 shrink-0 text-ok" />
              <div className="min-w-0">
                <p className="font-mono text-[11px] text-ink-muted">Phone</p>
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                  className="tabular-nums block truncate text-sm font-medium text-ink hover:text-ok"
                >
                  {profile.phone}
                </a>
              </div>
            </div>
            <CopyButton value={profile.phone} label="Copy phone number" />
          </div>

          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between gap-3 rounded-xl border border-hairline bg-surface-subtle p-4 transition-colors hover:border-hairline-strong"
          >
            <div className="flex min-w-0 items-center gap-3">
              <IconGitHub className="h-4 w-4 shrink-0 text-ink" />
              <div className="min-w-0">
                <p className="font-mono text-[11px] text-ink-muted">GitHub</p>
                <p className="truncate text-sm font-medium text-accent">
                  {profile.githubLabel}
                </p>
              </div>
            </div>
            <IconArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted" />
          </a>

          {profile.linkedinUrl && (
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between gap-3 rounded-xl border border-hairline bg-surface-subtle p-4 transition-colors hover:border-hairline-strong"
            >
              <div className="flex min-w-0 items-center gap-3">
                <IconLinkedIn className="h-4 w-4 shrink-0 text-accent" />
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-ink-muted">
                    LinkedIn
                  </p>
                  <p className="truncate text-sm font-medium text-accent">
                    {profile.linkedinLabel || "Connect on LinkedIn"}
                  </p>
                </div>
              </div>
              <IconArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted" />
            </a>
          )}
        </div>
      </div>
    </Section>
  );
};
