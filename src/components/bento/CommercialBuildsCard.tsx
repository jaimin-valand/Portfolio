"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  FileSpreadsheet,
  MessageSquare,
  QrCode,
  Sparkles,
  Utensils,
} from "lucide-react";
import { HOSPITALITY_TABLES, TUITION_WEBHOOK_EVENTS } from "@/data/projects";
import type { CommercialBuildTab } from "@/types/portfolio";

export function CommercialBuildsCard() {
  const [activeTab, setActiveTab] =
    useState<CommercialBuildTab>("hospitality-qr");
  const [selectedTableIndex, setSelectedTableIndex] = useState<number>(0);

  const selectedTable =
    HOSPITALITY_TABLES[selectedTableIndex] ?? HOSPITALITY_TABLES[0];

  return (
    <section
      aria-label="Interactive Commercial Web and Product Builds Preview"
      className="rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8 transition-all duration-200 hover:border-gray-300 hover:shadow-sm md:col-span-12"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-[#F8F9FA] px-2.5 py-1 font-mono text-[11px] font-medium text-[#2563EB]">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            <span>COMMERCIAL PRODUCT SANDBOX</span>
          </div>
          <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-[#111827]">
            Client Revenue &amp; Operations Platforms
          </h3>
        </div>

        <div
          role="tablist"
          aria-label="Select commercial platform demo"
          className="inline-flex rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "hospitality-qr"}
            onClick={() => setActiveTab("hospitality-qr")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
              activeTab === "hospitality-qr"
                ? "bg-white text-[#111827] shadow-xs"
                : "text-[#4B5563] hover:text-[#111827]"
            }`}
          >
            <QrCode className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
            <span>Hospitality QR &amp; Booking</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "driving-tuition"}
            onClick={() => setActiveTab("driving-tuition")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
              activeTab === "driving-tuition"
                ? "bg-white text-[#111827] shadow-xs"
                : "text-[#4B5563] hover:text-[#111827]"
            }`}
          >
            <FileSpreadsheet className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
            <span>Driving Tuition + AI Intake</span>
          </button>
        </div>
      </div>

      {activeTab === "hospitality-qr" ? (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Floor Grid */}
          <div className="rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] p-4 lg:col-span-7">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#111827]">
                Live Floor &amp; QR Session Map
              </span>
              <span className="font-mono text-[11px] text-[#4B5563]">
                Signed QR Token · Zero App Download
              </span>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {HOSPITALITY_TABLES.map((slot, idx) => {
                const isSelected = idx === selectedTableIndex;
                return (
                  <button
                    key={slot.tableNumber}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedTableIndex(idx)}
                    className={`rounded-xl border p-3 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      isSelected
                        ? "border-[#2563EB] bg-white shadow-xs"
                        : "border-[#E5E7EB] bg-white/70 hover:border-gray-300"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[#111827]">
                        {slot.tableNumber}
                      </span>
                      <Utensils className="h-3 w-3 text-[#2563EB]" aria-hidden="true" />
                    </div>
                    <p className="mt-1 text-[11px] text-[#4B5563]">{slot.zone}</p>
                    <p className="mt-2 font-mono text-[11px] font-medium tabular-nums text-[#111827]">
                      {slot.ticketValue}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Table Detail Mockup */}
          <div className="flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-[#F5F3EE] p-4 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-[#111827]">
                  Session: {selectedTable.tableNumber} · {selectedTable.zone}
                </span>
                <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#2563EB]">
                  {selectedTable.status}
                </span>
              </div>

              <div className="mt-3 space-y-2 rounded-lg border border-[#E5E7EB] bg-white p-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[#4B5563]">QR Context Signature</span>
                  <span className="font-mono text-[11px] text-[#111827]">
                    HMAC-SHA256 Verified
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#4B5563]">Active Basket / Slot</span>
                  <span className="font-mono font-semibold tabular-nums text-[#111827]">
                    {selectedTable.ticketValue}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#4B5563]">Service Turn Pacing</span>
                  <span className="inline-flex items-center gap-1 font-mono tabular-nums text-[#111827]">
                    <Clock className="h-3 w-3 text-[#2563EB]" aria-hidden="true" />
                    {selectedTable.turnMinutes > 0
                      ? `${selectedTable.turnMinutes} min`
                      : "Pre-booked"}
                  </span>
                </div>
              </div>
            </div>

            <p className="mt-3 text-xs text-[#4B5563]">
              Guests scan table QR codes for instant allergen filtering, modifier upsells, and Stripe settlement without waiting for card terminals.
            </p>
          </div>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Webhook & AI Voice/Chat Feed */}
          <div className="rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] p-4 lg:col-span-7">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#111827]">
                Google Apps Script Webhook &amp; AI Triage Stream
              </span>
              <span className="font-mono text-[11px] text-[#2563EB]">
                LockService · £0/mo SaaS
              </span>
            </div>

            <div className="mt-3 space-y-2">
              {TUITION_WEBHOOK_EVENTS.map((evt) => (
                <div
                  key={evt.id}
                  className="flex flex-col gap-2 rounded-xl border border-[#E5E7EB] bg-white p-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-2.5">
                    <MessageSquare
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                      aria-hidden="true"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-[#F8F9FA] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#111827]">
                          {evt.channel}
                        </span>
                        <span className="text-xs font-medium text-[#111827]">
                          {evt.pupilAction}
                        </span>
                      </div>
                      <p className="mt-0.5 font-mono text-[10.5px] text-[#4B5563]">
                        Target: {evt.sheetTarget}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <span className="font-mono text-[11px] tabular-nums text-[#4B5563]">
                      {evt.latencyMs}ms
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10.5px] font-medium text-emerald-700">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      {evt.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Workflow Architecture Summary */}
          <div className="flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-[#F5F3EE] p-4 lg:col-span-5">
            <div>
              <p className="font-mono text-xs font-semibold text-[#111827]">
                Automated Tuition Pipeline
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">
                Learners submit postcode catchment and transmission preferences via web chat or voice note. AI workflows extract structured availability and post directly to the instructor&apos;s Google Sheet ledger via signed Apps Script webhooks.
              </p>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <div className="rounded-lg border border-[#E5E7EB] bg-white p-3">
                <p className="text-[10px] text-[#4B5563]">Booking Conversion</p>
                <p className="mt-0.5 text-sm font-semibold tabular-nums text-[#111827]">
                  +41% Lift
                </p>
              </div>
              <div className="rounded-lg border border-[#E5E7EB] bg-white p-3">
                <p className="text-[10px] text-[#4B5563]">Webhook Reliability</p>
                <p className="mt-0.5 text-sm font-semibold tabular-nums text-[#2563EB]">
                  99.4% Sync
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
