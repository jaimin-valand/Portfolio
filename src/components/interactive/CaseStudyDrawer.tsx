"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { CheckCircle2, Layers, Shield, X } from "lucide-react";
import { ArchitectureDiagram } from "@/components/bento/ArchitectureDiagram";
import { ProjectLinks } from "@/components/bento/ProjectLinks";
import { usePortfolio } from "@/components/interactive/PortfolioContext";
import { ViewModeToggle } from "@/components/interactive/ViewModeToggle";
import { PORTFOLIO_PROJECTS } from "@/data/projects";

export function CaseStudyDrawer() {
  const { activeCaseStudyId, closeCaseStudy, viewMode } = usePortfolio();
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const project =
    PORTFOLIO_PROJECTS.find((item) => item.id === activeCaseStudyId) ?? null;

  useEffect(() => {
    if (!project) return;
    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeCaseStudy();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, closeCaseStudy]);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {project && (
          <div
            className="fixed inset-0 z-50 flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-drawer-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeCaseStudy}
              className="fixed inset-0 bg-[#111827]/35 backdrop-blur-xs"
              aria-hidden="true"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 34 }}
              className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-[#E5E7EB] bg-white shadow-2xl"
            >
              {/* Sticky Drawer Header */}
              <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-[#E5E7EB] bg-white/95 px-6 py-4 backdrop-blur-md">
                <div className="flex items-center gap-2.5">
                  <span className="rounded-full border border-[#E5E7EB] bg-[#F8F9FA] px-2.5 py-1 font-mono text-[11px] font-medium text-[#2563EB]">
                    {project.pillarLabel}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <ViewModeToggle />
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={closeCaseStudy}
                    aria-label="Close case study drawer"
                    className="rounded-full border border-[#E5E7EB] bg-[#F8F9FA] p-2 text-[#4B5563] transition-colors hover:border-gray-300 hover:text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Drawer Body */}
              <div className="space-y-6 p-6 sm:p-8">
                <div>
                  <h2
                    id="case-study-drawer-title"
                    className="text-2xl font-semibold tracking-tight text-[#111827]"
                  >
                    {project.title}
                  </h2>
                  <p className="mt-1.5 text-sm font-medium text-[#2563EB]">
                    {project.subtitle}
                  </p>
                </div>

                {/* Metrics Banner */}
                <div className="grid grid-cols-3 gap-3 rounded-2xl border border-[#E5E7EB] bg-[#F8F9FA] p-4">
                  {project.metrics.map((metric) => (
                    <div key={metric.label}>
                      <p className="text-[11px] text-[#4B5563]">{metric.label}</p>
                      <p className="mt-0.5 text-lg font-semibold tabular-nums text-[#111827]">
                        {metric.value}
                      </p>
                      {metric.delta && (
                        <p className="font-mono text-[10.5px] tabular-nums text-[#2563EB]">
                          {metric.delta}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                {/* Architecture Diagram */}
                <div>
                  <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#4B5563]">
                    System Topology
                  </h3>
                  <ArchitectureDiagram variant={project.diagramVariant} />
                </div>

                {/* Challenge */}
                <div className="rounded-2xl border border-[#E5E7EB] bg-[#F5F3EE] p-5">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#111827]">
                    Operational Challenge
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    {project.caseStudy.challenge}
                  </p>
                </div>

                {/* Perspective-Driven Summary */}
                <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                    {viewMode === "architect"
                      ? "Architectural Approach"
                      : "Executive Outcome"}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#111827]">
                    {viewMode === "architect"
                      ? project.caseStudy.architecturalApproach
                      : project.caseStudy.executiveOutcome}
                  </p>
                </div>

                {/* Data & Execution Pipeline */}
                <div>
                  <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#111827]">
                    <Layers className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                    <span>Execution &amp; Data Flow</span>
                  </h3>
                  <ol className="mt-3 space-y-2.5">
                    {project.caseStudy.dataFlowSteps.map((step) => (
                      <li
                        key={step}
                        className="rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] px-4 py-3 text-xs leading-relaxed text-[#111827]"
                      >
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Reliability & Security Controls */}
                <div>
                  <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#111827]">
                    <Shield className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                    <span>Controls &amp; Reliability</span>
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {project.caseStudy.controlsAndReliability.map((control) => (
                      <li
                        key={control}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[#4B5563]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]"
                          aria-hidden="true"
                        />
                        <span>{control}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Stack & Architecture Tags */}
                <div className="border-t border-[#E5E7EB] pt-5">
                  <p className="text-xs font-medium text-[#4B5563]">
                    Technologies &amp; Patterns
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {[...project.stackTags, ...project.architectureTags].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[#E5E7EB] bg-[#F8F9FA] px-2.5 py-1 font-mono text-[11px] text-[#111827]"
                        >
                          {tag}
                        </span>
                      )
                    )}
                  </div>
                </div>

                {project.links && project.links.length > 0 && (
                  <div className="border-t border-[#E5E7EB] pt-5">
                    <p className="text-xs font-medium text-[#4B5563]">See it live</p>
                    <div className="mt-2.5">
                      <ProjectLinks links={project.links} projectTitle={project.title} size="md" />
                    </div>
                  </div>
                )}
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
