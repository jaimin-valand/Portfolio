"use client";

import { motion } from "framer-motion";
import { Briefcase, Cpu } from "lucide-react";
import { usePortfolio } from "@/components/interactive/PortfolioContext";
import type { ViewMode } from "@/types/portfolio";

const MODE_OPTIONS: ReadonlyArray<{
  id: ViewMode;
  label: string;
  icon: typeof Briefcase;
}> = [
  { id: "executive", label: "Executive", icon: Briefcase },
  { id: "architect", label: "Architect", icon: Cpu },
];

export function ViewModeToggle() {
  const { viewMode, setViewMode } = usePortfolio();

  return (
    <div
      role="group"
      aria-label="Portfolio detail perspective"
      className="inline-flex items-center rounded-full border border-[#E5E7EB] bg-white p-1"
    >
      {MODE_OPTIONS.map((option) => {
        const Icon = option.icon;
        const isActive = viewMode === option.id;

        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => setViewMode(option.id)}
            className={`relative inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1 ${
              isActive ? "text-white" : "text-[#4B5563] hover:text-[#111827]"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="view-mode-pill"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-full bg-[#111827]"
                aria-hidden="true"
              />
            )}
            <Icon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
            <span className="relative z-10">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
