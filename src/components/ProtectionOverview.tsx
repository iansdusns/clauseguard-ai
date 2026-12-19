import { FileSearch, Languages, Scale } from "lucide-react";

const PILLARS = [
  {
    index: "01.",
    title: "Jargon-to-Plain-English Translation",
    description:
      "Dense legalese—indemnification, liquidated damages, evergreen renewals—is converted into everyday language with exact dollar figures, percentages, and deadlines clearly marked.",
    Icon: Languages,
    cardBorder: "border-[#F3D8DF] border-t-2 border-t-[#BE123C]",
    iconBox: "bg-[#FFF1F2] text-[#BE123C] border border-[#FECDD3]",
    indexColor: "text-[#9F1239]",
  },
  {
    index: "02.",
    title: "Hidden Trap & Penalty Detection",
    description:
      "Automatically surfaces asymmetric exit fees, 90-day certified-mail lock-ins, blanket IP claims on personal weekend projects, and continent-wide non-competes before you sign.",
    Icon: FileSearch,
    cardBorder: "border-[#F5E1B8] border-t-2 border-t-[#D97706]",
    iconBox: "bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A]",
    indexColor: "text-[#B45309]",
  },
  {
    index: "03.",
    title: "Fair Counter-Clause Generator",
    description:
      "Every flagged clause ships with balanced replacement wording and a polite, ready-to-send email draft tailored for landlords, recruiters, or contract managers.",
    Icon: Scale,
    cardBorder: "border-[#CBEAD5] border-t-2 border-t-[#15803D]",
    iconBox: "bg-[#F0FDF4] text-[#15803D] border border-[#BBF7D0]",
    indexColor: "text-[#15803D]",
  },
];

export function ProtectionOverview() {
  return (
    <section
      id="how-it-works"
      className="border-t border-[#E6DFD3] bg-[#F5F1E9]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl font-medium tracking-tight text-zinc-900 sm:text-4xl [text-wrap:balance]">
            How ClauseGuard AI Protects You
          </h2>
          <p className="mt-3 text-base leading-relaxed text-zinc-600">
            Built for students, first-time renters, and young professionals reviewing agreements without a lawyer on retainer.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3 md:gap-7">
          {PILLARS.map(({ index, title, description, Icon, cardBorder, iconBox, indexColor }) => (
            <article
              key={index}
              className={`flex flex-col rounded-xl border bg-white p-6 shadow-[0_1px_2px_rgba(24,24,27,0.03),0_10px_24px_-16px_rgba(24,24,27,0.09)] transition-transform duration-200 hover:-translate-y-0.5 ${cardBorder}`}
            >
              <div className="flex items-center justify-between">
                <span className={`font-mono text-xs font-semibold tabular-nums ${indexColor}`}>
                  {index}
                </span>
                <span className={`inline-flex h-9 w-9 items-center justify-center rounded-lg ${iconBox}`}>
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <h3 className="mt-5 font-serif text-xl font-medium tracking-tight text-zinc-900">
                {title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>

      <footer className="border-t border-[#E6DFD3] bg-[#FAF9F6]">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p className="font-serif text-sm font-medium text-[#881337]">
            ClauseGuard AI
          </p>
          <p>
            Educational AI tool — not formal legal advice. Consult a licensed attorney or campus legal aid for binding decisions.
          </p>
        </div>
      </footer>
    </section>
  );
}
