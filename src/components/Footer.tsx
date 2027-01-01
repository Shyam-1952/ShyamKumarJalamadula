import { navLinks, profile } from "../data/profile";
import { IconArrowUp, IconGitHub, IconLinkedIn } from "./Icons";

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-bg">
      <div className="container-page flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="text-sm font-medium text-fg">{profile.name}</p>
          <p className="text-xs text-fg-muted">
            © {year} · {profile.roleTitle} · {profile.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-4">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className="text-xs font-medium text-fg-muted transition-colors hover:text-fg"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="icon-btn h-8 w-8"
            >
              <IconGitHub className="h-3.5 w-3.5" />
            </a>

            {profile.linkedinUrl && (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="icon-btn h-8 w-8"
              >
                <IconLinkedIn className="h-3.5 w-3.5" />
              </a>
            )}

            <a
              href="#top"
              aria-label="Back to top"
              className="icon-btn h-8 w-8"
            >
              <IconArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
