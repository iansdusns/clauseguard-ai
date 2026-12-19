import { useEffect, useState } from "react";
import { AlertTriangle, Check, CheckCircle2, Copy, ShieldAlert, X } from "lucide-react";
import type { ClauseItem } from "../types/contract";

interface NegotiationModalProps {
  clause: ClauseItem | null;
  onClose: () => void;
  onMarkResolved: (clauseId: string) => void;
}

export function NegotiationModal({ clause, onClose, onMarkResolved }: NegotiationModalProps) {
  const [recipientName, setRecipientName] = useState("");
  const [senderName, setSenderName] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedClause, setCopiedClause] = useState(false);

  useEffect(() => {
    setCopiedEmail(false);
    setCopiedClause(false);
  }, [clause?.id]);

  useEffect(() => {
    if (!clause) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [clause, onClose]);

  if (!clause) return null;

  const personalizedBody = clause.negotiationEmail.body
    .replace(/\[(Landlord Name|Recruiter Name|Name)\]/g, (match) => recipientName.trim() || match)
    .replace(/\[Your Name\]/g, senderName.trim() || "[Your Name]");

  const handleCopyEmail = async () => {
    const fullEmail = `Subject: ${clause.negotiationEmail.subject}\n\n${personalizedBody}`;
    try {
      await navigator.clipboard.writeText(fullEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      // Fallback copy method for restricted iframes
      const el = document.createElement("textarea");
      el.value = fullEmail;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    }
  };

  const handleCopyClause = async () => {
    try {
      await navigator.clipboard.writeText(clause.fairCounterClause);
      setCopiedClause(true);
      setTimeout(() => setCopiedClause(false), 2400);
    } catch {
      const el = document.createElement("textarea");
      el.value = clause.fairCounterClause;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopiedClause(true);
      setTimeout(() => setCopiedClause(false), 2400);
    }
  };

  const RiskIcon = clause.riskLevel === "critical" ? ShieldAlert : AlertTriangle;
  const riskColor = clause.riskLevel === "critical" ? "text-[#BE123C]" : "text-[#B45309]";

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-zinc-950/45 p-0 backdrop-blur-[2px] sm:items-center sm:p-4 animate-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="negotiation-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="editorial-scroll flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl border border-[#E6E2DC] bg-[#FAF9F6] shadow-2xl sm:rounded-xl animate-modal-panel">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-stone-200 bg-white px-5 py-4 sm:px-7 sm:py-5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-500">
              <span className={`inline-flex items-center gap-1 font-medium ${riskColor}`}>
                <RiskIcon className="h-3.5 w-3.5" aria-hidden="true" />
                {clause.riskLevel === "critical" ? "Critical Red Flag" : "Caution"}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{clause.clauseNumber}</span>
              <span aria-hidden="true">·</span>
              <span>{clause.category}</span>
            </div>
            <h2
              id="negotiation-modal-title"
              className="mt-1 font-serif text-xl font-semibold tracking-tight text-zinc-900 sm:text-2xl"
            >
              {clause.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close negotiation modal"
            className="rounded-md p-2 text-zinc-500 transition-colors hover:bg-stone-100 hover:text-zinc-900 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="editorial-scroll flex-1 space-y-6 overflow-y-auto px-5 py-6 sm:px-7">
          {/* Why It's Risky */}
          <section>
            <h3 className="text-xs font-semibold text-zinc-900">Why It’s Risky</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-700">{clause.whyRisky}</p>
          </section>

          <hr className="border-stone-200" />

          {/* Fair Replacement Clause */}
          <section>
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-xs font-semibold text-[#15803D]">
                Fair Replacement Clause
              </h3>
              <button
                type="button"
                onClick={handleCopyClause}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 text-xs font-medium text-zinc-600 hover:text-zinc-900 cursor-pointer"
              >
                {copiedClause ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
                    <span className="text-[#15803D]">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy clause
                  </>
                )}
              </button>
            </div>
            <div className="mt-2.5 rounded-lg border border-[#BBF7D0] bg-[#F0FDF4] p-4 font-serif text-[0.94rem] leading-relaxed text-zinc-800">
              {clause.fairCounterClause}
            </div>
          </section>

          <hr className="border-stone-200" />

          {/* Polite Negotiation Email Template */}
          <section>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-xs font-semibold text-zinc-900">
                Polite Negotiation Email Template
              </h3>
              <span className="text-xs text-zinc-500">
                To: {clause.negotiationEmail.toRole}
              </span>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1 block text-xs text-zinc-500">Recipient name (optional)</span>
                <input
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="e.g. Jordan"
                  className="w-full rounded-md border border-stone-200 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-xs text-zinc-500">Your name (optional)</span>
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="e.g. Maya"
                  className="w-full rounded-md border border-stone-200 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none"
                />
              </label>
            </div>

            <div className="mt-3 rounded-lg border border-[#E6E2DC] bg-white">
              <div className="border-b border-stone-100 px-4 py-2.5 text-xs text-zinc-500">
                <span className="font-medium text-zinc-700">Subject:</span>{" "}
                {clause.negotiationEmail.subject}
              </div>
              <pre className="whitespace-pre-wrap px-4 py-3.5 font-sans text-sm leading-relaxed text-zinc-800">
                {personalizedBody}
              </pre>
            </div>
          </section>
        </div>

        {/* Sticky Footer Controls */}
        <div className="flex flex-col-reverse gap-2.5 border-t border-stone-200 bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex min-h-[42px] items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-md border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-zinc-900 transition-colors hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 cursor-pointer"
          >
            {copiedEmail ? (
              <>
                <Check className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
                <span className="text-[#15803D]">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                Copy Email to Clipboard
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              onMarkResolved(clause.id);
              onClose();
            }}
            className={`inline-flex min-h-[42px] items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-md px-5 py-2 text-sm font-medium text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 cursor-pointer ${
              clause.resolved
                ? "bg-zinc-700 hover:bg-zinc-800 focus-visible:ring-zinc-700"
                : "bg-[#15803D] hover:bg-[#166534] focus-visible:ring-[#15803D]"
            }`}
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            {clause.resolved ? "Keep Marked Resolved" : "Mark Issue Resolved"}
          </button>
        </div>
      </div>
    </div>
  );
}
