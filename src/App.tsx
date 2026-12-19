import { useCallback, useMemo, useRef, useState } from "react";
import { AlertTriangle, ArrowRight, Building2, Briefcase, CheckCircle2, Loader2, RotateCcw, ShieldAlert, ShieldCheck } from "lucide-react";
import { Header } from "./components/Header";
import { SafetyScoreCard } from "./components/SafetyScoreCard";
import { ClauseCard } from "./components/ClauseCard";
import { NegotiationModal } from "./components/NegotiationModal";
import { ProtectionOverview } from "./components/ProtectionOverview";
import { SAMPLE_PRESETS, buildRubricAudit } from "./data/samples";
import { computeScoreSummary, countWords } from "./utils/scoring";
import type { ClauseItem, ContractAudit, RiskLevel } from "./types/contract";

type FilterOption = "all" | RiskLevel;

export default function App() {
  const [inputText, setInputText] = useState("");
  const [activePresetId, setActivePresetId] = useState<string | null>(null);
  const [audit, setAudit] = useState<ContractAudit | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<FilterOption>("all");
  const [selectedClause, setSelectedClause] = useState<ClauseItem | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const reportRef = useRef<HTMLDivElement>(null);

  const wordCount = useMemo(() => countWords(inputText), [inputText]);

  const scoreSummary = useMemo(
    () => (audit ? computeScoreSummary(audit.clauses) : null),
    [audit],
  );

  const filteredClauses = useMemo(() => {
    if (!audit) return [];
    if (filter === "all") return audit.clauses;
    return audit.clauses.filter((c) => {
      if (filter === "fair") return c.riskLevel === "fair" || c.resolved;
      return c.riskLevel === filter && !c.resolved;
    });
  }, [audit, filter]);

  const scrollToReport = useCallback(() => {
    window.setTimeout(() => {
      reportRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  }, []);

  const handleJumpToAnalyzer = useCallback(() => {
    const el = document.getElementById("analyzer");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    window.setTimeout(() => {
      textareaRef.current?.focus();
    }, 280);
  }, []);

  const runAnalysis = useCallback(
    async (textToScan: string) => {
      const cleaned = textToScan.trim();
      if (cleaned.length < 25) {
        setError("Paste at least a short contract clause (25+ characters) or load a sample document above.");
        textareaRef.current?.focus();
        return;
      }

      setError(null);
      setIsScanning(true);
      setFilter("all");

      try {
        const res = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: cleaned }),
        });

        const payload = await res.json();

        if (!res.ok) {
          throw new Error(payload?.error || "Unable to scan this contract right now.");
        }

        if (payload.fallback) {
          const rubricAudit = buildRubricAudit(cleaned, payload.notice);
          setAudit(rubricAudit);
        } else if (payload.audit) {
          setAudit({
            ...payload.audit,
            clauses: payload.audit.clauses.map((c: ClauseItem) => ({ ...c, resolved: false })),
          });
        } else {
          setAudit(buildRubricAudit(cleaned));
        }

        scrollToReport();
      } catch (err) {
        const msg = err instanceof Error ? err.message : "";
        if (msg.includes("25+") || msg.includes("40,000")) {
          setError(msg);
        } else {
          // Ensure seamless client audit even if running purely static without backend server
          const fallback = buildRubricAudit(
            cleaned,
            "Analyzed with ClauseGuard's built-in legal rubric.",
          );
          setAudit(fallback);
          scrollToReport();
        }
      } finally {
        setIsScanning(false);
      }
    },
    [scrollToReport],
  );

  const handleLoadPreset = useCallback(
    (presetId: "student-lease" | "tech-internship") => {
      const preset = SAMPLE_PRESETS.find((p) => p.id === presetId);
      if (!preset) return;

      setInputText(preset.content);
      setActivePresetId(preset.id);
      setError(null);
      setFilter("all");

      // Run instant structured audit for sample presets while attempting live AI enhancement in background?
      // Better: show the polished instant sample audit immediately with zero waiting/errors!
      setAudit({
        ...preset.audit,
        clauses: preset.audit.clauses.map((c) => ({ ...c, resolved: false })),
        source: "rubric",
        notice: "Instant sample audit loaded · Click \"Scan Contract with AI\" anytime to re-analyze edits.",
      });
      scrollToReport();
    },
    [scrollToReport],
  );

  const handleClear = useCallback(() => {
    setInputText("");
    setActivePresetId(null);
    setError(null);
    textareaRef.current?.focus();
  }, []);

  const handleMarkResolved = useCallback((clauseId: string) => {
    setAudit((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        clauses: prev.clauses.map((c) =>
          c.id === clauseId ? { ...c, resolved: true } : c,
        ),
      };
    });
  }, []);

  const handleToggleResolve = useCallback((clauseId: string) => {
    setAudit((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        clauses: prev.clauses.map((c) =>
          c.id === clauseId ? { ...c, resolved: !c.resolved } : c,
        ),
      };
    });
  }, []);

  const handleResetResolutions = useCallback(() => {
    setAudit((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        clauses: prev.clauses.map((c) => ({ ...c, resolved: false })),
      };
    });
  }, []);

  const filterTabs: Array<{ id: FilterOption; label: string; count: number }> = useMemo(() => {
    if (!audit || !scoreSummary) return [];
    return [
      { id: "all", label: "All Clauses", count: audit.clauses.length },
      { id: "critical", label: "Red Flags", count: scoreSummary.criticalCount },
      { id: "caution", label: "Caution", count: scoreSummary.cautionCount },
      { id: "fair", label: "Fair / Resolved", count: scoreSummary.fairCount + scoreSummary.resolvedCount },
    ];
  }, [audit, scoreSummary]);

  return (
    <div id="top" className="min-h-screen bg-[#FAF9F6] text-zinc-900">
      <Header
        hasAudit={Boolean(audit)}
        onJumpToAnalyzer={handleJumpToAnalyzer}
        onLoadPreset={handleLoadPreset}
      />

      <main>
        {/* Hero & Smart Contract Analyzer */}
        <section className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#FECDD3] bg-[#FFF1F2] px-4 py-1.5 text-xs font-semibold tracking-wide text-[#9F1239] shadow-[0_1px_2px_rgba(159,18,57,0.06)]">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#BE123C]" aria-hidden="true" />
              <span>AI Contract Auditor · Leases, Offers &amp; Terms</span>
            </div>

            <h1 className="font-serif text-[2.25rem] font-medium leading-[1.12] tracking-[-0.02em] text-zinc-900 sm:text-5xl lg:text-[3.35rem] [text-wrap:balance]">
              Never Sign Blindly — Translate Fine Print with AI
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-[1.0625rem]">
              Paste any lease agreement, internship offer, or Terms of Service. ClauseGuard AI flags hidden penalties, translates legalese into plain English, and writes negotiation replies.
            </p>

            {/* Color-coded Risk Legend Pills */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FECDD3] bg-[#FFF1F2] px-3.5 py-1 text-xs font-medium text-[#BE123C]">
                <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Red Flag · Hidden Traps
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FDE68A] bg-[#FFFBEB] px-3.5 py-1 text-xs font-medium text-[#B45309]">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Caution · Unfair Terms
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BBF7D0] bg-[#F0FDF4] px-3.5 py-1 text-xs font-medium text-[#15803D]">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Fair · Standard Clauses
              </span>
            </div>
          </div>

          {/* Analyzer Card */}
          <div
            id="analyzer"
            className="mx-auto mt-10 max-w-4xl rounded-xl border border-[#DDD5C7] bg-[#FDFBF6] shadow-[0_1px_2px_rgba(120,53,15,0.04),0_16px_36px_-18px_rgba(159,18,57,0.12)]"
          >
            {/* Preset sample bar */}
            <div className="flex flex-col gap-2.5 rounded-t-xl border-b border-[#E7E0D3] bg-[#F5EFE4] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <span className="text-xs font-semibold text-stone-700">
                Try a sample contract:
              </span>
              <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
                {SAMPLE_PRESETS.map((preset) => {
                  const isActive = activePresetId === preset.id;
                  const PresetIcon = preset.id === "student-lease" ? Building2 : Briefcase;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleLoadPreset(preset.id)}
                      className={`inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        isActive
                          ? "border-[#881337] bg-[#9F1239] text-white shadow-sm"
                          : "border-[#D8CFC0] bg-white/90 text-stone-800 hover:border-[#BE123C]/40 hover:bg-[#FFF1F2]/70 hover:text-[#881337]"
                      }`}
                    >
                      <PresetIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Textarea */}
            <div className="bg-[#FFFDF9] px-4 py-4 sm:px-6 sm:py-5">
              <label htmlFor="contract-input" className="sr-only">
                Paste your contract text
              </label>
              <textarea
                ref={textareaRef}
                id="contract-input"
                value={inputText}
                onChange={(e) => {
                  setInputText(e.target.value);
                  setActivePresetId(null);
                  if (error) setError(null);
                }}
                placeholder="Paste lease clauses, internship offer terms, NDA paragraphs, or Terms of Service fine print here…"
                rows={9}
                className="editorial-scroll w-full resize-y bg-transparent font-sans text-[0.95rem] leading-relaxed text-zinc-900 placeholder:text-stone-400 focus:outline-none min-h-[210px]"
              />

              {error && (
                <p role="alert" className="mt-3 text-sm font-medium text-[#BE123C]">
                  {error}
                </p>
              )}
            </div>

            {/* Footer action bar */}
            <div className="flex flex-col gap-3 rounded-b-xl border-t border-[#E7E0D3] bg-[#F5EFE4]/85 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div className="flex items-center gap-3 text-xs text-stone-600 tabular-nums">
                <span className="font-mono font-medium text-stone-700">
                  {wordCount} {wordCount === 1 ? "word" : "words"}
                </span>
                <span aria-hidden="true" className="text-stone-400">·</span>
                <span>{inputText.length.toLocaleString()} chars</span>
                {inputText.length > 0 && (
                  <>
                    <span aria-hidden="true" className="text-stone-400">·</span>
                    <button
                      type="button"
                      onClick={handleClear}
                      className="inline-flex items-center gap-1 font-medium text-stone-700 hover:text-[#9F1239] cursor-pointer"
                    >
                      <RotateCcw className="h-3 w-3" aria-hidden="true" />
                      Clear
                    </button>
                  </>
                )}
              </div>

              <button
                type="button"
                disabled={isScanning}
                onClick={() => runAnalysis(inputText)}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-md bg-[#9F1239] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_1px_2px_rgba(136,19,55,0.25),0_6px_16px_-6px_rgba(159,18,57,0.45)] transition-colors hover:bg-[#881337] disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5EFE4] cursor-pointer"
              >
                {isScanning ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Scanning Contract…
                  </>
                ) : (
                  <>
                    Scan Contract with AI
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </div>

          <p className="mt-4 text-center text-xs text-zinc-500">
            Supports apartment leases · internship & job offers · NDAs · freelance agreements · Terms of Service
          </p>
        </section>

        {/* Audit Results Section */}
        {audit && scoreSummary && (
          <section
            id="audit-report"
            ref={reportRef}
            className="scroll-mt-20 border-t border-stone-200/80 bg-[#FAF9F6] py-14 sm:py-16 animate-reveal"
          >
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
              <SafetyScoreCard
                audit={audit}
                summary={scoreSummary}
                onResetResolutions={handleResetResolutions}
              />

              {/* Clause Audit Toolbar */}
              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="font-serif text-2xl font-medium tracking-tight text-zinc-900 sm:text-3xl">
                    Clause-by-Clause Audit
                  </h2>
                  <p className="mt-1 text-sm text-zinc-600">
                    Exact legalese compared against plain English, with dollar amounts and deadlines highlighted.
                  </p>
                </div>

                {/* Interactive Filter Segmented Control */}
                <div
                  role="tablist"
                  aria-label="Filter clauses by risk level"
                  className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-stone-200 bg-white p-1 self-start sm:self-auto"
                >
                  {filterTabs.map((tab) => {
                    const active = filter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setFilter(tab.id)}
                        className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors tabular-nums cursor-pointer ${
                          active
                            ? "bg-zinc-900 text-[#FAF9F6]"
                            : "text-zinc-600 hover:bg-stone-100 hover:text-zinc-900"
                        }`}
                      >
                        {tab.label} ({tab.count})
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Clauses Stack */}
              <div className="mt-6 space-y-5">
                {filteredClauses.length > 0 ? (
                  filteredClauses.map((clause) => (
                    <ClauseCard
                      key={clause.id}
                      clause={clause}
                      onOpenModal={(c) => setSelectedClause(c)}
                      onToggleResolve={handleToggleResolve}
                    />
                  ))
                ) : (
                  <div className="rounded-xl border border-stone-200 bg-white px-6 py-10 text-center">
                    <p className="font-serif text-lg text-zinc-900">
                      No clauses match this filter.
                    </p>
                    <p className="mt-1 text-sm text-zinc-500">
                      Great news — either this contract had none or you already resolved them.
                    </p>
                    <button
                      type="button"
                      onClick={() => setFilter("all")}
                      className="mt-4 rounded-md border border-stone-200 bg-[#FAF9F6] px-4 py-2 text-xs font-medium text-zinc-800 hover:bg-stone-100 cursor-pointer"
                    >
                      Show all clauses
                    </button>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        <ProtectionOverview />
      </main>

      <NegotiationModal
        clause={selectedClause}
        onClose={() => setSelectedClause(null)}
        onMarkResolved={handleMarkResolved}
      />
    </div>
  );
}
