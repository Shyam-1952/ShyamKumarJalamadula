import { Section } from "./Section";

export const Contact = () => {
  return (
    <Section id="contact" title="Contact" eyebrow="Let&apos;s work together">
      <div className="grid gap-6 md:grid-cols-[2fr,1.5fr] items-start">
        <div className="space-y-3 text-sm text-slate-300">
          <p>
            I&apos;m open to roles as a DevOps / Cloud / Platform Engineer with
            a focus on Azure, CI/CD, containers, and Infrastructure as Code.
          </p>
          <p>
            Based in India and comfortable with onsite, hybrid, or remote setups
            for the right opportunity.
          </p>
          <p className="text-slate-400 text-xs">
            If you&apos;d like to talk about a role, a project, or just compare
            Azure/Terraform approaches, feel free to reach out.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4 text-sm">
          <dl className="space-y-2">
            <div>
              <dt className="text-xs text-slate-400">Email</dt>
              <dd>
                <a
                  href="mailto:j.shyam9999@gmail.com"
                  className="text-sky-400 hover:underline"
                >
                  j.shyam9999@gmail.com
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400">Phone</dt>
              <dd className="text-slate-200">+91 84640 39260</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400">GitHub</dt>
              <dd>
                <a
                  href="https://github.com/Shyam-1952"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sky-400 hover:underline break-all"
                >
                  github.com/Shyam-1952
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
      <p className="pt-6 text-[11px] text-slate-500">
        This portfolio is built with React, TypeScript, Tailwind CSS, Framer
        Motion, and is ready to be deployed on GitHub Pages with CI/CD.
      </p>
    </Section>
  );
};
