interface HeaderProps {
  hasAudit: boolean;
  onJumpToAnalyzer: () => void;
  onLoadPreset: (id: "student-lease" | "tech-internship") => void;
}

export function Header({ hasAudit, onJumpToAnalyzer, onLoadPreset }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-[#FAF9F6]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="font-serif text-xl font-semibold tracking-tight text-zinc-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6] rounded"
        >
          ClauseGuard AI
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
        >
          <a
            href="#analyzer"
            className="whitespace-nowrap shrink-0 hover:text-zinc-900 hover:underline underline-offset-4 decoration-stone-400 transition-colors"
          >
            Analyzer
          </a>
          {hasAudit ? (
            <a
              href="#audit-report"
              className="whitespace-nowrap shrink-0 hover:text-zinc-900 hover:underline underline-offset-4 decoration-stone-400 transition-colors"
            >
              Audit Report
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onLoadPreset("student-lease")}
              className="whitespace-nowrap shrink-0 hover:text-zinc-900 hover:underline underline-offset-4 decoration-stone-400 transition-colors cursor-pointer"
            >
              Sample Lease
            </button>
          )}
          <button
            type="button"
            onClick={() => onLoadPreset("tech-internship")}
            className="whitespace-nowrap shrink-0 hover:text-zinc-900 hover:underline underline-offset-4 decoration-stone-400 transition-colors cursor-pointer"
          >
            Sample Offer
          </button>
          <a
            href="#how-it-works"
            className="whitespace-nowrap shrink-0 hover:text-zinc-900 hover:underline underline-offset-4 decoration-stone-400 transition-colors"
          >
            How It Works
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onJumpToAnalyzer}
            className="whitespace-nowrap shrink-0 rounded-md bg-[#9F1239] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#881337] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6] cursor-pointer"
          >
            Scan Contract
          </button>
        </div>
      </div>
    </header>
  );
}
