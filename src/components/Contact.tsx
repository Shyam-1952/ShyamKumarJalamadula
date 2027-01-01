import { AnimatePresence, motion } from "framer-motion";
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
  IconPhone
} from "./Icons";
import {
  DirectionalRule,
  HeadingReveal,
  MOTION,
  VIEWPORT_ONCE,
  itemLift
} from "./MotionPrimitives";

const DEFAULT_SUBJECT = `Opportunity — ${profile.focusArea}`;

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

  const validate = () => {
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
    if (!validate()) return;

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
          text: `Could not send automatically. Email ${profile.email} directly.`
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
        text: "Opened a pre-filled Gmail compose tab."
      });
    } else {
      window.location.href = getMailtoUrl();
      setFeedback({
        type: "success",
        text: "Popup blocked — opening your default mail client."
      });
    }
  };

  const handleOutlook = () => {
    if (!validate()) return;
    const opened = window.open(getOutlookUrl(), "_blank", "noopener,noreferrer");
    setFeedback(
      opened
        ? { type: "success", text: "Opened a pre-filled Outlook compose tab." }
        : { type: "error", text: "Popup blocked — use Mail app or Copy draft." }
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
        : { type: "error", text: `Could not copy. Email: ${profile.email}` }
    );
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-14 py-20 sm:py-24"
    >
      <div className="container-page space-y-8">
        <DirectionalRule />

        <div className="space-y-1.5 pt-2">
          <h2 id="contact-heading" className="text-xl font-semibold text-fg sm:text-2xl">
            <HeadingReveal>Contact</HeadingReveal>
          </h2>
          <p className="text-sm text-fg-muted">
            Open to software support, Azure infrastructure, DevOps, and platform
            engineering opportunities.
          </p>
        </div>

        <motion.div
          variants={itemLift}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid gap-10 lg:grid-cols-12 lg:gap-14"
        >
          <form
            onSubmit={handleSubmit}
            className="no-print space-y-4 lg:col-span-7"
            noValidate
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-fg-secondary"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Your name"
                  className="input-field h-10"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-fg-secondary"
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
                  className="input-field h-10"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-subject"
                className="block text-xs font-medium text-fg-secondary"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="input-field h-10"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-fg-secondary"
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
                placeholder={`Hi ${profile.name}, we’d like to discuss an opportunity...`}
                className="input-field resize-y"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="submit"
                disabled={submitting}
                className="btn-primary disabled:opacity-60"
              >
                <span>
                  {profile.formEndpoint
                    ? submitting
                      ? "Sending..."
                      : "Send message"
                    : "Open in Gmail"}
                </span>
                {!profile.formEndpoint && <IconArrowUpRight />}
              </button>

              {!profile.formEndpoint && (
                <button
                  type="button"
                  onClick={handleOutlook}
                  className="btn-secondary"
                >
                  <span>Outlook</span>
                </button>
              )}

              <a href={getMailtoUrl()} className="btn-secondary">
                <span>Mail app</span>
              </a>

              <button
                type="button"
                onClick={handleCopyDraft}
                className="btn-secondary"
              >
                <IconCopy />
                <span>Copy draft</span>
              </button>
            </div>

            <AnimatePresence mode="wait">
              {feedback && (
                <motion.p
                  key={feedback.text}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: MOTION.ease }}
                  role="status"
                  aria-live="polite"
                  className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                    feedback.type === "error" ? "text-[var(--warn)]" : "text-positive"
                  }`}
                >
                  {feedback.type === "success" && <IconCheck className="h-3.5 w-3.5" />}
                  <span>{feedback.text}</span>
                </motion.p>
              )}
            </AnimatePresence>
          </form>

          <dl className="divide-y divide-border self-start border-y border-border lg:col-span-5">
            <div className="flex items-center justify-between gap-3 py-4">
              <div className="flex min-w-0 items-center gap-3">
                <IconMail className="h-4 w-4 shrink-0 text-fg-muted" />
                <div className="min-w-0">
                  <dt className="text-xs text-fg-muted">Email</dt>
                  <dd className="truncate">
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-sm font-medium text-fg hover:text-accent"
                    >
                      {profile.email}
                    </a>
                  </dd>
                </div>
              </div>
              <CopyButton value={profile.email} label="Copy email address" />
            </div>

            <div className="flex items-center justify-between gap-3 py-4">
              <div className="flex min-w-0 items-center gap-3">
                <IconPhone className="h-4 w-4 shrink-0 text-fg-muted" />
                <div className="min-w-0">
                  <dt className="text-xs text-fg-muted">Phone</dt>
                  <dd>
                    <a
                      href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                      className="tabular-nums text-sm font-medium text-fg hover:text-accent"
                    >
                      {profile.phone}
                    </a>
                  </dd>
                </div>
              </div>
              <CopyButton value={profile.phone} label="Copy phone number" />
            </div>

            <div className="flex items-center justify-between gap-3 py-4">
              <div className="flex min-w-0 items-center gap-3">
                <IconGitHub className="h-4 w-4 shrink-0 text-fg-muted" />
                <div className="min-w-0">
                  <dt className="text-xs text-fg-muted">GitHub</dt>
                  <dd className="truncate">
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-medium text-fg hover:text-accent"
                    >
                      {profile.githubLabel}
                    </a>
                  </dd>
                </div>
              </div>
              <IconArrowUpRight className="h-4 w-4 shrink-0 text-fg-muted" />
            </div>

            {profile.linkedinUrl && (
              <div className="flex items-center justify-between gap-3 py-4">
                <div className="flex min-w-0 items-center gap-3">
                  <IconLinkedIn className="h-4 w-4 shrink-0 text-fg-muted" />
                  <div className="min-w-0">
                    <dt className="text-xs text-fg-muted">LinkedIn</dt>
                    <dd className="truncate">
                      <a
                        href={profile.linkedinUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm font-medium text-fg hover:text-accent"
                      >
                        {profile.linkedinLabel || "Connect on LinkedIn"}
                      </a>
                    </dd>
                  </div>
                </div>
                <IconArrowUpRight className="h-4 w-4 shrink-0 text-fg-muted" />
              </div>
            )}

            <div className="grid grid-cols-2 gap-4 py-4">
              <div>
                <dt className="text-xs text-fg-muted">Location</dt>
                <dd className="mt-0.5 text-sm font-medium text-fg">
                  <a
                    href={profile.locationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-shift hover:text-accent"
                  >
                    {profile.location}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-fg-muted">Work modes</dt>
                <dd className="mt-0.5 text-sm font-medium text-fg">
                  {profile.workModes}
                </dd>
              </div>
            </div>
          </dl>
        </motion.div>
      </div>
    </section>
  );
};
