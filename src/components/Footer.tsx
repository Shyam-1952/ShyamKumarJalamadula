import { navLinks, profile } from "../data/profile";
import { IconArrowUp, IconArrowUpRight } from "./Icons";
import { DrawRule } from "./MotionPrimitives";

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="overflow-hidden bg-canvas-alt pt-16 sm:pt-20">
      <div className="editorial-container space-y-12">
        <DrawRule />

        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          <div className="space-y-2 md:col-span-5">
            <p className="font-serif text-2xl text-ink">{profile.name}</p>
            <p className="text-xs text-ink-muted">
              {profile.roleTitle} · {profile.focusArea}
            </p>
            <p className="text-xs text-ink-muted">{profile.location}</p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-6 gap-y-2.5 md:col-span-4"
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className="text-xs font-medium text-ink-secondary transition-colors hover:text-accent"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-5 md:col-span-3 md:justify-end">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="link-underline text-xs"
            >
              <span>GitHub</span>
              <IconArrowUpRight className="h-3.5 w-3.5" />
            </a>

            {profile.linkedinUrl && (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="link-underline text-xs"
              >
                <span>LinkedIn</span>
                <IconArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}

            <a
              href="#top"
              aria-label="Back to top"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-rule-strong text-ink transition-colors hover:border-ink hover:bg-ink hover:text-canvas"
            >
              <IconArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rule-t py-6 font-mono text-[11px] text-ink-muted">
          <p>© {year} {profile.name}</p>
          <p>React · TypeScript · Tailwind CSS · GitHub Pages</p>
        </div>
      </div>

      {/* Deliberate monumental typographic sign-off */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden px-4 pb-2 pt-2 text-center"
      >
        <p className="whitespace-nowrap font-serif text-[clamp(3.6rem,15.5vw,16rem)] leading-[0.82] tracking-[-0.03em] text-ink/[0.065]">
          Shyam <span className="italic">Kumar</span>
        </p>
      </div>
    </footer>
  );
};
