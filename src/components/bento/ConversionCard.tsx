"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Command, Copy, Mail } from "lucide-react";
import { usePortfolio } from "@/components/interactive/PortfolioContext";
import { CONTACT_EMAIL, LINKEDIN_URL } from "@/data/projects";

export function ConversionCard() {
  const { openPalette } = usePortfolio();
  const [copied, setCopied] = useState<boolean>(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-label="Work with Jaimin Valand"
      className="rounded-2xl border border-[#E5E7EB] bg-[#F5F3EE] p-6 sm:p-8 transition-all duration-200 hover:border-gray-300 hover:shadow-sm"
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div className="max-w-xl">
          <span className="inline-flex items-center rounded-full border border-[#E5E7EB] bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-[#111827]">
            ENGAGEMENT &amp; DELIVERY
          </span>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#111827]">
            Need analytics clarity, a governed AI gateway, or a commercial product build?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
            Available for UK healthcare &amp; commercial data analytics, multi-provider AI automation systems, and high-conversion Next.js web applications.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=Portfolio%20Enquiry`}
            className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Start a Conversation</span>
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 font-mono text-xs font-medium text-[#111827] transition-colors hover:border-gray-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                <span>Copied {CONTACT_EMAIL}</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-[#4B5563]" aria-hidden="true" />
                <span>{CONTACT_EMAIL}</span>
              </>
            )}
          </button>

          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile (opens in a new tab)"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm font-medium text-[#111827] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={openPalette}
            aria-label="Open quick jump"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 font-mono text-xs font-medium text-[#4B5563] transition-colors hover:text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <Command className="h-3.5 w-3.5" aria-hidden="true" />
            <span>K</span>
          </button>
        </div>
      </div>
    </section>
  );
}
