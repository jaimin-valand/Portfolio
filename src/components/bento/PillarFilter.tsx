"use client";

import type { KeyboardEvent } from "react";
import { motion } from "framer-motion";
import { usePortfolio } from "@/components/interactive/PortfolioContext";
import { PILLAR_OPTIONS } from "@/data/projects";

export function PillarFilter() {
  const { activePillar, setActivePillar } = usePortfolio();

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      const next = PILLAR_OPTIONS[(currentIndex + 1) % PILLAR_OPTIONS.length];
      setActivePillar(next.id);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      const prev =
        PILLAR_OPTIONS[
          (currentIndex - 1 + PILLAR_OPTIONS.length) % PILLAR_OPTIONS.length
        ];
      setActivePillar(prev.id);
    }
  };

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div
        role="tablist"
        aria-label="Filter portfolio systems by engineering pillar"
        className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#E5E7EB] bg-white p-1.5"
      >
        {PILLAR_OPTIONS.map((option, index) => {
          const isSelected = activePillar === option.id;

          return (
            <button
              key={option.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActivePillar(option.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`relative rounded-xl px-3.5 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                isSelected
                  ? "text-white"
                  : "text-[#4B5563] hover:text-[#111827]"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="active-pillar-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-xl bg-[#2563EB]"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10 hidden sm:inline">
                {option.label}
              </span>
              <span className="relative z-10 sm:hidden">
                {option.shortLabel}
              </span>
            </button>
          );
        })}
      </div>

      <p className="text-xs text-[#4B5563]">
        {PILLAR_OPTIONS.find((opt) => opt.id === activePillar)?.description}
      </p>
    </div>
  );
}
