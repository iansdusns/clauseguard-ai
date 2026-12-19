import type { ReactNode } from "react";
import { AlertTriangle, ArrowUpRight, CheckCircle2, ShieldAlert, Undo2 } from "lucide-react";
import type { ClauseHighlight, ClauseItem } from "../types/contract";

interface ClauseCardProps {
  clause: ClauseItem;
  onOpenModal: (clause: ClauseItem) => void;
  onToggleResolve: (clauseId: string) => void;
}

function renderHighlightedText(text: string, highlights: ClauseHighlight[]): ReactNode {
  const values = highlights
    .map((h) => h.value.trim())
    .filter((v) => v.length >= 2)
    // Also detect any inline dollar amounts, percentages, or day/month timeframes automatically
    .sort((a, b) => b.length - a.length);

  const escaped = values.map((v) => v.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const autoPatterns = [
    "\\$[0-9,]+(?:\\.[0-9]{2})?(?:/mo)?",
    "\\b\\d{1,3}(?:\\.\\d+)?%",
    "\\b\\d{1,3}[-\\s]+(?:calendar\\s+|business\\s+)?(?:days?|weeks?|months?|years?)\\b",
  ];
  const combinedSource = [...escaped, ...autoPatterns].join("|");

  if (!combinedSource) return text;

  const regex = new RegExp(`(${combinedSource})`, "gi");
  const parts = text.split(regex);

  return parts.map((part, idx) => {
    const isMatch = idx % 2 === 1;
    if (!isMatch) return part;

    const kind =
      highlights.find((h) => h.value.toLowerCase() === part.toLowerCase())?.kind ??
      (/^\$/.test(part) ? "money" : /%$/.test(part) ? "percent" : "time");

    const colorClass =
      kind === "money"
        ? "bg-[#FFF1F2] text-[#9F1239] border-b border-[#FDA4AF]"
        : kind === "percent"
          ? "bg-[#FFFBEB] text-[#92400E] border-b border-[#FCD34D]"
          : kind === "time"
            ? "bg-stone-100 text-zinc-900 border-b border-stone-300"
            : "bg-stone-100 text-zinc-900 border-b border-stone-300";

    return (
      <mark
        key={`${part}-${idx}`}
        className={`rounded-[2px] px-1 py-0.5 font-mono text-[0.9em] font-medium ${colorClass}`}
      >
        {part}
      </mark>
    );
  });
}

export function ClauseCard({ clause, onOpenModal, onToggleResolve }: ClauseCardProps) {
  const isResolved = clause.resolved && clause.riskLevel !== "fair";
  const effectiveLevel = isResolved ? "fair" : clause.riskLevel;

  const badgeMeta = {
    critical: {
      label: "Critical Red Flag",
      className: "text-[#BE123C] bg-[#FFF1F2] border-[#FECDD3]",
      Icon: ShieldAlert,
    },
    caution: {
      label: "Caution",
      className: "text-[#B45309] bg-[#FFFBEB] border-[#FDE68A]",
      Icon: AlertTriangle,
    },
    fair: {
      label: isResolved ? "Resolved with Counter-Clause" : "Fair & Standard",
      className: "text-[#15803D] bg-[#F0FDF4] border-[#BBF7D0]",
      Icon: CheckCircle2,
    },
  }[effectiveLevel];

  const BadgeIcon = badgeMeta.Icon;
  const canNegotiate = clause.riskLevel !== "fair";

  return (
    <article
      className={`overflow-hidden rounded-xl border bg-white transition-colors ${
        effectiveLevel === "critical"
          ? "border-[#FECDD3] border-t-2 border-t-[#BE123C]"
          : effectiveLevel === "caution"
            ? "border-[#FDE68A] border-t-2 border-t-[#D97706]"
            : "border-[#BBF7D0] border-t-2 border-t-[#15803D]"
      } shadow-[0_1px_2px_rgba(24,24,27,0.03),0_8px_20px_-16px_rgba(24,24,27,0.1)]`}
    >
      {/* Header row */}
      <div
        className={`flex flex-col gap-3 border-b px-5 py-4 sm:flex-row sm:items-start sm:justify-between sm:px-7 sm:py-5 ${
          effectiveLevel === "critical"
            ? "border-[#FECDD3]/60 bg-[#FFF1F2]/45"
            : effectiveLevel === "caution"
              ? "border-[#FDE68A]/70 bg-[#FFFBEB]/55"
              : "border-[#BBF7D0]/60 bg-[#F0FDF4]/50"
        }`}
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-zinc-500">
            <span className="font-mono font-medium text-zinc-600 tabular-nums">
              {clause.clauseNumber}
            </span>
            <span aria-hidden="true">·</span>
            <span>{clause.category}</span>
            {clause.financialExposure && (
              <>
                <span aria-hidden="true">·</span>
                <span
                  className={
                    effectiveLevel === "critical"
                      ? "font-medium text-[#BE123C]"
                      : effectiveLevel === "caution"
                        ? "font-medium text-[#B45309]"
                        : "text-zinc-600"
                  }
                >
                  {clause.financialExposure}
                </span>
              </>
            )}
          </div>
          <h3 className="mt-1.5 font-serif text-xl font-medium tracking-tight text-zinc-900">
            {clause.title}
          </h3>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 self-start whitespace-nowrap shrink-0 rounded border px-2.5 py-1 text-xs font-medium ${badgeMeta.className}`}
        >
          <BadgeIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {badgeMeta.label}
        </span>
      </div>

      {/* Comparison grid: Original Legal Text vs Plain-English Translation */}
      <div className="grid divide-y divide-stone-200/80 md:grid-cols-2 md:divide-x md:divide-y-0">
        <div className="bg-[#FAF9F6]/70 px-5 py-5 sm:px-7">
          <div className="mb-2 text-xs font-medium text-zinc-500">
            Original Legal Text
          </div>
          <blockquote className="font-serif text-[0.94rem] leading-relaxed text-zinc-700 italic">
            “{clause.originalText}”
          </blockquote>
        </div>

        <div className="px-5 py-5 sm:px-7">
          <div className="mb-2 text-xs font-medium text-zinc-500">
            Plain-English Translation
          </div>
          <p className="text-[0.95rem] leading-relaxed text-zinc-900">
            {renderHighlightedText(clause.plainEnglish, clause.keyHighlights)}
          </p>
        </div>
      </div>

      {/* Footer action row */}
      <div className="flex flex-col gap-3 border-t border-stone-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <p className="text-xs leading-relaxed text-zinc-500 max-w-xl">
          {clause.whyRisky}
        </p>

        {canNegotiate ? (
          <div className="flex items-center gap-2.5 shrink-0">
            {isResolved && (
              <button
                type="button"
                onClick={() => onToggleResolve(clause.id)}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md border border-stone-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-stone-50 cursor-pointer"
              >
                <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
                Undo
              </button>
            )}
            <button
              type="button"
              onClick={() => onOpenModal(clause)}
              className={`inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 rounded-md px-4 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 cursor-pointer ${
                isResolved
                  ? "border border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D] hover:bg-[#DCFCE7] focus-visible:ring-[#15803D]"
                  : clause.riskLevel === "critical"
                    ? "bg-[#BE123C] text-white hover:bg-[#9F1239] focus-visible:ring-[#BE123C]"
                    : "bg-zinc-900 text-[#FAF9F6] hover:bg-zinc-800 focus-visible:ring-zinc-900"
              }`}
            >
              {isResolved ? "Review Counter-Clause" : "Generate Safer Counter-Clause"}
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#15803D] whitespace-nowrap shrink-0">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            No changes needed
          </span>
        )}
      </div>
    </article>
  );
}
