import { motion } from "framer-motion";
import { navLinks, profile } from "../data/profile";
import { IconArrowUp, IconGitHub } from "./Icons";
import { EASE_OUT } from "./MotionPrimitives";

export const Footer = () => {
  const year = Math.max(new Date().getFullYear(), 2027);

  return (
    <motion.footer
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.5, ease: EASE_OUT }}
      className="border-t border-slate-800/80 bg-[#04060d]"
    >
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <p className="font-display text-sm font-bold text-slate-100">
              {profile.name}
            </p>
            <p className="text-xs text-slate-400">
              {profile.title} · Built with React, TypeScript &amp; Tailwind CSS
              · Deployed via GitHub Actions
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  className="text-xs font-medium text-slate-400 transition hover:text-sky-300"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <motion.a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.94 }}
              aria-label="GitHub profile"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-surface text-slate-300 transition-colors hover:border-sky-500/40 hover:text-sky-300"
            >
              <IconGitHub className="h-4 w-4" />
            </motion.a>

            <motion.a
              href="#top"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.94 }}
              aria-label="Back to top"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-surface text-slate-300 transition-colors hover:border-sky-500/40 hover:text-sky-300"
            >
              <IconArrowUp className="h-4 w-4" />
            </motion.a>
          </div>
        </div>

        <p className="mt-6 border-t border-slate-800/60 pt-5 font-mono text-xs text-slate-400">
          © {year} {profile.name}. All rights reserved.
        </p>
      </div>
    </motion.footer>
  );
};
