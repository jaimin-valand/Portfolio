import { CodeXml, ExternalLink } from "lucide-react";
import type { ProjectLink } from "@/types/portfolio";

interface ProjectLinksProps {
  links: readonly ProjectLink[];
  projectTitle: string;
  size?: "sm" | "md";
}

export function ProjectLinks({ links, projectTitle, size = "sm" }: ProjectLinksProps) {
  if (links.length === 0) return null;

  const pad = size === "md" ? "px-3.5 py-2 text-sm" : "px-3 py-1.5 text-xs";

  return (
    <div className="flex flex-wrap gap-2">
      {links.map((link) => {
        const Icon = link.kind === "live" ? ExternalLink : CodeXml;
        const isPrimary = link.kind === "live";
        return (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${link.label} for ${projectTitle} (opens in a new tab)`}
            className={`inline-flex items-center gap-1.5 rounded-lg border font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${pad} ${
              isPrimary
                ? "border-[#2563EB] bg-[#2563EB] text-white hover:bg-blue-700"
                : "border-[#E5E7EB] bg-white text-[#111827] hover:border-[#2563EB] hover:text-[#2563EB]"
            }`}
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{link.label}</span>
          </a>
        );
      })}
    </div>
  );
}
