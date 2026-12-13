"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { ArchitectureDiagram } from "@/components/bento/ArchitectureDiagram";
import { ProjectLinks } from "@/components/bento/ProjectLinks";
import { usePortfolio } from "@/components/interactive/PortfolioContext";
import type { PortfolioProject } from "@/types/portfolio";

interface ProjectCardProps {
  project: PortfolioProject;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { viewMode, openCaseStudy } = usePortfolio();

  const tags =
    viewMode === "architect" ? project.architectureTags : project.stackTags;

  const summary =
    viewMode === "architect"
      ? project.architectSummary
      : project.executiveSummary;

  const surfaceBg =
    project.surfaceVariant === "highlight" ? "bg-[#F5F3EE]" : "bg-white";

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.22 }}
      className={`group flex flex-col justify-between rounded-2xl border border-[#E5E7EB] ${surfaceBg} p-6 sm:p-8 transition-all duration-200 hover:border-gray-300 hover:shadow-sm ${project.colSpan}`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <span className="inline-flex items-center rounded-full border border-[#E5E7EB] bg-[#F8F9FA] px-2.5 py-1 font-mono text-[11px] font-medium text-[#4B5563]">
            {project.pillarLabel}
          </span>

          <button
            type="button"
            onClick={() => openCaseStudy(project.id)}
            aria-label={`Inspect case study for ${project.title}`}
            className="inline-flex items-center gap-1 rounded-full border border-[#E5E7EB] bg-[#F8F9FA] px-3 py-1 text-xs font-medium text-[#111827] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <span>Case Study</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <h3 className="mt-4 text-xl font-semibold tracking-tight text-[#111827]">
          {project.title}
        </h3>
        <p className="mt-1 text-xs font-medium text-[#2563EB]">
          {project.subtitle}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
          {summary}
        </p>

        {/* Inline SVG Architecture Diagram */}
        <div className="mt-5">
          <ArchitectureDiagram variant={project.diagramVariant} />
        </div>
      </div>

      <div className="mt-6">
        {/* Metrics Row */}
        <div className="grid grid-cols-3 gap-3 border-t border-[#E5E7EB] pt-4">
          {project.metrics.map((metric) => (
            <div key={metric.label}>
              <p className="text-[11px] text-[#4B5563]">{metric.label}</p>
              <p className="mt-0.5 text-base font-semibold tracking-tight tabular-nums text-[#111827]">
                {metric.value}
              </p>
              {metric.delta && (
                <p className="font-mono text-[10px] tabular-nums text-[#2563EB]">
                  {metric.delta}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-[#E5E7EB] bg-[#F8F9FA] px-2 py-0.5 font-mono text-[11px] text-[#4B5563]"
            >
              {tag}
            </span>
          ))}
        </div>

        {project.links && project.links.length > 0 && (
          <div className="mt-4">
            <ProjectLinks links={project.links} projectTitle={project.title} />
          </div>
        )}
      </div>
    </motion.article>
  );
}
