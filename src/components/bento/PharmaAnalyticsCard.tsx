"use client";

import { useState } from "react";
import { BarChart3, Code2, Database } from "lucide-react";
import { usePortfolio } from "@/components/interactive/PortfolioContext";
import { PHARMA_COHORTS } from "@/data/projects";
import type { PharmaFocusArea, PharmaPipelineLayer } from "@/types/portfolio";

const FOCUS_KEYS: readonly PharmaFocusArea[] = [
  "cardiovascular",
  "respiratory",
  "biologics",
];

export function PharmaAnalyticsCard() {
  const { viewMode } = usePortfolio();
  const [focus, setFocus] = useState<PharmaFocusArea>("cardiovascular");
  const [layer, setLayer] = useState<PharmaPipelineLayer>("etl-sql");

  const cohort = PHARMA_COHORTS[focus];
  const maxVal = Math.max(...cohort.monthlySeries);
  const minVal = Math.min(...cohort.monthlySeries);
  const range = Math.max(maxVal - minVal, 1);

  const svgPoints = cohort.monthlySeries
    .map((val, idx) => {
      const x = 14 + idx * ((292 - 28) / (cohort.monthlySeries.length - 1));
      const y = 78 - ((val - minVal) / range) * 56;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  const areaPath = `M 14,84 L ${svgPoints} L 278,84 Z`;

  return (
    <section
      aria-label="Interactive UK Pharmaceutical Prescribing Analytics"
      className="rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8 transition-all duration-200 hover:border-gray-300 hover:shadow-sm md:col-span-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-[#F8F9FA] px-2.5 py-1 font-mono text-[11px] font-medium text-[#2563EB]">
            <BarChart3 className="h-3 w-3" aria-hidden="true" />
            <span>UK PHARMA · NHS DEMAND</span>
          </div>
          <h3 className="mt-3 text-lg font-semibold tracking-tight text-[#111827]">
            Prescribing Cohort Explorer
          </h3>
        </div>
        <span className="rounded-lg border border-[#E5E7EB] bg-[#F8F9FA] px-2 py-1 font-mono text-[10px] text-[#4B5563]">
          {cohort.bnfChapter}
        </span>
      </div>

      {/* Therapeutic Focus Tabs */}
      <div
        role="group"
        aria-label="Select BNF therapeutic cohort"
        className="mt-4 flex flex-wrap gap-1.5"
      >
        {FOCUS_KEYS.map((key) => {
          const item = PHARMA_COHORTS[key];
          const isSelected = key === focus;
          return (
            <button
              key={key}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setFocus(key)}
              className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                isSelected
                  ? "border-[#2563EB] bg-[#2563EB] text-white"
                  : "border-[#E5E7EB] bg-[#F8F9FA] text-[#4B5563] hover:text-[#111827]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* KPI Metrics Strip */}
      <div className="mt-4 grid grid-cols-3 gap-2.5 rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] p-3">
        <div>
          <p className="text-[10px] text-[#4B5563]">Monthly Rx</p>
          <p className="mt-0.5 text-sm font-semibold tabular-nums text-[#111827]">
            {cohort.monthlyRxVolume}
          </p>
        </div>
        <div>
          <p className="text-[10px] text-[#4B5563]">Accuracy</p>
          <p className="mt-0.5 text-sm font-semibold tabular-nums text-[#111827]">
            {cohort.forecastAccuracy}
          </p>
        </div>
        <div>
          <p className="text-[10px] text-[#4B5563]">Stockouts</p>
          <p className="mt-0.5 text-sm font-semibold tabular-nums text-[#2563EB]">
            {cohort.stockoutReduction}
          </p>
        </div>
      </div>

      {/* Inline Crisp SVG Demand Sparkline */}
      <div className="mt-4 rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] p-3">
        <div className="mb-1 flex items-center justify-between text-[11px]">
          <span className="font-medium text-[#4B5563]">12-Month ICB Demand Index</span>
          <span className="font-mono font-semibold tabular-nums text-[#2563EB]">
            {cohort.variancePct} YoY
          </span>
        </div>
        <svg
          viewBox="0 0 292 92"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={`12-month prescribing demand index for ${cohort.label}`}
          className="h-24 w-full"
        >
          <defs>
            <linearGradient id="pharmaAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0.01" />
            </linearGradient>
          </defs>
          <line x1="14" y1="26" x2="278" y2="26" stroke="#E5E7EB" strokeDasharray="3 3" />
          <line x1="14" y1="54" x2="278" y2="54" stroke="#E5E7EB" strokeDasharray="3 3" />
          <path d={areaPath} fill="url(#pharmaAreaGrad)" />
          <polyline
            fill="none"
            stroke="#2563EB"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={svgPoints}
          />
        </svg>
      </div>

      {/* SQL / Power BI Layer Toggle */}
      <div className="mt-4">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium text-[#4B5563]">
            {viewMode === "architect" ? "Warehouse / Semantic Definition" : "Underlying Pipeline"}
          </span>
          <div className="inline-flex rounded-lg border border-[#E5E7EB] bg-[#F8F9FA] p-0.5">
            <button
              type="button"
              onClick={() => setLayer("etl-sql")}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 font-mono text-[10px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                layer === "etl-sql"
                  ? "bg-white font-semibold text-[#111827] shadow-xs"
                  : "text-[#4B5563]"
              }`}
            >
              <Database className="h-2.5 w-2.5" aria-hidden="true" />
              SQL
            </button>
            <button
              type="button"
              onClick={() => setLayer("powerbi-forecast")}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 font-mono text-[10px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                layer === "powerbi-forecast"
                  ? "bg-white font-semibold text-[#111827] shadow-xs"
                  : "text-[#4B5563]"
              }`}
            >
              <Code2 className="h-2.5 w-2.5" aria-hidden="true" />
              DAX
            </button>
          </div>
        </div>

        <pre className="mt-2 overflow-x-auto rounded-xl border border-[#E5E7EB] bg-[#111827] p-3 font-mono text-[10.5px] leading-relaxed text-gray-100">
          <code>{layer === "etl-sql" ? cohort.sqlSnippet : cohort.powerBiMeasure}</code>
        </pre>
      </div>
    </section>
  );
}
