"use client";

import { AnimatePresence, MotionConfig } from "framer-motion";
import { CommercialBuildsCard } from "@/components/bento/CommercialBuildsCard";
import { ConversionCard } from "@/components/bento/ConversionCard";
import { ExperienceSection } from "@/components/bento/ExperienceSection";
import { GatewaySimulator } from "@/components/bento/GatewaySimulator";
import { PharmaAnalyticsCard } from "@/components/bento/PharmaAnalyticsCard";
import { PillarFilter } from "@/components/bento/PillarFilter";
import { ProjectCard } from "@/components/bento/ProjectCard";
import { RepoShowcase } from "@/components/bento/RepoShowcase";
import { usePortfolio } from "@/components/interactive/PortfolioContext";
import { ViewModeToggle } from "@/components/interactive/ViewModeToggle";
import { PORTFOLIO_PROJECTS } from "@/data/projects";

export function BentoShowcase() {
  const { activePillar } = usePortfolio();

  const filteredProjects =
    activePillar === "all"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.pillar === activePillar);

  return (
    <MotionConfig reducedMotion="user">
      <div className="space-y-16">
        {/* Systems & Projects Bento Grid */}
        <section id="pillars" aria-label="Portfolio systems and architecture" className="space-y-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold tracking-tight text-[#111827] sm:text-2xl">
                  Core Engineering Pillars
                </h2>
                <p className="mt-1 text-sm text-[#4B5563]">
                  Filter by domain or toggle Executive / Architect perspective to inspect business outcomes vs. system design.
                </p>
              </div>
              <div className="sm:hidden">
                <ViewModeToggle />
              </div>
            </div>
            <PillarFilter />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </AnimatePresence>
          </div>
        </section>

        {/* Interactive Sandboxes */}
        <section
          id="live-sandboxes"
          aria-label="Interactive architecture sandboxes"
          className="space-y-6"
        >
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-[#111827] sm:text-2xl">
              Interactive Architecture Sandboxes
            </h2>
            <p className="mt-1 text-sm text-[#4B5563]">
              Explore live client-side simulations of the AI Gateway routing layer, NHS prescribing cohorts, and commercial build workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            <GatewaySimulator />
            <PharmaAnalyticsCard />
            <CommercialBuildsCard />
          </div>
        </section>

        {/* Experience & Education */}
        <ExperienceSection />

        {/* Public Repositories */}
        <RepoShowcase />

        {/* Warm Cream Conversion Card */}
        <ConversionCard />
      </div>
    </MotionConfig>
  );
}
