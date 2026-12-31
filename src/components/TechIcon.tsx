type TechIconProps = {
  name: string;
  className?: string;
};

/**
 * Lightweight monochrome micro-glyphs for recognizable DevOps & frontend tools.
 */
export const TechIcon = ({ name, className = "h-3.5 w-3.5" }: TechIconProps) => {
  const key = name.toLowerCase();
  const common = {
    className: `${className} shrink-0 opacity-85`,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.9,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true
  };

  if (key.includes("azure") || key.includes("vnet") || key.includes("nsg") || key.includes("gateway") || key.includes("firewall") || key.includes("vpn") || key.includes("load balancer") || key.includes("app service") || key.includes("storage") || key.includes("acr")) {
    return (
      <svg {...common}>
        <path d="M13 4 4 19h6l3-5 4 5h3L13 4Z" />
      </svg>
    );
  }
  if (key.includes("terraform") || key.includes("workspace") || key.includes("remote state") || key.includes("hcl") || key.includes("dynamic")) {
    return (
      <svg {...common}>
        <path d="M4 5l6 3.5v7L4 12V5Z" />
        <path d="M12 8.5 18 12v7l-6-3.5v-7Z" />
        <path d="M12 3l6 3.5v4L12 7V3Z" />
      </svg>
    );
  }
  if (key.includes("docker") || key.includes("multi-stage")) {
    return (
      <svg {...common}>
        <rect x="4" y="10" width="4" height="4" rx="0.5" />
        <rect x="9" y="10" width="4" height="4" rx="0.5" />
        <rect x="9" y="5" width="4" height="4" rx="0.5" />
        <rect x="14" y="10" width="4" height="4" rx="0.5" />
        <path d="M3 15h17c-.5 3.5-3.2 5-8 5s-8.5-1.5-9-5Z" />
      </svg>
    );
  }
  if (key.includes("kubernetes") || key.includes("aks") || key.includes("helm") || key.includes("namespace")) {
    return (
      <svg {...common}>
        <polygon points="12 3 20 7.5 20 16.5 12 21 4 16.5 4 7.5 12 3" />
        <circle cx="12" cy="12" r="2.5" />
      </svg>
    );
  }
  if (key.includes("jenkins") || key.includes("pipeline")) {
    return (
      <svg {...common}>
        <circle cx="6" cy="12" r="2.5" />
        <circle cx="18" cy="12" r="2.5" />
        <path d="M8.5 12h7" />
        <path d="M12 5v4" />
        <path d="M12 15v4" />
      </svg>
    );
  }
  if (key.includes("github") || key.includes("git")) {
    return (
      <svg {...common}>
        <circle cx="6" cy="6" r="2.5" />
        <circle cx="18" cy="6" r="2.5" />
        <circle cx="12" cy="18" r="2.5" />
        <path d="M6 8.5v2a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3v-2" />
        <path d="M12 13.5v2" />
      </svg>
    );
  }
  if (key.includes("prometheus") || key.includes("grafana") || key.includes("monitor") || key.includes("log")) {
    return (
      <svg {...common}>
        <path d="M4 16 8.5 11.5 12 14.5 19.5 7" />
        <path d="M4 20h16" />
      </svg>
    );
  }
  if (key.includes("sonar") || key.includes("trivy") || key.includes("defender")) {
    return (
      <svg {...common}>
        <path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z" />
        <path d="m9.5 12 1.8 1.8L15 10" />
      </svg>
    );
  }
  if (key.includes("ansible")) {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8.5" />
        <path d="m12 7.5 3.5 8.5-3.5-2.5L8.5 16 12 7.5Z" />
      </svg>
    );
  }
  if (key.includes("react")) {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="1.8" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
      </svg>
    );
  }
  if (key.includes("typescript") || key.includes("tailwind") || key.includes("vite") || key.includes("framer")) {
    return (
      <svg {...common}>
        <path d="m8 8-4 4 4 4" />
        <path d="m16 8 4 4-4 4" />
      </svg>
    );
  }
  if (key.includes("linux") || key.includes("bash") || key.includes("powershell") || key.includes("yaml")) {
    return (
      <svg {...common}>
        <path d="m5 8 4 4-4 4" />
        <path d="M12 16h7" />
      </svg>
    );
  }
  if (key.includes("sql")) {
    return (
      <svg {...common}>
        <ellipse cx="12" cy="6" rx="7" ry="2.8" />
        <path d="M5 6v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6" />
        <path d="M5 12v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-6" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
};
