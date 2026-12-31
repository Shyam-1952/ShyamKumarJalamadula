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

export const profile = {
  name: "Shyam Kumar Jalamadula",
  shortName: "SHYAM",
  title: "DevOps & Azure Engineer",
  location: "Bengaluru, India",
  availability: "Open to DevOps, Cloud & Platform roles",
  email: "j.shyam9999@gmail.com",
  phone: "+91 84640 39260",
  githubUrl: "https://github.com/Shyam-1952",
  githubLabel: "github.com/Shyam-1952",
  workModes: "Onsite · Hybrid · Remote",
  summary:
    "DevOps & Azure Engineer with 2+ years of hands-on experience designing CI/CD pipelines, automating Azure infrastructure with Terraform, and shipping containerized workloads on AKS with integrated security and observability."
};

export const navLinks: NavLink[] = [
  { id: "skills", href: "#skills", label: "Skills" },
  { id: "experience", href: "#experience", label: "Experience" },
  { id: "projects", href: "#projects", label: "Projects" },
  { id: "case-studies", href: "#case-studies", label: "Case Studies" },
  { id: "contact", href: "#contact", label: "Contact" }
];

export const heroMetrics: Metric[] = [
  {
    value: "~40%",
    label: "Faster release cycles",
    detail: "Automated CI/CD across build, scan & deploy"
  },
  {
    value: "20+ hrs",
    label: "Manual effort saved",
    detail: "Reusable Terraform modules & workspaces"
  },
  {
    value: "2+ yrs",
    label: "Production Azure & DevOps",
    detail: "AKS, ACR, Azure DevOps, Jenkins & monitoring"
  }
];
