"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  Lock,
  Network,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { usePortfolio } from "@/components/interactive/PortfolioContext";
import { GATEWAY_PRESETS, GATEWAY_PROVIDERS } from "@/data/projects";

export function GatewaySimulator() {
  const { selectedGatewayPresetId, setSelectedGatewayPresetId, viewMode } =
    usePortfolio();
  const [forceLocalOnly, setForceLocalOnly] = useState<boolean>(false);

  const activePreset =
    GATEWAY_PRESETS.find((p) => p.id === selectedGatewayPresetId) ??
    GATEWAY_PRESETS[0];

  const effectiveProviderId = forceLocalOnly
    ? activePreset.recommendedProvider === "whisper"
      ? "whisper"
      : "ollama"
    : activePreset.recommendedProvider;

  const activeProvider =
    GATEWAY_PROVIDERS.find((p) => p.id === effectiveProviderId) ??
    GATEWAY_PROVIDERS[0];

  const effectiveLatency = forceLocalOnly
    ? activePreset.recommendedProvider === "whisper"
      ? 620
      : 475
    : activePreset.latencyMs;

  const effectiveCost = forceLocalOnly
    ? "£0.0000"
    : activePreset.estimatedCostPer1k;

  const effectivePolicy = forceLocalOnly
    ? "Air-Gapped Local Only"
    : activePreset.piiPolicy;

  return (
    <section
      aria-label="Interactive Shared AI Gateway Router"
      className="rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8 transition-all duration-200 hover:border-gray-300 hover:shadow-sm md:col-span-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-[#F8F9FA] px-2.5 py-1 font-mono text-[11px] font-medium text-[#2563EB]">
            <Network className="h-3 w-3" aria-hidden="true" />
            <span>LIVE ROUTER SANDBOX · AI GATEWAY</span>
          </div>
          <h3 className="mt-3 text-lg font-semibold tracking-tight text-[#111827]">
            Multi-Provider Shared AI Gateway
          </h3>
          <p className="mt-1 text-sm text-[#4B5563]">
            {viewMode === "architect"
              ? "Simulate policy-based dispatch, token metering, and zero-egress failover across cloud and local inference endpoints."
              : "Test how workloads automatically choose the fastest, lowest-cost, or private on-premise AI model."}
          </p>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={forceLocalOnly}
          onClick={() => setForceLocalOnly((prev) => !prev)}
          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
            forceLocalOnly
              ? "border-[#2563EB] bg-blue-50 text-[#2563EB]"
              : "border-[#E5E7EB] bg-[#F8F9FA] text-[#4B5563] hover:text-[#111827]"
          }`}
        >
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Zero-Egress Local Mode: {forceLocalOnly ? "ON" : "AUTO"}</span>
        </button>
      </div>

      {/* Workload Selector */}
      <div
        role="group"
        aria-label="Select AI gateway workload preset"
        className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4"
      >
        {GATEWAY_PRESETS.map((preset) => {
          const isSelected = preset.id === activePreset.id;
          return (
            <button
              key={preset.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedGatewayPresetId(preset.id)}
              className={`rounded-xl border px-3 py-2 text-left text-xs transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                isSelected
                  ? "border-[#2563EB] bg-blue-50/60 font-semibold text-[#111827]"
                  : "border-[#E5E7EB] bg-[#F8F9FA] text-[#4B5563] hover:border-gray-300 hover:text-[#111827]"
              }`}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      {/* Provider Mesh */}
      <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
        {GATEWAY_PROVIDERS.map((provider) => {
          const isRouted = provider.id === activeProvider.id;
          const isFallback =
            !forceLocalOnly &&
            provider.id === activePreset.fallbackProvider &&
            provider.id !== activeProvider.id;

          return (
            <motion.div
              key={provider.id}
              layout
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              className={`rounded-xl border p-3 transition-colors ${
                isRouted
                  ? "border-[#2563EB] bg-blue-50/70"
                  : isFallback
                    ? "border-gray-300 bg-[#F5F3EE]"
                    : "border-[#E5E7EB] bg-[#F8F9FA] opacity-75"
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="text-xs font-semibold text-[#111827]">
                  {provider.name}
                </span>
                <span
                  className={`h-2 w-2 rounded-full ${
                    isRouted
                      ? "bg-[#2563EB]"
                      : isFallback
                        ? "bg-amber-500"
                        : "bg-gray-300"
                  }`}
                  aria-hidden="true"
                />
              </div>
              <p className="mt-1 font-mono text-[10px] text-[#4B5563]">
                {provider.deployment}
              </p>
              <p className="mt-1 font-mono text-[10px] text-[#111827]">
                {isRouted ? "ACTIVE ROUTE" : isFallback ? "FALLBACK" : provider.regionOrHost}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Telemetry & Metering Readout */}
      <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] p-4 sm:grid-cols-4">
        <div>
          <p className="text-[11px] font-medium text-[#4B5563]">Target Model</p>
          <p className="mt-0.5 truncate font-mono text-xs font-semibold text-[#111827]">
            {forceLocalOnly
              ? effectiveProviderId === "whisper"
                ? "whisper-large-v3"
                : "llama3.2:8b-local"
              : activePreset.modelName}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-medium text-[#4B5563]">Est. Latency</p>
          <p className="mt-0.5 flex items-center gap-1 font-mono text-xs font-semibold tabular-nums text-[#111827]">
            <Activity className="h-3 w-3 text-[#2563EB]" aria-hidden="true" />
            {effectiveLatency} ms
          </p>
        </div>
        <div>
          <p className="text-[11px] font-medium text-[#4B5563]">Cost / 1K Tok</p>
          <p className="mt-0.5 font-mono text-xs font-semibold tabular-nums text-[#111827]">
            {effectiveCost}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-medium text-[#4B5563]">Security Gate</p>
          <p className="mt-0.5 flex items-center gap-1 text-xs font-semibold text-[#2563EB]">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{effectivePolicy}</span>
          </p>
        </div>
      </div>

      {/* Quota Metering Bar + CLI Request Trace */}
      <div className="mt-4 space-y-2.5">
        <div className="flex items-center justify-between text-[11px] text-[#4B5563]">
          <span>Tenant Hourly Token Budget Utilization</span>
          <span className="font-mono font-medium tabular-nums text-[#111827]">
            {activePreset.quotaUtilizationPct}% / 100% cap
          </span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E5E7EB]">
          <motion.div
            initial={false}
            animate={{ width: `${activePreset.quotaUtilizationPct}%` }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            className="h-full rounded-full bg-[#2563EB]"
          />
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-[#E5E7EB] bg-[#111827] px-3 py-2 font-mono text-[11px] text-gray-100">
          <Terminal className="h-3.5 w-3.5 shrink-0 text-blue-400" aria-hidden="true" />
          <code className="truncate">
            {forceLocalOnly
              ? "POST /v1/chat/completions  x-policy: zero-egress  -> local:edge"
              : activePreset.cliPreview}
          </code>
        </div>
      </div>
    </section>
  );
}
