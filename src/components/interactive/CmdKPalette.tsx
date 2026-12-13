"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  ArrowRight,
  Cpu,
  Filter,
  FolderGit2,
  FolderKanban,
  Search,
  Terminal,
  X,
} from "lucide-react";
import { usePortfolio } from "@/components/interactive/PortfolioContext";
import {
  GATEWAY_PRESETS,
  OPEN_SOURCE_REPOS,
  PILLAR_OPTIONS,
  PORTFOLIO_PROJECTS,
} from "@/data/projects";

interface PaletteCommand {
  id: string;
  group: "Projects" | "Filter Pillars" | "View & Sandboxes" | "Code on GitHub";
  title: string;
  subtitle: string;
  keywords: string;
  onSelect: () => void;
}

export function CmdKPalette() {
  const {
    isPaletteOpen,
    closePalette,
    openCaseStudy,
    setActivePillar,
    viewMode,
    setViewMode,
    setSelectedGatewayPresetId,
  } = usePortfolio();

  const [query, setQuery] = useState<string>("");
  const [highlightedIndex, setHighlightedIndex] = useState<number>(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const commands = useMemo<readonly PaletteCommand[]>(() => {
    const projectCommands: PaletteCommand[] = PORTFOLIO_PROJECTS.map((proj) => ({
      id: `proj-${proj.id}`,
      group: "Projects",
      title: proj.title,
      subtitle: `${proj.pillarLabel} · ${proj.metrics[0]?.value ?? ""}`,
      keywords: `${proj.title} ${proj.pillarLabel} ${proj.stackTags.join(" ")}`,
      onSelect: () => openCaseStudy(proj.id),
    }));

    const pillarCommands: PaletteCommand[] = PILLAR_OPTIONS.map((pillar) => ({
      id: `pillar-${pillar.id}`,
      group: "Filter Pillars",
      title: `Filter: ${pillar.label}`,
      subtitle: pillar.description,
      keywords: `${pillar.label} ${pillar.description}`,
      onSelect: () => {
        setActivePillar(pillar.id);
        closePalette();
        document.getElementById("pillars")?.scrollIntoView({ behavior: "smooth" });
      },
    }));

    const modeCommand: PaletteCommand = {
      id: "toggle-view-mode",
      group: "View & Sandboxes",
      title:
        viewMode === "executive"
          ? "Switch to Architect View"
          : "Switch to Executive View",
      subtitle:
        viewMode === "executive"
          ? "Reveal schema tags, ETL layers, and gateway topology"
          : "Focus on commercial outcomes, KPIs, and business impact",
      keywords: "executive architect mode view toggle",
      onSelect: () => {
        setViewMode(viewMode === "executive" ? "architect" : "executive");
        closePalette();
      },
    };

    const gatewayCommands: PaletteCommand[] = GATEWAY_PRESETS.map((preset) => ({
      id: `gw-${preset.id}`,
      group: "View & Sandboxes",
      title: `Simulate Gateway Route: ${preset.label}`,
      subtitle: preset.cliPreview,
      keywords: `gateway ${preset.label} ${preset.modelName} ${preset.recommendedProvider}`,
      onSelect: () => {
        setSelectedGatewayPresetId(preset.id);
        closePalette();
        document
          .getElementById("live-sandboxes")
          ?.scrollIntoView({ behavior: "smooth" });
      },
    }));

    const repoCommands: PaletteCommand[] = OPEN_SOURCE_REPOS.map((repo) => ({
      id: `repo-${repo.name}`,
      group: "Code on GitHub",
      title: repo.name,
      subtitle: `${repo.language} · ${repo.category}`,
      keywords: `github repo code ${repo.name} ${repo.language} ${repo.tags.join(" ")}`,
      onSelect: () => {
        closePalette();
        window.open(repo.href, "_blank", "noopener,noreferrer");
      },
    }));

    return [
      ...projectCommands,
      ...pillarCommands,
      modeCommand,
      ...gatewayCommands,
      ...repoCommands,
    ];
  }, [
    closePalette,
    openCaseStudy,
    setActivePillar,
    setSelectedGatewayPresetId,
    setViewMode,
    viewMode,
  ]);

  const filteredCommands = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return commands;
    return commands.filter(
      (cmd) =>
        cmd.title.toLowerCase().includes(normalized) ||
        cmd.subtitle.toLowerCase().includes(normalized) ||
        cmd.keywords.toLowerCase().includes(normalized)
    );
  }, [commands, query]);

  const clampedIndex =
    filteredCommands.length === 0
      ? 0
      : Math.min(highlightedIndex, filteredCommands.length - 1);

  useEffect(() => {
    if (!isPaletteOpen) return;
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 10);

    const handleGlobalEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closePalette();
      }
    };

    window.addEventListener("keydown", handleGlobalEscape);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", handleGlobalEscape);
    };
  }, [isPaletteOpen, closePalette]);

  const handleInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (filteredCommands.length > 0) {
        setHighlightedIndex((prev) => (prev + 1) % filteredCommands.length);
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (filteredCommands.length > 0) {
        setHighlightedIndex(
          (prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length
        );
      }
    } else if (event.key === "Enter") {
      event.preventDefault();
      const selected = filteredCommands[clampedIndex];
      if (selected) {
        selected.onSelect();
        setQuery("");
        setHighlightedIndex(0);
      }
    }
  };

  const handleClose = () => {
    setQuery("");
    setHighlightedIndex(0);
    closePalette();
  };

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {isPaletteOpen && (
          <div
            className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-20 sm:pt-28"
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleClose}
              className="fixed inset-0 bg-[#111827]/35 backdrop-blur-xs"
              aria-hidden="true"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -8 }}
              transition={{ duration: 0.16 }}
              className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-xl"
            >
              <div className="flex items-center gap-3 border-b border-[#E5E7EB] px-4 py-3.5">
                <Search className="h-4 w-4 shrink-0 text-[#4B5563]" aria-hidden="true" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setHighlightedIndex(0);
                  }}
                  onKeyDown={handleInputKeyDown}
                  placeholder="Jump to a case study, pillar filter, or AI Gateway preset..."
                  aria-label="Search portfolio commands"
                  className="w-full bg-transparent text-sm text-[#111827] placeholder-[#4B5563] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close command palette"
                  className="rounded-lg p-1 text-[#4B5563] hover:bg-[#F8F9FA] hover:text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="max-h-80 overflow-y-auto p-2" role="listbox">
                {filteredCommands.length === 0 ? (
                  <p className="px-4 py-8 text-center text-sm text-[#4B5563]">
                    No matching systems or commands for &ldquo;{query}&rdquo;.
                  </p>
                ) : (
                  filteredCommands.map((cmd, idx) => {
                    const isHighlighted = idx === clampedIndex;
                    const GroupIcon =
                      cmd.group === "Projects"
                        ? FolderKanban
                        : cmd.group === "Code on GitHub"
                          ? FolderGit2
                          : cmd.group === "Filter Pillars"
                          ? Filter
                          : cmd.id === "toggle-view-mode"
                            ? Cpu
                            : Terminal;

                    return (
                      <button
                        key={cmd.id}
                        type="button"
                        role="option"
                        aria-selected={isHighlighted}
                        onMouseEnter={() => setHighlightedIndex(idx)}
                        onClick={() => {
                          cmd.onSelect();
                          setQuery("");
                          setHighlightedIndex(0);
                        }}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                          isHighlighted
                            ? "bg-[#F8F9FA] text-[#111827]"
                            : "text-[#4B5563]"
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${
                              isHighlighted
                                ? "border-[#2563EB] bg-blue-50 text-[#2563EB]"
                                : "border-[#E5E7EB] bg-white text-[#4B5563]"
                            }`}
                          >
                            <GroupIcon className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-[#111827]">
                              {cmd.title}
                            </p>
                            <p className="truncate font-mono text-[10.5px] text-[#4B5563]">
                              {cmd.subtitle}
                            </p>
                          </div>
                        </div>
                        <ArrowRight
                          className={`h-3.5 w-3.5 shrink-0 ${
                            isHighlighted ? "text-[#2563EB]" : "text-transparent"
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })
                )}
              </div>

              <div className="flex items-center justify-between border-t border-[#E5E7EB] bg-[#F8F9FA] px-4 py-2 font-mono text-[10.5px] text-[#4B5563]">
                <span>↑↓ Navigate · ↵ Select</span>
                <span>ESC to close</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
