import type { ClauseItem, ScoreSummary } from "../types/contract";

const CRITICAL_PENALTY = 23;
const CAUTION_PENALTY = 12;

export function calculateScoreFromCounts(critical: number, caution: number): number {
  const raw = 100 - critical * CRITICAL_PENALTY - caution * CAUTION_PENALTY;
  return Math.round(Math.max(8, Math.min(100, raw)));
}

export function getVerdict(score: number): { verdict: string; tone: "critical" | "caution" | "fair" } {
  if (score <= 55) {
    return { verdict: "High Risk Detected", tone: "critical" };
  }
  if (score <= 79) {
    return { verdict: "Moderate Caution", tone: "caution" };
  }
  return { verdict: "Balanced & Fair", tone: "fair" };
}

export function computeScoreSummary(clauses: ClauseItem[]): ScoreSummary {
  const baseCritical = clauses.filter((c) => c.riskLevel === "critical").length;
  const baseCaution = clauses.filter((c) => c.riskLevel === "caution").length;
  const activeCritical = clauses.filter((c) => c.riskLevel === "critical" && !c.resolved).length;
  const activeCaution = clauses.filter((c) => c.riskLevel === "caution" && !c.resolved).length;
  const fairCount = clauses.filter((c) => c.riskLevel === "fair").length;
  const resolvedCount = clauses.filter((c) => c.resolved && c.riskLevel !== "fair").length;
  const totalIssues = baseCritical + baseCaution;

  const baseScore = calculateScoreFromCounts(baseCritical, baseCaution);
  const score = calculateScoreFromCounts(activeCritical, activeCaution);
  const { verdict, tone } = getVerdict(score);

  return {
    score,
    baseScore,
    verdict,
    tone,
    criticalCount: activeCritical,
    cautionCount: activeCaution,
    fairCount,
    resolvedCount,
    totalIssues,
  };
}

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}
