export type PillarCategory =
  | "analytics"
  | "ai-engineering"
  | "commercial-builds";

export type PillarFilterValue = "all" | PillarCategory;

export type ViewMode = "executive" | "architect";

export type DiagramVariant =
  | "pharma-etl"
  | "ai-gateway"
  | "n8n-pipeline"
  | "hospitality-qr"
  | "tuition-automation"
  | "governance-telemetry";

export interface ProjectMetric {
  label: string;
  value: string;
  delta?: string;
}

export interface CaseStudyBreakdown {
  challenge: string;
  executiveOutcome: string;
  architecturalApproach: string;
  dataFlowSteps: readonly string[];
  controlsAndReliability: readonly string[];
}

export interface ProjectLink {
  kind: "code" | "live";
  label: string;
  href: string;
}

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  pillar: PillarCategory;
  pillarLabel: string;
  colSpan: "md:col-span-7" | "md:col-span-5" | "md:col-span-6" | "md:col-span-12";
  surfaceVariant: "default" | "highlight";
  diagramVariant: DiagramVariant;
  executiveSummary: string;
  architectSummary: string;
  metrics: readonly ProjectMetric[];
  stackTags: readonly string[];
  architectureTags: readonly string[];
  caseStudy: CaseStudyBreakdown;
  links?: readonly ProjectLink[];
}

export type RepoCategory = "Analytics" | "Systems" | "Search & AI";

export interface OpenSourceRepo {
  name: string;
  href: string;
  category: RepoCategory;
  summary: string;
  highlights: readonly string[];
  language: string;
  tags: readonly string[];
}

export type GatewayProviderId =
  | "gemini"
  | "openai"
  | "anthropic"
  | "ollama"
  | "whisper";

export interface GatewayWorkloadPreset {
  id: string;
  label: string;
  description: string;
  recommendedProvider: GatewayProviderId;
  fallbackProvider: GatewayProviderId;
  modelName: string;
  latencyMs: number;
  estimatedCostPer1k: string;
  piiPolicy: "Redacted Before Egress" | "Air-Gapped Local Only" | "Tokenized Schema";
  quotaUtilizationPct: number;
  cliPreview: string;
}

export interface GatewayProviderSpec {
  id: GatewayProviderId;
  name: string;
  deployment: "Cloud API" | "Local Edge";
  regionOrHost: string;
  rpmLimit: number;
}

export type PharmaFocusArea = "cardiovascular" | "respiratory" | "biologics";

export type PharmaPipelineLayer = "etl-sql" | "powerbi-forecast";

export interface PharmaCohortData {
  id: PharmaFocusArea;
  label: string;
  bnfChapter: string;
  monthlyRxVolume: string;
  forecastAccuracy: string;
  stockoutReduction: string;
  variancePct: string;
  monthlySeries: readonly number[];
  sqlSnippet: string;
  powerBiMeasure: string;
}

export type CommercialBuildTab = "hospitality-qr" | "driving-tuition";

export interface HospitalityTableSlot {
  tableNumber: string;
  zone: string;
  status: "Occupied" | "Ordered via QR" | "Reserved";
  ticketValue: string;
  turnMinutes: number;
}

export interface TuitionWebhookEvent {
  id: string;
  channel: "AI Voice" | "Web Chat" | "SMS Form";
  pupilAction: string;
  sheetTarget: string;
  latencyMs: number;
  status: "Synced" | "Confirmed";
}

export interface ExperienceRole {
  organisation: string;
  role: string;
  sector: string;
  current?: boolean;
  summary: string;
  focus: readonly string[];
  relatedRepo?: { name: string; href: string };
}

export interface Qualification {
  title: string;
  institution: string;
  status: "Completed" | "In progress";
}
