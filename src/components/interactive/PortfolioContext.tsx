"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { PillarFilterValue, ViewMode } from "@/types/portfolio";

interface PortfolioContextValue {
  activePillar: PillarFilterValue;
  setActivePillar: (pillar: PillarFilterValue) => void;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  activeCaseStudyId: string | null;
  openCaseStudy: (projectId: string) => void;
  closeCaseStudy: () => void;
  isPaletteOpen: boolean;
  openPalette: () => void;
  closePalette: () => void;
  selectedGatewayPresetId: string;
  setSelectedGatewayPresetId: (presetId: string) => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

interface PortfolioProviderProps {
  children: ReactNode;
}

export function PortfolioProvider({ children }: PortfolioProviderProps) {
  const [activePillar, setActivePillar] = useState<PillarFilterValue>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("executive");
  const [activeCaseStudyId, setActiveCaseStudyId] = useState<string | null>(null);
  const [isPaletteOpen, setIsPaletteOpen] = useState<boolean>(false);
  const [selectedGatewayPresetId, setSelectedGatewayPresetId] =
    useState<string>("pharma-brief");

  const openCaseStudy = useCallback((projectId: string) => {
    setIsPaletteOpen(false);
    setActiveCaseStudyId(projectId);
  }, []);

  const closeCaseStudy = useCallback(() => {
    setActiveCaseStudyId(null);
  }, []);

  const openPalette = useCallback(() => {
    setIsPaletteOpen(true);
  }, []);

  const closePalette = useCallback(() => {
    setIsPaletteOpen(false);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setIsPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const value = useMemo<PortfolioContextValue>(
    () => ({
      activePillar,
      setActivePillar,
      viewMode,
      setViewMode,
      activeCaseStudyId,
      openCaseStudy,
      closeCaseStudy,
      isPaletteOpen,
      openPalette,
      closePalette,
      selectedGatewayPresetId,
      setSelectedGatewayPresetId,
    }),
    [
      activePillar,
      viewMode,
      activeCaseStudyId,
      openCaseStudy,
      closeCaseStudy,
      isPaletteOpen,
      openPalette,
      closePalette,
      selectedGatewayPresetId,
    ]
  );

  return (
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio(): PortfolioContextValue {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error("usePortfolio must be used within a PortfolioProvider");
  }
  return context;
}
