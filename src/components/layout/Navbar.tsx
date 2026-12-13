"use client";

import { Command, Search } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { usePortfolio } from "@/components/interactive/PortfolioContext";
import { ViewModeToggle } from "@/components/interactive/ViewModeToggle";

export function Navbar() {
  const { openPalette } = usePortfolio();

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E7EB] bg-[#F8F9FA]/85 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 rounded-lg py-1 pr-2 text-sm font-semibold tracking-tight text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#111827] font-mono text-xs font-semibold text-white">
              JV
            </span>
            <span>Jaimin Valand</span>
          </a>
          <span className="hidden h-4 w-px bg-[#E5E7EB] md:inline-block" aria-hidden="true" />
          <nav aria-label="Primary sections" className="hidden items-center gap-5 md:flex">
            <a
              href="#pillars"
              className="rounded text-xs font-medium text-[#4B5563] transition-colors hover:text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              Systems &amp; Work
            </a>
            <a
              href="#live-sandboxes"
              className="rounded text-xs font-medium text-[#4B5563] transition-colors hover:text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              Interactive Sandboxes
            </a>
            <a
              href="#experience"
              className="rounded text-xs font-medium text-[#4B5563] transition-colors hover:text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              Experience
            </a>
            <a
              href="#repositories"
              className="rounded text-xs font-medium text-[#4B5563] transition-colors hover:text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              Code
            </a>
            <a
              href="#contact"
              className="rounded text-xs font-medium text-[#4B5563] transition-colors hover:text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              Engage
            </a>
          </nav>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="hidden sm:block">
            <ViewModeToggle />
          </div>

          <button
            type="button"
            onClick={openPalette}
            aria-label="Open command palette"
            className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-medium text-[#4B5563] transition-all duration-200 hover:border-gray-300 hover:text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <Search className="h-3.5 w-3.5 text-[#4B5563]" aria-hidden="true" />
            <span className="hidden sm:inline">Quick Jump</span>
            <kbd className="inline-flex items-center gap-0.5 rounded border border-[#E5E7EB] bg-[#F8F9FA] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#111827]">
              <Command className="h-2.5 w-2.5" aria-hidden="true" />K
            </kbd>
          </button>
        </div>
      </Container>
    </header>
  );
}
