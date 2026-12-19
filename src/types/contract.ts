export type RiskLevel = "critical" | "caution" | "fair";

export type HighlightKind = "money" | "time" | "percent" | "rule";

export interface ClauseHighlight {
  value: string;
  kind: HighlightKind;
}

export interface NegotiationEmail {
  toRole: string;
  subject: string;
  body: string;
}

export interface ClauseItem {
  id: string;
  clauseNumber: string;
  title: string;
  category: string;
  riskLevel: RiskLevel;
  originalText: string;
  plainEnglish: string;
  keyHighlights: ClauseHighlight[];
  financialExposure: string;
  whyRisky: string;
  fairCounterClause: string;
  negotiationEmail: NegotiationEmail;
  resolved: boolean;
}

export interface ContractAudit {
  documentTitle: string;
  documentType: string;
  tldr: [string, string, string];
  clauses: ClauseItem[];
  source: "gemini" | "rubric";
  notice?: string;
}

export interface SamplePreset {
  id: "student-lease" | "tech-internship";
  label: string;
  shortLabel: string;
  documentType: string;
  content: string;
  audit: ContractAudit;
}

export interface ScoreSummary {
  score: number;
  baseScore: number;
  verdict: string;
  tone: "critical" | "caution" | "fair";
  criticalCount: number;
  cautionCount: number;
  fairCount: number;
  resolvedCount: number;
  totalIssues: number;
}
