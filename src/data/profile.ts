import { formatTenureFrom } from "../utils/tenure";

export type NavLink = {
  id: string;
  href: string;
  label: string;
};

export type Metric = {
  value: string;
  label: string;
  detail: string;
};

export type CredentialItem = {
  title: string;
  issuer: string;
  period: string;
  detail?: string;
};

export const profile = {
  name: "Shyam Kumar Jalamadula",
  roleTitle: "Executive - Software Support",
  focusArea: "Azure & DevOps Engineering",
  headline:
    "Keeping software dependable and Azure delivery predictable through automation.",
  location: "Angamaly, Kochi, Kerala",
  locationUrl: "https://maps.app.goo.gl/T9jFAcCS5QqHBh1V8",
  availability: "Available immediately",
  email: "j.shyam9999@gmail.com",
  phone: "+91 84640 39260",
  githubUrl: "https://github.com/Shyam-1952",
  githubLabel: "github.com/Shyam-1952",
  /**
   * Optional profile links & contact integration.
   * Populate with real values to activate automatically across the UI.
   */
  linkedinUrl: "",
  linkedinLabel: "",
  resumePdfUrl: "",
  formEndpoint: "",
  workModes: "Remote · Hybrid · On-site",
  summary:
    "Executive - Software Support with hands-on Microsoft Azure and DevOps experience building CI/CD pipelines, automating infrastructure with Terraform, supporting containerized AKS workloads, and maintaining integrated security and observability."
};

export const aboutCopy = {
  lead: "I work at the intersection of software support, cloud infrastructure, and release engineering—turning fragile manual operations into repeatable, auditable workflows.",
  paragraphs: [
    "At Image InfoSystems, my focus covers automated CI/CD delivery in Azure DevOps and Jenkins, modular Terraform stacks for core Azure networking and compute, containerized AKS workloads, and proactive monitoring with Prometheus, Grafana, and Azure Monitor.",
    "I care about practical reliability over hype: clean environment separation, secret-free pipelines, automated quality and vulnerability checks before promotion, and dashboards that actually help engineers diagnose incidents faster."
  ],
  facts: [
    { label: "Current Role", value: "Executive - Software Support" },
    { label: "Focus", value: "Azure · CI/CD · Terraform · AKS" },
    { label: "Location", value: "Angamaly, Kochi, Kerala" },
    { label: "Work Modes", value: "Remote · Hybrid · On-site" }
  ]
};

/**
 * Optional Education & Certifications arrays.
 * Keep empty until real entries are added — sections only render when populated.
 */
export const education: CredentialItem[] = [];
export const certifications: CredentialItem[] = [];

export const navLinks: NavLink[] = [
  { id: "about", href: "#about", label: "About" },
  { id: "experience", href: "#experience", label: "Experience" },
  { id: "projects", href: "#projects", label: "Work" },
  { id: "case-studies", href: "#case-studies", label: "Case studies" },
  { id: "skills", href: "#skills", label: "Skills" },
  { id: "contact", href: "#contact", label: "Contact" }
];

/**
 * NOTE: Verify & add concrete baselines/timeframes for "~40%" and "20+ hrs"
 * so recruiters can trust how those figures were measured.
 */
export const heroMetrics: Metric[] = [
  {
    value: formatTenureFrom("2026-03"),
    label: "Current production role",
    detail: "Azure, CI/CD, Terraform & AKS since Mar 2026"
  },
  {
    value: "~40%",
    label: "Faster release cycles",
    detail: "Automated CI/CD across build, scan & deploy"
  },
  {
    value: "20+ hrs",
    label: "Manual effort saved",
    detail: "Reusable Terraform modules & workspaces"
  }
];
