import { RotateCcw, ShieldAlert, ShieldCheck, AlertTriangle } from "lucide-react";
import type { ContractAudit, ScoreSummary } from "../types/contract";

interface SafetyScoreCardProps {
  audit: ContractAudit;
  summary: ScoreSummary;
  onResetResolutions: () => void;
}

const RADIUS = 58;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function SafetyScoreCard({ audit, summary, onResetResolutions }: SafetyScoreCardProps) {
  const dashOffset = CIRCUMFERENCE * (1 - summary.score / 100);
  const scoreDelta = summary.score - summary.baseScore;

  const toneConfig = {
    critical: {
      stroke: "#BE123C",
      textClass: "text-[#BE123C]",
      barClass: "bg-[#BE123C]",
      Icon: ShieldAlert,
    },
    caution: {
      stroke: "#D97706",
      textClass: "text-[#B45309]",
      barClass: "bg-[#D97706]",
      Icon: AlertTriangle,
    },
    fair: {
      stroke: "#15803D",
      textClass: "text-[#15803D]",
      barClass: "bg-[#15803D]",
      Icon: ShieldCheck,
    },
  }[summary.tone];

  const VerdictIcon = toneConfig.Icon;

  return (
    <section
      aria-label="Contract safety summary"
      className="rounded-xl border border-[#E6E2DC] bg-white shadow-[0_1px_2px_rgba(24,24,27,0.03),0_8px_24px_-12px_rgba(24,24,27,0.06)]"
    >
      {/* Top safety score band */}
      <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-8">
          {/* Circular Gauge */}
          <div className="relative flex h-36 w-36 shrink-0 items-center justify-center">
            <svg
              viewBox="0 0 140 140"
              className="h-full w-full -rotate-90"
              role="img"
              aria-label={`Document Safety Score ${summary.score} out of 100`}
            >
              <circle
                cx="70"
                cy="70"
                r={RADIUS}
                fill="none"
                stroke="#EFECE6"
                strokeWidth="10"
              />
              <circle
                cx="70"
                cy="70"
                r={RADIUS}
                fill="none"
                stroke={toneConfig.stroke}
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={CIRCUMFERENCE}
                strokeDashoffset={dashOffset}
                className="score-arc"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-mono text-4xl font-semibold tracking-tight text-zinc-900 tabular-nums leading-none">
                {summary.score}
              </span>
              <span className="mt-1 font-mono text-xs text-zinc-500 tabular-nums">
                / 100
              </span>
            </div>
          </div>

          {/* Verdict & exact counts */}
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-zinc-500">
              <span>{audit.documentType}</span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{audit.documentTitle}</span>
              <span aria-hidden="true">·</span>
              <span>{audit.source === "gemini" ? "AI Audit" : "Rubric Audit"}</span>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-2.5">
              <VerdictIcon className={`h-5 w-5 shrink-0 ${toneConfig.textClass}`} aria-hidden="true" />
              <h2 className="font-serif text-2xl font-semibold tracking-tight text-zinc-900 sm:text-[1.75rem]">
                <span className="font-mono text-[1.5rem] tabular-nums">{summary.score} / 100</span>
                <span className="mx-2 text-stone-300 font-light" aria-hidden="true">—</span>
                <span className={toneConfig.textClass}>{summary.verdict}</span>
              </h2>
            </div>

            <p className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-zinc-600 tabular-nums">
              <span className={summary.criticalCount > 0 ? "font-medium text-[#BE123C]" : "text-zinc-500"}>
                {summary.criticalCount} Critical Red Flag{summary.criticalCount === 1 ? "" : "s"}
              </span>
              <span aria-hidden="true" className="text-stone-300">•</span>
              <span className={summary.cautionCount > 0 ? "font-medium text-[#B45309]" : "text-zinc-500"}>
                {summary.cautionCount} Caution
              </span>
              <span aria-hidden="true" className="text-stone-300">•</span>
              <span className="font-medium text-[#15803D]">
                {summary.fairCount} Fair Clause{summary.fairCount === 1 ? "" : "s"}
              </span>
              {summary.resolvedCount > 0 && (
                <>
                  <span aria-hidden="true" className="text-stone-300">•</span>
                  <span className="font-medium text-[#15803D]">
                    {summary.resolvedCount} Resolved (+{scoreDelta} pts)
                  </span>
                </>
              )}
            </p>

            {/* Horizontal hairline risk progress bar */}
            <div className="mt-4 h-1.5 w-full max-w-md overflow-hidden rounded-full bg-[#EFECE6]">
              <div
                className={`h-full rounded-full transition-all duration-500 ease-out ${toneConfig.barClass}`}
                style={{ width: `${summary.score}%` }}
              />
            </div>
          </div>
        </div>

        {summary.resolvedCount > 0 && (
          <button
            type="button"
            onClick={onResetResolutions}
            className="inline-flex items-center gap-1.5 self-start whitespace-nowrap shrink-0 rounded-md border border-stone-200 bg-[#FAF9F6] px-3.5 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-stone-300 hover:bg-stone-100 sm:self-center cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset resolutions
          </button>
        )}
      </div>

      {audit.notice && (
        <div className="border-t border-stone-200/80 bg-[#FAF9F6] px-6 py-2.5 text-xs text-zinc-600 sm:px-8">
          {audit.notice}
        </div>
      )}

      {/* 3-Bullet Plain-English TL;DR Banner */}
      <div className="border-t border-stone-200 bg-[#F7F5F0] px-6 py-6 sm:px-8">
        <div className="mb-3 flex items-baseline justify-between gap-4">
          <h3 className="font-serif text-lg font-medium text-zinc-900">
            Plain-English TL;DR
          </h3>
          <span className="text-xs text-zinc-500 whitespace-nowrap shrink-0">
            10-second brief
          </span>
        </div>
        <ol className="grid gap-4 md:grid-cols-3 md:gap-6">
          {audit.tldr.slice(0, 3).map((point, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="mt-0.5 font-mono text-xs font-semibold text-zinc-500 tabular-nums shrink-0">
                0{index + 1}.
              </span>
              <p className="text-sm leading-relaxed text-zinc-800">{point}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
