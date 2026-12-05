import type { DiagramVariant } from "@/types/portfolio";

interface ArchitectureDiagramProps {
  variant: DiagramVariant;
  className?: string;
}

/**
 * Crisp inline SVG architectural schematics for each portfolio pillar.
 * Uses strict design tokens (#FFFFFF, #F8F9FA, #F5F3EE, #111827, #4B5563, #E5E7EB, #2563EB).
 */
export function ArchitectureDiagram({
  variant,
  className = "",
}: ArchitectureDiagramProps) {
  switch (variant) {
    case "pharma-etl":
      return (
        <svg
          viewBox="0 0 460 112"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="NHS prescribing ETL architecture from BSA feeds to SQL star schema and Power BI"
          className={`w-full h-auto ${className}`}
        >
          <rect x="1" y="1" width="458" height="110" rx="12" fill="#F8F9FA" stroke="#E5E7EB" />
          <rect x="16" y="28" width="96" height="56" rx="8" fill="#FFFFFF" stroke="#E5E7EB" />
          <text x="64" y="51" textAnchor="middle" fill="#111827" fontSize="11" fontWeight="600">
            NHS BSA
          </text>
          <text x="64" y="67" textAnchor="middle" fill="#4B5563" fontSize="9.5" fontFamily="monospace">
            dm+d / CSV
          </text>

          <path d="M114 56H136" stroke="#2563EB" strokeWidth="1.5" strokeDasharray="3 2" />
          <polygon points="136,52 143,56 136,60" fill="#2563EB" />

          <rect x="145" y="28" width="96" height="56" rx="8" fill="#FFFFFF" stroke="#2563EB" />
          <text x="193" y="51" textAnchor="middle" fill="#111827" fontSize="11" fontWeight="600">
            Python ETL
          </text>
          <text x="193" y="67" textAnchor="middle" fill="#2563EB" fontSize="9.5" fontFamily="monospace">
            BNF Validate
          </text>

          <path d="M243 56H265" stroke="#2563EB" strokeWidth="1.5" strokeDasharray="3 2" />
          <polygon points="265,52 272,56 265,60" fill="#2563EB" />

          <rect x="274" y="28" width="82" height="56" rx="8" fill="#FFFFFF" stroke="#E5E7EB" />
          <text x="315" y="51" textAnchor="middle" fill="#111827" fontSize="11" fontWeight="600">
            SQL Star
          </text>
          <text x="315" y="67" textAnchor="middle" fill="#4B5563" fontSize="9.5" fontFamily="monospace">
            42 ICBs
          </text>

          <path d="M358 56H376" stroke="#2563EB" strokeWidth="1.5" />
          <polygon points="376,52 383,56 376,60" fill="#2563EB" />

          <rect x="385" y="28" width="60" height="56" rx="8" fill="#F5F3EE" stroke="#E5E7EB" />
          <text x="415" y="51" textAnchor="middle" fill="#111827" fontSize="10.5" fontWeight="600">
            Power BI
          </text>
          <text x="415" y="67" textAnchor="middle" fill="#4B5563" fontSize="9" fontFamily="monospace">
            DAX KPI
          </text>
        </svg>
      );

    case "ai-gateway":
      return (
        <svg
          viewBox="0 0 460 112"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Multi-provider Shared AI Gateway routing diagram across Gemini, OpenAI, Anthropic, Ollama, and Whisper"
          className={`w-full h-auto ${className}`}
        >
          <rect x="1" y="1" width="458" height="110" rx="12" fill="#F8F9FA" stroke="#E5E7EB" />
          <rect x="16" y="32" width="84" height="48" rx="8" fill="#FFFFFF" stroke="#E5E7EB" />
          <text x="58" y="53" textAnchor="middle" fill="#111827" fontSize="10.5" fontWeight="600">
            Clients
          </text>
          <text x="58" y="68" textAnchor="middle" fill="#4B5563" fontSize="9" fontFamily="monospace">
            /v1/chat
          </text>

          <path d="M102 56H126" stroke="#2563EB" strokeWidth="1.5" />
          <polygon points="126,52 133,56 126,60" fill="#2563EB" />

          <rect x="135" y="20" width="128" height="72" rx="10" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.5" />
          <text x="199" y="44" textAnchor="middle" fill="#111827" fontSize="11" fontWeight="700">
            Shared AI Gateway
          </text>
          <text x="199" y="60" textAnchor="middle" fill="#2563EB" fontSize="9" fontFamily="monospace">
            PII · Rate Limit · Meter
          </text>
          <text x="199" y="76" textAnchor="middle" fill="#4B5563" fontSize="8.5" fontFamily="monospace">
            p95 overhead 11.4ms
          </text>

          <path d="M265 36L302 24" stroke="#9CA3AF" strokeWidth="1.2" />
          <path d="M265 56H302" stroke="#2563EB" strokeWidth="1.5" />
          <path d="M265 76L302 88" stroke="#9CA3AF" strokeWidth="1.2" />

          <rect x="304" y="12" width="140" height="24" rx="6" fill="#FFFFFF" stroke="#E5E7EB" />
          <text x="374" y="28" textAnchor="middle" fill="#111827" fontSize="9.5" fontFamily="monospace">
            Gemini · OpenAI · Claude
          </text>

          <rect x="304" y="44" width="140" height="24" rx="6" fill="#EFF6FF" stroke="#2563EB" />
          <text x="374" y="60" textAnchor="middle" fill="#2563EB" fontSize="9.5" fontWeight="600" fontFamily="monospace">
            Ollama (Zero-Egress)
          </text>

          <rect x="304" y="76" width="140" height="24" rx="6" fill="#F5F3EE" stroke="#E5E7EB" />
          <text x="374" y="92" textAnchor="middle" fill="#111827" fontSize="9.5" fontFamily="monospace">
            Whisper Local Audio
          </text>
        </svg>
      );

    case "n8n-pipeline":
      return (
        <svg
          viewBox="0 0 460 112"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="n8n and Python event automation pipeline with webhook signature verification and dead-letter queue"
          className={`w-full h-auto ${className}`}
        >
          <rect x="1" y="1" width="458" height="110" rx="12" fill="#F8F9FA" stroke="#E5E7EB" />
          <rect x="16" y="30" width="90" height="52" rx="8" fill="#FFFFFF" stroke="#E5E7EB" />
          <text x="61" y="52" textAnchor="middle" fill="#111827" fontSize="10.5" fontWeight="600">
            Webhook
          </text>
          <text x="61" y="67" textAnchor="middle" fill="#4B5563" fontSize="9" fontFamily="monospace">
            HMAC + Dedup
          </text>

          <path d="M108 56H130" stroke="#2563EB" strokeWidth="1.5" />
          <polygon points="130,52 137,56 130,60" fill="#2563EB" />

          <rect x="139" y="30" width="98" height="52" rx="8" fill="#FFFFFF" stroke="#2563EB" />
          <text x="188" y="52" textAnchor="middle" fill="#111827" fontSize="10.5" fontWeight="600">
            n8n + FastAPI
          </text>
          <text x="188" y="67" textAnchor="middle" fill="#2563EB" fontSize="9" fontFamily="monospace">
            Whisper + JSON
          </text>

          <path d="M239 56H261" stroke="#2563EB" strokeWidth="1.5" />
          <polygon points="261,52 268,56 261,60" fill="#2563EB" />

          <rect x="270" y="30" width="84" height="52" rx="8" fill="#FFFFFF" stroke="#E5E7EB" />
          <text x="312" y="52" textAnchor="middle" fill="#111827" fontSize="10.5" fontWeight="600">
            Guardrails
          </text>
          <text x="312" y="67" textAnchor="middle" fill="#4B5563" fontSize="9" fontFamily="monospace">
            Retry / DLQ
          </text>

          <path d="M356 56H376" stroke="#2563EB" strokeWidth="1.5" />
          <polygon points="376,52 383,56 376,60" fill="#2563EB" />

          <rect x="385" y="30" width="60" height="52" rx="8" fill="#F5F3EE" stroke="#E5E7EB" />
          <text x="415" y="52" textAnchor="middle" fill="#111827" fontSize="10.5" fontWeight="600">
            CRM / Ops
          </text>
          <text x="415" y="67" textAnchor="middle" fill="#4B5563" fontSize="9" fontFamily="monospace">
            3.2s avg
          </text>
        </svg>
      );

    case "hospitality-qr":
      return (
        <svg
          viewBox="0 0 460 112"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Hospitality QR ordering and table booking architecture"
          className={`w-full h-auto ${className}`}
        >
          <rect x="1" y="1" width="458" height="110" rx="12" fill="#F8F9FA" stroke="#E5E7EB" />
          <rect x="18" y="28" width="96" height="56" rx="8" fill="#FFFFFF" stroke="#E5E7EB" />
          <text x="66" y="51" textAnchor="middle" fill="#111827" fontSize="10.5" fontWeight="600">
            Signed QR
          </text>
          <text x="66" y="67" textAnchor="middle" fill="#4B5563" fontSize="9" fontFamily="monospace">
            ?table=T04&amp;sig
          </text>

          <path d="M116 56H140" stroke="#2563EB" strokeWidth="1.5" />
          <polygon points="140,52 147,56 140,60" fill="#2563EB" />

          <rect x="149" y="28" width="112" height="56" rx="8" fill="#FFFFFF" stroke="#2563EB" />
          <text x="205" y="51" textAnchor="middle" fill="#111827" fontSize="10.5" fontWeight="600">
            Next.js Storefront
          </text>
          <text x="205" y="67" textAnchor="middle" fill="#2563EB" fontSize="9" fontFamily="monospace">
            Allergens + Cart
          </text>

          <path d="M263 56H287" stroke="#2563EB" strokeWidth="1.5" />
          <polygon points="287,52 294,56 287,60" fill="#2563EB" />

          <rect x="296" y="28" width="146" height="56" rx="8" fill="#F5F3EE" stroke="#E5E7EB" />
          <text x="369" y="51" textAnchor="middle" fill="#111827" fontSize="10.5" fontWeight="600">
            Kitchen + Bookings
          </text>
          <text x="369" y="67" textAnchor="middle" fill="#4B5563" fontSize="9" fontFamily="monospace">
            Stripe + Slot Lock
          </text>
        </svg>
      );

    case "tuition-automation":
      return (
        <svg
          viewBox="0 0 460 112"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Automated driving tuition intake with AI chat/voice triage and Google Apps Script webhook to Google Sheets"
          className={`w-full h-auto ${className}`}
        >
          <rect x="1" y="1" width="458" height="110" rx="12" fill="#F8F9FA" stroke="#E5E7EB" />
          <rect x="16" y="28" width="96" height="56" rx="8" fill="#FFFFFF" stroke="#E5E7EB" />
          <text x="64" y="51" textAnchor="middle" fill="#111827" fontSize="10.5" fontWeight="600">
            Pupil Intake
          </text>
          <text x="64" y="67" textAnchor="middle" fill="#4B5563" fontSize="9" fontFamily="monospace">
            Postcode + Slot
          </text>

          <path d="M114 56H136" stroke="#2563EB" strokeWidth="1.5" />
          <polygon points="136,52 143,56 136,60" fill="#2563EB" />

          <rect x="145" y="28" width="102" height="56" rx="8" fill="#FFFFFF" stroke="#2563EB" />
          <text x="196" y="51" textAnchor="middle" fill="#111827" fontSize="10.5" fontWeight="600">
            AI Chat / Voice
          </text>
          <text x="196" y="67" textAnchor="middle" fill="#2563EB" fontSize="9" fontFamily="monospace">
            24/7 Qualification
          </text>

          <path d="M249 56H271" stroke="#2563EB" strokeWidth="1.5" />
          <polygon points="271,52 278,56 271,60" fill="#2563EB" />

          <rect x="280" y="28" width="164" height="56" rx="8" fill="#F5F3EE" stroke="#E5E7EB" />
          <text x="362" y="51" textAnchor="middle" fill="#111827" fontSize="10.5" fontWeight="600">
            Apps Script -&gt; Sheets
          </text>
          <text x="362" y="67" textAnchor="middle" fill="#4B5563" fontSize="9" fontFamily="monospace">
            LockService · 420ms
          </text>
        </svg>
      );

    case "governance-telemetry":
      return (
        <svg
          viewBox="0 0 460 112"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Data contract assertions and AI metering telemetry"
          className={`w-full h-auto ${className}`}
        >
          <rect x="1" y="1" width="458" height="110" rx="12" fill="#F8F9FA" stroke="#E5E7EB" />
          <rect x="18" y="26" width="128" height="60" rx="8" fill="#FFFFFF" stroke="#E5E7EB" />
          <text x="82" y="50" textAnchor="middle" fill="#111827" fontSize="10.5" fontWeight="600">
            Data Contracts
          </text>
          <text x="82" y="67" textAnchor="middle" fill="#4B5563" fontSize="9" fontFamily="monospace">
            Null / Drift Gate
          </text>

          <rect x="166" y="26" width="128" height="60" rx="8" fill="#FFFFFF" stroke="#2563EB" />
          <text x="230" y="50" textAnchor="middle" fill="#111827" fontSize="10.5" fontWeight="600">
            RLS &amp; PII Audit
          </text>
          <text x="230" y="67" textAnchor="middle" fill="#2563EB" fontSize="9" fontFamily="monospace">
            0 Leakage Policy
          </text>

          <rect x="314" y="26" width="128" height="60" rx="8" fill="#F5F3EE" stroke="#E5E7EB" />
          <text x="378" y="50" textAnchor="middle" fill="#111827" fontSize="10.5" fontWeight="600">
            Spend Telemetry
          </text>
          <text x="378" y="67" textAnchor="middle" fill="#4B5563" fontSize="9" fontFamily="monospace">
            Per-Tenant Caps
          </text>
        </svg>
      );
  }
}
