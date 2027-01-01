import { useState, type FormEvent } from "react";
import { profile } from "../data/profile";
import { copyToClipboard } from "../utils/clipboard";
import { CopyButton } from "./CopyButton";
import { IconArrowUpRight, IconCheck } from "./Icons";
import { DrawRule } from "./MotionPrimitives";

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
        text: "Opened a pre-filled Gmail compose tab—review and press Send there."
      });
    } else {
      window.location.href = getMailtoUrl();
      setFeedback({
        type: "success",
        text: "Popup blocked—opening your default email client instead."
      });
    }
  };

  const handleOutlook = () => {
    if (!validate()) return;
    const opened = window.open(getOutlookUrl(), "_blank", "noopener,noreferrer");
    setFeedback(
      opened
        ? {
            type: "success",
            text: "Opened a pre-filled Outlook compose tab—review and press Send there."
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
        : { type: "error", text: `Could not copy. Email: ${profile.email}` }
    );
  };

  const fieldClass =
    "w-full border-0 border-b border-rule-strong bg-transparent px-0 py-3 text-[15px] text-ink placeholder:text-ink-muted transition-colors focus:border-accent focus:outline-none";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 bg-canvas py-24 sm:py-28 lg:py-36"
    >
      <div className="editorial-container space-y-14 sm:space-y-20">
        {/* Monumental invitation */}
        <div className="space-y-5">
          <p className="tabular-nums font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
            06 — Inquiry
          </p>
          <h2
            id="contact-heading"
            className="balance-text max-w-[16ch] font-serif text-[clamp(2.85rem,6.8vw,6rem)] font-normal leading-[0.98] tracking-[-0.025em] text-ink"
          >
            Let’s build something <span className="italic text-accent">dependable.</span>
          </h2>
        </div>

        <DrawRule />

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Open underline editorial form */}
          <form
            onSubmit={handleSubmit}
            className="no-print space-y-8 lg:col-span-7"
            noValidate
          >
            <p className="max-w-[52ch] text-sm leading-relaxed text-ink-secondary">
              {profile.formEndpoint
                ? "Send a message directly using the form below."
                : "Draft your note below and launch it pre-filled in Gmail, Outlook, or your default email client."}
            </p>

            <div className="grid gap-8 sm:grid-cols-2">
              <div className="space-y-1">
                <label
                  htmlFor="contact-name"
                  className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted"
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
                  className={fieldClass}
                />
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="contact-email"
                  className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted"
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
                  className={fieldClass}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label
                htmlFor="contact-subject"
                className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className={fieldClass}
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="contact-message"
                className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted"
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
                placeholder={`Hi ${profile.name}, we’d love to discuss a role...`}
                className={`${fieldClass} resize-y`}
              />
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="cta-solid disabled:opacity-60"
              >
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
                  onClick={handleOutlook}
                  className="cta-outline"
                >
                  <span>Outlook</span>
                  <IconArrowUpRight className="h-3.5 w-3.5" />
                </button>
              )}

              <a href={getMailtoUrl()} className="link-underline text-xs">
                Mail app
              </a>

              <button
                type="button"
                onClick={handleCopyDraft}
                className="link-underline text-xs"
              >
                Copy draft
              </button>
            </div>

            {feedback && (
              <p
                role="status"
                aria-live="polite"
                className={`inline-flex items-center gap-2 font-mono text-xs ${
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

          {/* Direct contact ruled ledger */}
          <dl className="divide-y divide-rule rule-t rule-b self-start lg:col-span-5">
            <div className="flex items-center justify-between gap-4 py-6">
              <div className="min-w-0 space-y-1">
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                  Email
                </dt>
                <dd className="truncate">
                  <a
                    href={`mailto:${profile.email}`}
                    className="font-serif text-2xl text-ink transition-colors hover:text-accent"
                  >
                    {profile.email}
                  </a>
                </dd>
              </div>
              <CopyButton value={profile.email} label="Copy email address" />
            </div>

            <div className="flex items-center justify-between gap-4 py-6">
              <div className="min-w-0 space-y-1">
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                  Phone
                </dt>
                <dd>
                  <a
                    href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                    className="tabular-nums font-serif text-2xl text-ink transition-colors hover:text-accent"
                  >
                    {profile.phone}
                  </a>
                </dd>
              </div>
              <CopyButton value={profile.phone} label="Copy phone number" />
            </div>

            <div className="flex items-center justify-between gap-4 py-6">
              <div className="min-w-0 space-y-1">
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                  GitHub
                </dt>
                <dd>
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-serif text-2xl text-ink transition-colors hover:text-accent"
                  >
                    <span>{profile.githubLabel}</span>
                    <IconArrowUpRight className="h-4 w-4 shrink-0" />
                  </a>
                </dd>
              </div>
            </div>

            {profile.linkedinUrl && (
              <div className="flex items-center justify-between gap-4 py-6">
                <div className="min-w-0 space-y-1">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                    LinkedIn
                  </dt>
                  <dd>
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-serif text-2xl text-ink transition-colors hover:text-accent"
                    >
                      <span>{profile.linkedinLabel || "Connect"}</span>
                      <IconArrowUpRight className="h-4 w-4 shrink-0" />
                    </a>
                  </dd>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4 py-6">
              <div className="space-y-1">
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                  Location
                </dt>
                <dd className="text-sm font-medium text-ink">{profile.location}</dd>
              </div>
              <div className="space-y-1">
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                  Availability
                </dt>
                <dd className="text-sm font-medium text-ok">{profile.availability}</dd>
              </div>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
};
