import type {
  GatewayProviderSpec,
  GatewayWorkloadPreset,
  HospitalityTableSlot,
  ExperienceRole,
  OpenSourceRepo,
  Qualification,
  PharmaCohortData,
  PharmaFocusArea,
  PillarFilterValue,
  PortfolioProject,
  TuitionWebhookEvent,
} from "@/types/portfolio";

export interface PillarOption {
  id: PillarFilterValue;
  label: string;
  shortLabel: string;
  description: string;
}

export const PILLAR_OPTIONS: readonly PillarOption[] = [
  {
    id: "all",
    label: "All Systems",
    shortLabel: "All",
    description: "Complete portfolio across analytics, AI infrastructure, and commercial builds",
  },
  {
    id: "analytics",
    label: "Data & Business Analytics",
    shortLabel: "Analytics",
    description: "UK pharmaceutical prescribing intelligence, SQL warehouses, and Power BI",
  },
  {
    id: "ai-engineering",
    label: "AI Engineering & Automation",
    shortLabel: "AI & Automation",
    description: "Multi-provider AI Gateway, local inference, metering, and n8n/Python pipelines",
  },
  {
    id: "commercial-builds",
    label: "Commercial Web & Product Builds",
    shortLabel: "Commercial Builds",
    description: "Production hospitality QR platforms and automated tuition booking systems",
  },
] as const;

export const HERO_METRICS = [
  { label: "NHS Prescribing Rows Modeled", value: "42.8M+" },
  { label: "AI Providers Unified", value: "5" },
  { label: "Gateway Auth Overhead", value: "< 14ms" },
  { label: "Automated Booking Sync", value: "99.4%" },
] as const;

export const PORTFOLIO_PROJECTS: readonly PortfolioProject[] = [
  {
    id: "uk-pharma-analytics",
    slug: "uk-pharma-prescribing-demand",
    title: "UK Pharmaceutical Prescribing & Demand Analytics",
    subtitle: "NHS primary care prescribing ingestion, cohort variance, and regional demand forecasting",
    pillar: "analytics",
    pillarLabel: "Data & Business Analytics",
    colSpan: "md:col-span-7",
    surfaceVariant: "default",
    diagramVariant: "pharma-etl",
    executiveSummary:
      "Unified fragmented NHS OpenPrescribing & wholesale dispensing feeds into executive Power BI scorecards, cutting regional stockout alerts and accelerating monthly commercial reviews from 4 days to 15 minutes.",
    architectSummary:
      "Incremental Python extraction pipelines normalize BNF chemical substance codes into partitioned PostgreSQL/SQL Server star schemas, powering DAX time-intelligence and 12-week seasonal ARIMA demand baselines.",
    metrics: [
      { label: "Forecast Accuracy", value: "94.2%", delta: "+6.8% YoY" },
      { label: "Reporting Cycle", value: "15 min", delta: "-96% manual" },
      { label: "ICB Regions Tracked", value: "42", delta: "Monthly ETL" },
    ],
    stackTags: ["Python", "SQL", "Power BI", "DAX", "Pandas"],
    architectureTags: ["BNF-Star-Schema", "Incremental-ETL", "Row-Level-Security"],
    caseStudy: {
      challenge:
        "Commercial pharmacy and regional supply teams relied on manual CSV reconciliations across 42 Integrated Care Boards, masking formulary switches and seasonal inhaler spikes until shortages occurred.",
      executiveOutcome:
        "Delivered a single source of truth for prescribing share, NIC (Net Ingredient Cost) per 1,000 patients, and forward inventory buffer recommendations.",
      architecturalApproach:
        "Built idempotent Python ingestion jobs validating BNF codes against ODS practice hierarchies, writing to clustered SQL fact tables consumed by Power BI DirectQuery/Import hybrid models.",
      dataFlowSteps: [
        "1. Python Ingestion: Pulls monthly NHS BSA prescribing & dm+d dictionary snapshots with schema checksums.",
        "2. SQL Warehouse: Star schema (`fact_prescribing`, `dim_bnf_product`, `dim_icb_practice`) with indexed composite keys.",
        "3. Demand Layer: Rolling 12-month seasonal decomposition flags anomalous regional uptake > 2.1 sigma.",
        "4. Power BI Semantic Model: Role-scoped DAX measures for Net Ingredient Cost, ADQ volume, and generic substitution rate.",
      ],
      controlsAndReliability: [
        "Automated row-count and null-BNF quarantine assertions before semantic model refresh.",
        "Parameterised SQL views isolate sensitive practice-level aggregates behind workspace RLS.",
        "Deterministic backfill scripts support historical NHS boundary reorganisations.",
      ],
    },
  },
  {
    id: "shared-ai-gateway",
    slug: "multi-provider-shared-ai-gateway",
    title: "Multi-Provider Shared AI Gateway",
    subtitle: "Unified inference proxy with metering, PII policy routing, and local fallback",
    pillar: "ai-engineering",
    pillarLabel: "AI Engineering & Automation",
    colSpan: "md:col-span-5",
    surfaceVariant: "default",
    diagramVariant: "ai-gateway",
    executiveSummary:
      "Centralised five cloud and local AI providers behind one governed endpoint—preventing shadow API spend, enforcing data residency for sensitive workloads, and eliminating single-vendor outages.",
    architectSummary:
      "OpenAI-compatible FastAPI/TypeScript router dispatching across Gemini, OpenAI, Anthropic, Local Ollama, and Local Whisper with token-bucket rate limits, cost attribution headers, and circuit-breaker fallback.",
    metrics: [
      { label: "Providers Routed", value: "5", delta: "Cloud + Local" },
      { label: "Proxy Overhead", value: "11.4ms", delta: "p95 latency" },
      { label: "Token Spend Saved", value: "38%", delta: "Tiered routing" },
    ],
    stackTags: ["TypeScript", "Python", "Ollama", "Whisper", "Redis"],
    architectureTags: ["OpenAI-Compat-Proxy", "Token-Metering", "Zero-Egress-Mode"],
    caseStudy: {
      challenge:
        "Internal automations and client apps duplicated API keys across scripts with no per-tenant spend caps, inconsistent retry logic, and risk of sending sensitive records to external cloud endpoints.",
      executiveOutcome:
        "Consolidated billing, audit logging, and policy-driven routing so teams get instant model portability and predictable monthly AI unit economics.",
      architecturalApproach:
        "Implemented a stateless edge gateway translating normalized chat and audio payloads to Gemini, OpenAI, Anthropic, Ollama, and Whisper backends, backed by atomic sliding-window token metering.",
      dataFlowSteps: [
        "1. Auth & Tenant Tagging: Validates scoped virtual keys (`x-tenant-id`, `x-budget-tier`).",
        "2. Policy Inspector: Detects PII/local-only flags and forces air-gapped routing to Local Ollama or Local Whisper.",
        "3. Smart Dispatcher: Selects optimal model by latency SLA and token cost, with automatic failover on 429/5xx.",
        "4. Metering Ledger: Records prompt/completion tokens, latency_ms, and provider cost in append-only telemetry.",
      ],
      controlsAndReliability: [
        "Hard per-key daily token ceilings and burst rate-limiters return RFC-compliant Retry-After headers.",
        "Zero-retention local route keeps audio transcription (Whisper) and sensitive summarization off external clouds.",
        "Structured JSON schema validation ensures downstream n8n workflows never break on malformed outputs.",
      ],
    },
  },
  {
    id: "n8n-python-orchestration",
    slug: "n8n-python-automation-pipelines",
    title: "n8n & Python Event Automation Pipelines",
    subtitle: "Deterministic document triage, webhook enrichment, and structured CRM/Ops sync",
    pillar: "ai-engineering",
    pillarLabel: "AI Engineering & Automation",
    colSpan: "md:col-span-5",
    surfaceVariant: "default",
    diagramVariant: "n8n-pipeline",
    executiveSummary:
      "Replaced repetitive manual inbox triage, voice-note transcription, and spreadsheet updates with auditable automation pipelines that process client enquiries around the clock.",
    architectSummary:
      "Event-driven n8n orchestrators paired with Python FastAPI workers calling the Shared AI Gateway for Whisper transcription, structured extraction, idempotent webhook replay, and Slack/Sheets alerting.",
    metrics: [
      { label: "Hours Saved / Mo", value: "110+", delta: "Ops & Admin" },
      { label: "Webhook Replay", value: "100%", delta: "Idempotent DLQ" },
      { label: "Avg Triage Time", value: "3.2s", delta: "End-to-end" },
    ],
    stackTags: ["n8n", "Python", "FastAPI", "Webhooks", "Local Whisper"],
    architectureTags: ["Idempotent-DLQ", "Event-Driven", "Schema-Guardrails"],
    caseStudy: {
      challenge:
        "High-frequency operational enquiries arrived across web forms, WhatsApp/SMS, and voicemails, creating multi-hour response delays and manual re-keying errors.",
      executiveOutcome:
        "Automated classification, urgency scoring, and downstream calendar/CRM updates while keeping human operators in the loop for edge cases.",
      architecturalApproach:
        "Decoupled webhook ingestion from AI processing using signed request verification, deduplication keys, and dead-letter retry queues.",
      dataFlowSteps: [
        "1. Webhook Ingress: Verifies HMAC signatures and deduplicates payload hashes.",
        "2. Enrichment Worker: Transcribes audio via Local Whisper and extracts intent JSON via Shared AI Gateway.",
        "3. Deterministic Rules: Validates dates, postcodes, and service tiers before committing downstream writes.",
        "4. Audit & Alert: Logs execution trace and flags low-confidence classifications for one-click review.",
      ],
      controlsAndReliability: [
        "Exponential backoff and dead-letter storage prevent silent drops during third-party API maintenance.",
        "Strict JSON schema enforcement blocks hallucinated fields from entering production sheets or CRMs.",
      ],
    },
  },
  {
    id: "hospitality-qr-platform",
    slug: "hospitality-qr-ordering-booking",
    title: "Hospitality QR Table Ordering & Booking Platform",
    subtitle: "Frictionless table-side ordering, live kitchen pacing, and reservation flow",
    pillar: "commercial-builds",
    pillarLabel: "Commercial Web & Product Builds",
    colSpan: "md:col-span-7",
    surfaceVariant: "default",
    diagramVariant: "hospitality-qr",
    executiveSummary:
      "Built a mobile-first QR table ordering and reservation web application that lifts average order value with smart modifier prompts and frees floor staff during peak weekend service.",
    architectSummary:
      "Next.js App Router storefront with table-scoped signed QR URLs, optimistic cart state, kitchen ticket batching, and reservation capacity throttling backed by structured serverless webhooks.",
    metrics: [
      { label: "QR Checkout Speed", value: "28s", delta: "No app install" },
      { label: "Table Turn Gain", value: "+18%", delta: "Peak service" },
      { label: "Mobile Lighthouse", value: "98", delta: "Performance" },
    ],
    stackTags: ["Next.js", "TypeScript", "Tailwind CSS", "Stripe", "Webhooks"],
    architectureTags: ["Signed-QR-Context", "Optimistic-Cart", "Edge-Menu-Cache"],
    caseStudy: {
      challenge:
        "Busy hospitality venues struggled with bottlenecked bill payments, missed drink re-orders during peak hours, and clunky PDF menus on mobile browsers.",
      executiveOutcome:
        "Guests scan a table QR code, browse a fast visual menu with dietary filters, place drinks/food orders directly, and book future tables in under 30 seconds.",
      architecturalApproach:
        "Engineered server-rendered menu pages with sub-second edge caching, signed table-session tokens to prevent spoofed orders, and real-time order-state webhooks.",
      dataFlowSteps: [
        "1. Table Scan: Signed QR token resolves venue zone, table number, and active service menu.",
        "2. Menu & Modifiers: Instant client filtering for allergens, sides, and pairings with zero layout shift.",
        "3. Order Dispatch: Idempotent checkout posts structured ticket items to kitchen/bar display webhooks.",
        "4. Reservation Sync: Time-slot availability checks prevent double-booking across walk-ins and online slots.",
      ],
      controlsAndReliability: [
        "HMAC-signed table tokens and rate limiting protect against out-of-venue spoofed table orders.",
        "Graceful offline retry notice preserves guest basket state on patchy venue Wi-Fi.",
      ],
    },
  },
  {
    id: "driving-tuition-platform",
    slug: "automated-driving-tuition-platform",
    title: "Automated Driving Tuition & AI Intake Platform",
    subtitle: "Conversion-focused web app with Google Sheets/Apps Script webhooks & AI chat/voice triage",
    pillar: "commercial-builds",
    pillarLabel: "Commercial Web & Product Builds",
    colSpan: "md:col-span-7",
    surfaceVariant: "default",
    diagramVariant: "tuition-automation",
    executiveSummary:
      "Engineered a complete commercial web presence and booking intake engine for an independent driving school—capturing pupil postcode, transmission preference, and availability automatically without costly SaaS subscriptions.",
    architectSummary:
      "Next.js conversion frontend integrated with hardened Google Apps Script webhooks writing directly to structured Google Sheets ledgers, paired with AI chat and voice-note qualification workflows.",
    metrics: [
      { label: "Lead-to-Book Lift", value: "+41%", delta: "24/7 AI intake" },
      { label: "SaaS Overhead", value: "£0/mo", delta: "Apps Script core" },
      { label: "Sheet Sync Latency", value: "420ms", delta: "Verified write" },
    ],
    stackTags: ["Next.js", "TypeScript", "Google Apps Script", "Google Sheets", "AI Voice/Chat"],
    architectureTags: ["Apps-Script-Webhook", "AI-Intake-Triage", "Zero-SaaS-Ledger"],
    links: [
      { kind: "live", label: "Live site", href: "https://anew-driving-tuition.github.io/anew-driving-tuition/" },
      { kind: "code", label: "Source", href: "https://github.com/anew-driving-tuition/anew-driving-tuition" },
    ],
    caseStudy: {
      challenge:
        "Instructors lose high-intent learners when calls go unanswered during 2-hour driving lessons, while off-the-shelf booking SaaS tools charge per-pupil fees and resist custom postcode rules.",
      executiveOutcome:
        "Learners check postcode coverage, ask syllabus/pricing questions via AI chat or voice note, and lock in lesson requests that land straight in the instructor's live Google Sheet schedule.",
      architecturalApproach:
        "Built a fast static/ISR Next.js frontend with server-side validation posting to authenticated Google Apps Script endpoints, triggering AI summary & SMS/WhatsApp confirmation flows.",
      dataFlowSteps: [
        "1. Pupil Capture: Validates UK postcode catchment, manual/automatic preference, and test date window.",
        "2. AI Chat / Voice Flow: Summarises unstructured pupil voice notes or FAQs into structured booking metadata.",
        "3. Apps Script Webhook: Atomically appends validated lead rows into Google Sheets with LockService concurrency control.",
        "4. Instructor Digest: Dispatches a clean slot summary with one-tap confirmation status.",
      ],
      controlsAndReliability: [
        "Apps Script `LockService` prevents concurrent webhook race conditions on row appends.",
        "Honeypot and server-side payload signing eliminate form spam before reaching the sheet.",
      ],
    },
  },
  {
    id: "governance-observability",
    slug: "analytics-ai-governance-layer",
    title: "NHS & Commercial Data Quality + AI Metering Standards",
    subtitle: "Schema validation, row-level auditability, and cost guardrails across every build",
    pillar: "analytics",
    pillarLabel: "Data & Business Analytics",
    colSpan: "md:col-span-5",
    surfaceVariant: "default",
    diagramVariant: "governance-telemetry",
    executiveSummary:
      "Embeds auditability and reliability into every analytics model and AI automation—ensuring stakeholders trust every dashboard KPI and leadership controls AI unit costs.",
    architectSummary:
      "Cross-cutting engineering layer combining SQL data-contract assertions, Power BI refresh telemetry, and gateway token/latency observability.",
    metrics: [
      { label: "Schema Checks", value: "100%", delta: "Pre-publish gate" },
      { label: "Audit Traceability", value: "Full", delta: "Source to KPI" },
      { label: "PII Leakage", value: "0", delta: "Policy enforced" },
    ],
    stackTags: ["SQL Assertions", "Python", "Power BI", "Telemetry", "TypeScript"],
    architectureTags: ["Data-Contracts", "Deterministic-Audit", "Cost-Caps"],
    caseStudy: {
      challenge:
        "Dashboards and AI pipelines lose executive confidence the moment stale feeds, silent schema drift, or unmonitored API spikes appear.",
      executiveOutcome:
        "Every deliverable ships with explicit freshness indicators, reconciliation totals, and budget thresholds.",
      architecturalApproach:
        "Standardised pre-commit data validation gates in Python/SQL alongside structured JSON telemetry across all API and webhook handlers.",
      dataFlowSteps: [
        "1. Contract Check: Validates column types, date continuity, and reference lookup completeness.",
        "2. Reconciliation: Compares aggregate totals between raw extracts and curated warehouse tables.",
        "3. Telemetry Surface: Exposes last-refresh timestamps and AI token spend directly to operators.",
      ],
      controlsAndReliability: [
        "Failed contract checks halt downstream semantic refreshes rather than publishing partial numbers.",
        "Telemetry logs redact sensitive fields while preserving correlation IDs for rapid debugging.",
      ],
    },
  },
] as const;

export const GATEWAY_PROVIDERS: readonly GatewayProviderSpec[] = [
  {
    id: "gemini",
    name: "Gemini 2.5",
    deployment: "Cloud API",
    regionOrHost: "europe-west2",
    rpmLimit: 300,
  },
  {
    id: "openai",
    name: "OpenAI GPT-4o",
    deployment: "Cloud API",
    regionOrHost: "eu-central",
    rpmLimit: 240,
  },
  {
    id: "anthropic",
    name: "Anthropic Claude",
    deployment: "Cloud API",
    regionOrHost: "eu-west",
    rpmLimit: 180,
  },
  {
    id: "ollama",
    name: "Local Ollama",
    deployment: "Local Edge",
    regionOrHost: "127.0.0.1:11434",
    rpmLimit: 999,
  },
  {
    id: "whisper",
    name: "Local Whisper",
    deployment: "Local Edge",
    regionOrHost: "127.0.0.1:9000",
    rpmLimit: 999,
  },
] as const;

export const GATEWAY_PRESETS: readonly GatewayWorkloadPreset[] = [
  {
    id: "pharma-brief",
    label: "NHS Prescribing Brief",
    description: "Long-context BNF variance synthesis with low-latency structured JSON output.",
    recommendedProvider: "gemini",
    fallbackProvider: "anthropic",
    modelName: "gemini-2.5-flash",
    latencyMs: 310,
    estimatedCostPer1k: "£0.0004",
    piiPolicy: "Tokenized Schema",
    quotaUtilizationPct: 34,
    cliPreview: "POST /v1/chat/completions  x-route: gemini-2.5-flash  x-budget: analytics",
  },
  {
    id: "pii-local",
    label: "Sensitive Patient Notes",
    description: "Zero-egress policy forces inference onto on-premise Ollama weights.",
    recommendedProvider: "ollama",
    fallbackProvider: "ollama",
    modelName: "llama3.2:8b-instruct",
    latencyMs: 490,
    estimatedCostPer1k: "£0.0000",
    piiPolicy: "Air-Gapped Local Only",
    quotaUtilizationPct: 18,
    cliPreview: "POST /v1/chat/completions  x-policy: zero-egress  -> local:ollama",
  },
  {
    id: "voice-intake",
    label: "Tuition Voice Enquiry",
    description: "Learner voice note transcribed locally via Whisper before CRM extraction.",
    recommendedProvider: "whisper",
    fallbackProvider: "openai",
    modelName: "whisper-large-v3-turbo",
    latencyMs: 620,
    estimatedCostPer1k: "£0.0000",
    piiPolicy: "Air-Gapped Local Only",
    quotaUtilizationPct: 22,
    cliPreview: "POST /v1/audio/transcriptions  x-route: local:whisper  -> n8n-hook",
  },
  {
    id: "architect-spec",
    label: "SQL & Schema Audit",
    description: "High-reasoning SQL query review routed to Anthropic with OpenAI fallback.",
    recommendedProvider: "anthropic",
    fallbackProvider: "openai",
    modelName: "claude-sonnet-4",
    latencyMs: 740,
    estimatedCostPer1k: "£0.0042",
    piiPolicy: "Redacted Before Egress",
    quotaUtilizationPct: 47,
    cliPreview: "POST /v1/chat/completions  x-route: anthropic  fallback: openai",
  },
] as const;

export const PHARMA_COHORTS: Record<PharmaFocusArea, PharmaCohortData> = {
  cardiovascular: {
    id: "cardiovascular",
    label: "Cardiovascular (BNF 02)",
    bnfChapter: "BNF 02.05 / 02.12",
    monthlyRxVolume: "14.6M",
    forecastAccuracy: "95.4%",
    stockoutReduction: "-31%",
    variancePct: "+4.2%",
    monthlySeries: [62, 65, 64, 68, 71, 70, 74, 77, 79, 82, 85, 88],
    sqlSnippet: `SELECT icb_code, bnf_chemical_id,
  SUM(items) AS rx_items,
  ROUND(AVG(nic_pence / NULLIF(items,0)), 2) AS avg_nic
FROM nhs.fact_prescribing
WHERE bnf_chapter = '02'
GROUP BY 1, 2;`,
    powerBiMeasure: `YoY Rx Growth % =
VAR PrevYr = CALCULATE([Total Rx Items], SAMEPERIODLASTYEAR('DimDate'[Date]))
RETURN DIVIDE([Total Rx Items] - PrevYr, PrevYr)`,
  },
  respiratory: {
    id: "respiratory",
    label: "Respiratory (BNF 03)",
    bnfChapter: "BNF 03.01 / 03.02",
    monthlyRxVolume: "8.9M",
    forecastAccuracy: "93.1%",
    stockoutReduction: "-38%",
    variancePct: "+11.8%",
    monthlySeries: [78, 72, 66, 58, 52, 49, 51, 56, 67, 79, 89, 94],
    sqlSnippet: `SELECT practice_postcode_area,
  DATE_TRUNC('month', period_date) AS rx_month,
  SUM(adq_usage) AS total_adq
FROM nhs.fact_prescribing
WHERE bnf_chapter = '03'
GROUP BY 1, 2;`,
    powerBiMeasure: `Winter Surge Index =
DIVIDE([Rolling 3M Inhaler Items], [Annual Baseline Avg], 0)`,
  },
  biologics: {
    id: "biologics",
    label: "Specialty & Biosimilars",
    bnfChapter: "BNF 08 / 10.01",
    monthlyRxVolume: "1.4M",
    forecastAccuracy: "94.2%",
    stockoutReduction: "-24%",
    variancePct: "+7.6%",
    monthlySeries: [41, 44, 46, 49, 53, 55, 59, 63, 66, 70, 74, 79],
    sqlSnippet: `SELECT trust_ods_code, biosimilar_flag,
  SUM(actual_cost) AS net_spend_gbp
FROM nhs.fact_secondary_care_rx
WHERE fiscal_quarter >= '2025-Q1'
GROUP BY 1, 2;`,
    powerBiMeasure: `Biosimilar Adoption % =
DIVIDE(CALCULATE([Total Rx Items], DimProduct[IsBiosimilar] = TRUE()), [Total Rx Items])`,
  },
} as const;

export const HOSPITALITY_TABLES: readonly HospitalityTableSlot[] = [
  {
    tableNumber: "T-04",
    zone: "Courtyard",
    status: "Ordered via QR",
    ticketValue: "£64.50",
    turnMinutes: 38,
  },
  {
    tableNumber: "T-09",
    zone: "Main Dining",
    status: "Occupied",
    ticketValue: "£112.00",
    turnMinutes: 52,
  },
  {
    tableNumber: "T-12",
    zone: "Window",
    status: "Reserved",
    ticketValue: "19:30 Slot",
    turnMinutes: 0,
  },
  {
    tableNumber: "T-15",
    zone: "Terrace",
    status: "Ordered via QR",
    ticketValue: "£42.80",
    turnMinutes: 24,
  },
] as const;

export const TUITION_WEBHOOK_EVENTS: readonly TuitionWebhookEvent[] = [
  {
    id: "evt-1",
    channel: "AI Voice",
    pupilAction: "Auto lessons · LS6 postcode · Tue/Thu PM",
    sheetTarget: "Leads_2026!A142",
    latencyMs: 390,
    status: "Synced",
  },
  {
    id: "evt-2",
    channel: "Web Chat",
    pupilAction: "Intensive 20h block · Manual · Test Nov",
    sheetTarget: "Bookings_Queue!B88",
    latencyMs: 415,
    status: "Confirmed",
  },
  {
    id: "evt-3",
    channel: "SMS Form",
    pupilAction: "Mock test slot request · Confirmed by AI",
    sheetTarget: "Schedule_Master!D29",
    latencyMs: 340,
    status: "Confirmed",
  },
] as const;

export const SITE_URL = "https://jaimin-valand.github.io/Portfolio/";
export const CONTACT_EMAIL = "j.valand@outlook.com";
export const LINKEDIN_URL = "https://www.linkedin.com/in/jaimin-valand";
export const GITHUB_PROFILE_URL = "https://github.com/jaimin-valand";

export const OPEN_SOURCE_REPOS: readonly OpenSourceRepo[] = [
  {
    name: "pharmacy-warehouse-dashboard",
    href: "https://github.com/jaimin-valand/pharmacy-warehouse-dashboard",
    category: "Analytics",
    summary:
      "Interactive pharmacy warehouse dashboard tracking reorder points, batch expiry risk, supplier on-time performance and storage capacity.",
    highlights: ["Expiry risk by batch", "Supplier OTIF", "Power BI twin"],
    language: "Python",
    tags: ["Streamlit", "Plotly", "pandas"],
  },
  {
    name: "supply-chain-control-tower",
    href: "https://github.com/jaimin-valand/supply-chain-control-tower",
    category: "Analytics",
    summary:
      "End-to-end supply chain analytics: Python ETL into a SQL star schema, a governed KPI layer and a Tableau dashboard across five UK distribution centres.",
    highlights: ["OTIF & fill rate", "Reconciliation checks", "Dataset swap test"],
    language: "Python",
    tags: ["SQL", "ETL", "Tableau"],
  },
  {
    name: "Global-Superstore-Sales-Dashboard",
    href: "https://github.com/jaimin-valand/Global-Superstore-Sales-Dashboard",
    category: "Analytics",
    summary:
      "Power BI sales analytics on the Global Superstore dataset covering profit, customers, products, markets and shipping performance.",
    highlights: ["DAX measures", "Market comparison", "Monthly trends"],
    language: "Power BI",
    tags: ["DAX", "Power Query", "SQL"],
  },
  {
    name: "forge-db-java",
    href: "https://github.com/jaimin-valand/forge-db-java",
    category: "Systems",
    summary:
      "ForgeDB: a small relational database engine written from scratch in Java 21, built to make database internals inspectable.",
    highlights: ["SQL parser", "Storage engine", "Benchmarks"],
    language: "Java",
    tags: ["Java 21", "Databases", "CI"],
  },
  {
    name: "mini-redis-java",
    href: "https://github.com/jaimin-valand/mini-redis-java",
    category: "Systems",
    summary:
      "A Redis-inspired in-memory data server with RESP2 networking, concurrent clients, TTL expiry, lists and append-only persistence.",
    highlights: ["RESP2 protocol", "TTL expiry", "AOF recovery"],
    language: "Java",
    tags: ["Java 21", "Networking", "Docker"],
  },
  {
    name: "mini-c-compiler",
    href: "https://github.com/jaimin-valand/mini-c-compiler",
    category: "Systems",
    summary:
      "A compact C compiler that turns a small C-like language into x86-64 assembly, with its own lexer, parser, AST and code generator.",
    highlights: ["Recursive descent", "Symbol resolution", "x86-64 codegen"],
    language: "C",
    tags: ["Compilers", "x86-64", "Make"],
  },
  {
    name: "vaultseek",
    href: "https://github.com/jaimin-valand/jaimin-valand-vaultseek",
    category: "Search & AI",
    summary:
      "VaultSeek: a local-first search platform that grows from crawling and information retrieval into a distributed private search engine.",
    highlights: ["Crawler", "Ranking", "Distributed index"],
    language: "Python",
    tags: ["Search", "IR", "Docker"],
  },
] as const;

export const EXPERIENCE: readonly ExperienceRole[] = [
  {
    organisation: "Trion Pharma Ltd",
    role: "Data Analyst",
    sector: "Pharmaceutical",
    current: true,
    summary:
      "SQL and Power BI analytics for a UK pharmaceutical business, with a focus on clean, governed reporting data.",
    focus: ["Power BI & DAX", "SQL reporting", "Data governance"],
    relatedRepo: {
      name: "pharmacy-warehouse-dashboard",
      href: "https://github.com/jaimin-valand/pharmacy-warehouse-dashboard",
    },
  },
  {
    organisation: "Aquaforce Trading Ltd",
    role: "Data Analyst",
    sector: "Supply chain",
    summary:
      "Supply chain analytics across delivery, inventory and supplier data, from ETL through to dashboards.",
    focus: ["ETL pipelines", "KPI design", "Tableau"],
    relatedRepo: {
      name: "supply-chain-control-tower",
      href: "https://github.com/jaimin-valand/supply-chain-control-tower",
    },
  },
  {
    organisation: "BISAG-N, Government of India",
    role: "Intern",
    sector: "Public sector",
    summary:
      "Geospatial and location data work supporting city planning projects.",
    focus: ["Geospatial data", "Location analytics", "Public sector"],
  },
] as const;

export const QUALIFICATIONS: readonly Qualification[] = [
  {
    title: "MBA with Professional Practice",
    institution: "The University of Law",
    status: "In progress",
  },
  {
    title: "MSc Computer Science",
    institution: "Ravensbourne University London",
    status: "Completed",
  },
  {
    title: "Bachelor of Computer Engineering",
    institution: "Gujarat Technological University",
    status: "Completed",
  },
] as const;

export const CERTIFICATIONS: readonly Qualification[] = [
  {
    title: "Microsoft Azure Fundamentals (AZ-900)",
    institution: "Microsoft",
    status: "In progress",
  },
  {
    title: "ISTQB Foundation Level",
    institution: "ISTQB",
    status: "In progress",
  },
  {
    title: "AWS Educate: Introduction to Cloud 101",
    institution: "Amazon Web Services",
    status: "Completed",
  },
] as const;
