import { navLinks, profile } from "../data/profile";
import { IconArrowUp, IconGitHub, IconLinkedIn } from "./Icons";

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline bg-canvas">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="font-display text-sm font-bold text-ink">
              {profile.name}
            </p>
            <p className="text-xs text-ink-muted">
              {profile.roleTitle} · {profile.focusArea} · {profile.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  className="text-xs font-medium text-ink-muted transition-colors hover:text-ink"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-hairline bg-surface text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink"
              >
                <IconGitHub className="h-4 w-4" />
              </a>

              {profile.linkedinUrl && (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-hairline bg-surface text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink"
                >
                  <IconLinkedIn className="h-4 w-4" />
                </a>
              )}

              <a
                href="#top"
                aria-label="Back to top"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-hairline bg-surface text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink"
              >
                <IconArrowUp className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-hairline pt-5 font-mono text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {profile.name}</p>
          <p>React · TypeScript · Tailwind CSS · GitHub Actions</p>
        </div>
      </div>
    </footer>
  );
};
