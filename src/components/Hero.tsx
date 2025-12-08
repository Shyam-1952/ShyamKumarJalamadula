import { motion } from "framer-motion";

export const Hero = () => (
  <section id="top" className="scroll-mt-24">
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="flex flex-col gap-8 md:flex-row md:items-center"
    >
      <div className="flex-1 space-y-4">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-400">
          DevOps · Azure · Jenkins · Kubernetes · Docker
        </p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight">
          Hi, I&apos;m{" "}
          <span className="text-sky-400">Shyam Kumar Jalamadula</span>.
          <br />
          I build reliable DevOps pipelines on Azure and Jenkins.
        </h1>
        <p className="max-w-xl text-sm sm:text-base text-slate-300">
          DevOps Engineer with 2+ years of experience designing CI/CD pipelines,
          automating Azure infrastructure with Terraform, and deploying
          containerized workloads on AKS with integrated security and
          observability.
        </p>

        <div className="flex flex-wrap gap-3">
          <span className="rounded-full border border-sky-500/40 px-3 py-1 text-xs text-sky-200">
            40% faster release cycles
          </span>
          <span className="rounded-full border border-slate-600 px-3 py-1 text-xs text-slate-200">
            20+ manual hours saved with IaC
          </span>
          <span className="rounded-full border border-slate-600 px-3 py-1 text-xs text-slate-200">
            Azure · Terraform · AKS · Jenkins
          </span>
        </div>

        <div className="flex flex-wrap gap-4 pt-2">
          <a
            href="#projects"
            className="rounded-full bg-sky-500 px-5 py-2 text-sm font-medium text-slate-950 hover:bg-sky-400 transition"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="rounded-full border border-slate-500 px-5 py-2 text-sm font-medium text-slate-100 hover:border-sky-400 transition"
          >
            Contact Me
          </a>
        </div>
      </div>

      <div className="flex-1">
        <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/80 to-slate-900/40 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 mb-3">
            Snapshot
          </p>
          <ul className="space-y-2 text-sm text-slate-200">
            <li>• DevOps Engineer @ SmartBeings, Bengaluru</li>
            <li>• CI/CD: Azure DevOps, Jenkins, GitHub Actions</li>
            <li>• IaC: Terraform (modules, workspaces, remote state)</li>
            <li>• Containers: Docker, AKS, Helm, ACR</li>
            <li>• Monitoring: Prometheus, Grafana, Azure Monitor</li>
          </ul>
        </div>
      </div>
    </motion.div>
  </section>
);
