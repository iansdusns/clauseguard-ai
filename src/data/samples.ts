import type { ClauseItem, ContractAudit, SamplePreset } from "../types/contract";

export const SAMPLE_LEASE_TEXT = `RESIDENTIAL STUDENT LEASE AGREEMENT — EXCERPT
Property: 412 Elmwood Commons, Apt. 3B · Monthly Rent: $1,800.00 · Term: 12 Months

Section 4.1 — Security Deposit & Non-Refundable Turnover Fee
Upon execution of this Lease, Tenant shall tender a security deposit equal to $1,800.00. Separate from and in addition to the refundable security deposit, Tenant agrees to pay a mandatory, non-refundable turnover and deep-cleaning administrative fee of $450.00, which shall be deducted prior to move-out regardless of the actual cleanliness or condition of the Premises upon surrender.

Section 7.2 — Early Lease Termination & Liquidated Damages
In the event Tenant elects to vacate or terminate this Agreement prior to the expiration of the twelve (12) month Lease Term for any reason—including academic withdrawal, internship relocation, or graduation—Tenant shall remain liable for an early termination liquidated damages fee equal to three (3) full months of base rent ($5,400.00), due immediately within ten (10) days of written notice, with no obligation by Landlord to re-let the Premises or offset damages.

Section 9.4 — Automatic Renewal & Notice Window
This Agreement shall automatically renew for an additional successive twelve (12) month fixed term at Landlord's prevailing renewal rate unless Tenant delivers written notice of non-renewal via certified mail no fewer than ninety (90) days prior to the scheduled expiration date. Verbal notices, emails, or text messages shall be deemed legally ineffective.

Section 12.1 — Utilities & Municipal Services
Landlord shall furnish and bear the cost of cold water, sewer service, and standard municipal refuse collection throughout the Lease Term. Tenant shall establish and maintain direct accounts for electricity, natural gas, and high-speed internet service serving the Premises. Interruptions caused by municipal utility providers outside Landlord's control shall not constitute a breach of this Agreement.`;

export const SAMPLE_INTERNSHIP_TEXT = `SUMMER SOFTWARE ENGINEERING INTERNSHIP OFFER & AGREEMENT — EXCERPT
Company: Northstar Cloud Systems, Inc. · Duration: 12 Weeks · Status: Paid Full-Time Intern

Section 3.3 — Assignment of Inventions & Side Projects
Intern hereby irrevocably assigns to Company all right, title, and interest in and to any software, algorithms, documentation, designs, prototypes, or inventions conceived, developed, or reduced to practice by Intern during the Internship Term—whether created during working hours, evenings, or weekends, and whether using Company equipment or Intern's personal laptop—including independent university coursework, hackathon entries, and open-source repositories.

Section 5.1 — Post-Internship Non-Competition Covenant
For a period of twelve (12) months immediately following the expiration or termination of the Internship Term, Intern shall not directly or indirectly accept employment, internship placement, or consulting engagements with any business entity operating within North America that designs, sells, or supports cloud software, developer tooling, or data analytics platforms.

Section 6.4 — Resignation & At-Will Termination
Company may terminate this Internship Agreement at any time, with or without cause, effective immediately upon written notice and without severance obligation. Intern may resign prior to the scheduled end date only upon providing at least thirty (30) calendar days' advance written notice to Human Resources; failure to satisfy this notice period shall result in forfeiture of any unpaid bonus or return-offer eligibility.

Section 8.2 — Remote Work & Home-Office Stipend
To support hybrid and remote engineering work, Company will provide a one-time, non-repayable home-office equipment stipend of $750.00 during the first pay cycle, plus a monthly internet reimbursement of up to $75.00 upon submission of a standard monthly billing receipt. Equipment purchased under this stipend remains the personal property of the Intern.`;

const LEASE_AUDIT: ContractAudit = {
  documentTitle: "412 Elmwood Commons — Student Lease",
  documentType: "Residential Lease",
  tldr: [
    "Leaving early for a summer internship or graduation triggers a $5,400 penalty (3 months' rent) with zero obligation for the landlord to re-rent the unit.",
    "You are automatically locked into a second 12-month lease unless you mail a certified letter at least 90 days before move-out — emails do not count.",
    "A mandatory $450 turnover fee is non-refundable even if you leave the apartment spotless, though basic water and trash coverage is fair and standard.",
  ],
  source: "rubric",
  clauses: [
    {
      id: "lease-7-2",
      clauseNumber: "Section 7.2",
      title: "3-Month Early Termination Penalty",
      category: "Early Exit",
      riskLevel: "critical",
      originalText:
        "Tenant shall remain liable for an early termination liquidated damages fee equal to three (3) full months of base rent ($5,400.00), due immediately within ten (10) days of written notice, with no obligation by Landlord to re-let the Premises or offset damages.",
      plainEnglish:
        "If you need to move out early—even for a semester abroad, transfer, or new job—you owe $5,400 (3 months of rent) within 10 days. The landlord can re-rent your apartment the very next week and still keep every dollar of your fee.",
      keyHighlights: [
        { value: "$5,400", kind: "money" },
        { value: "3 months", kind: "time" },
        { value: "10 days", kind: "time" },
      ],
      financialExposure: "Up to $5,400 lump-sum fee",
      whyRisky:
        "A 3-month non-offsetting buyout fee plus waiving the landlord's 'duty to mitigate' is far harsher than typical student housing standards (usually 1–2 months' rent or covering rent only until a replacement tenant moves in). Many states also require landlords to try to re-rent the unit rather than double-collecting rent.",
      fairCounterClause:
        "Section 7.2 (Revised) — Early Lease Termination: Tenant may terminate this Agreement prior to the end of the Lease Term by providing at least thirty (30) days' written notice and either (a) paying a one-time early termination fee equal to one (1) month of base rent ($1,800.00), or (b) identifying a qualified replacement tenant reasonably approved by Landlord. Landlord shall make commercially reasonable efforts to re-let the Premises and shall credit any replacement rent received against Tenant's remaining obligation.",
      negotiationEmail: {
        toRole: "Property Manager / Landlord",
        subject: "Question on Section 7.2 (Early Termination) — 412 Elmwood Commons, Apt. 3B",
        body: `Hi [Landlord Name],

Thank you for sending over the lease for 412 Elmwood Commons, Apt. 3B. I am really excited about the apartment and ready to move forward once we clarify one item.

In Section 7.2, the early termination fee is currently three months' rent ($5,400) due within 10 days with no credit if a new tenant moves in. As a student, that creates significant unexpected exposure if an academic or internship requirement changes my schedule.

Would you be open to updating Section 7.2 to a standard 30-day notice with either a one-month buyout fee ($1,800) or the option to transfer the lease to a qualified replacement tenant you approve?

I would really appreciate your flexibility and can sign right away once we align on this wording.

Best regards,
[Your Name]`,
      },
      resolved: false,
    },
    {
      id: "lease-9-4",
      clauseNumber: "Section 9.4",
      title: "Automatic 12-Month Renewal Lock-In",
      category: "Auto-Renewal",
      riskLevel: "critical",
      originalText:
        "This Agreement shall automatically renew for an additional successive twelve (12) month fixed term at Landlord's prevailing renewal rate unless Tenant delivers written notice of non-renewal via certified mail no fewer than ninety (90) days prior to the scheduled expiration date. Verbal notices, emails, or text messages shall be deemed legally ineffective.",
      plainEnglish:
        "Unless you send a physical certified letter 90 days before your lease ends (a full 3 months early), your lease silently resets for another 12 months—at whatever new rent price the landlord chooses. An email won't save you.",
      keyHighlights: [
        { value: "90 days", kind: "time" },
        { value: "12 months", kind: "time" },
        { value: "certified mail", kind: "rule" },
      ],
      financialExposure: "12-month renewal (~$21,600+)",
      whyRisky:
        "A 90-day certified-mail deadline traps busy students who miss an early calendar reminder, locking them into an entire second year of rent without even knowing the new renewal price in advance.",
      fairCounterClause:
        "Section 9.4 (Revised) — Renewal Notice: At least sixty (60) days prior to expiration, Landlord shall notify Tenant in writing of the proposed renewal rate. Absent mutual written agreement to renew for a fixed term, this Lease shall convert to a month-to-month tenancy terminable by either party upon thirty (30) days' written notice delivered via email or landlord portal.",
      negotiationEmail: {
        toRole: "Property Manager / Landlord",
        subject: "Request to adjust Section 9.4 (Auto-Renewal & Notice) — Apt. 3B",
        body: `Hi [Landlord Name],

While reviewing the lease draft for Apt. 3B, I noticed Section 9.4 automatically renews the lease for another full 12 months at a prevailing rate unless certified mail is sent 90 days before move-out.

Could we revise this so that the lease converts to month-to-month (or requires affirmative mutual consent) unless both sides confirm a new 12-month term after the renewal rate is shared? Also, allowing written notice via email or the tenant portal makes communication much easier for both of us.

Thanks very much for considering this adjustment!

Warm regards,
[Your Name]`,
      },
      resolved: false,
    },
    {
      id: "lease-4-1",
      clauseNumber: "Section 4.1",
      title: "Non-Refundable $450 Turnover & Cleaning Fee",
      category: "Security Deposit",
      riskLevel: "caution",
      originalText:
        "Tenant agrees to pay a mandatory, non-refundable turnover and deep-cleaning administrative fee of $450.00, which shall be deducted prior to move-out regardless of the actual cleanliness or condition of the Premises upon surrender.",
      plainEnglish:
        "On top of your refundable $1,800 deposit, you automatically lose $450 no matter how thoroughly you clean the apartment when moving out.",
      keyHighlights: [
        { value: "$450", kind: "money" },
        { value: "$1,800", kind: "money" },
        { value: "non-refundable", kind: "rule" },
      ],
      financialExposure: "$450 guaranteed deduction",
      whyRisky:
        "Normal wear-and-tear turnover costs are usually a landlord's cost of doing business, not a flat fee charged to tenants who return the unit broom-clean. In several cities, bundling mandatory non-refundable fees with deposits may also be restricted.",
      fairCounterClause:
        "Section 4.1 (Revised) — Security Deposit & Move-Out Condition: Tenant's $1,800.00 security deposit shall be fully refundable within the statutory period following move-out, less documented deductions strictly for unpaid rent or damage beyond normal wear and tear. No separate non-refundable turnover fee shall apply if the Premises are returned in broom-clean condition.",
      negotiationEmail: {
        toRole: "Property Manager / Landlord",
        subject: "Clarification on $450 turnover fee (Section 4.1) — Apt. 3B",
        body: `Hi [Landlord Name],

Quick question regarding Section 4.1: in addition to the $1,800 refundable security deposit, there is a $450 non-refundable cleaning and administrative fee even if the unit is returned spotless.

Would you consider waiving the flat fee or making it apply only if the apartment actually requires extra cleaning beyond normal move-out condition? I take great care of places I rent and would be happy to do a quick move-out walkthrough checklist with you.

Thank you,
[Your Name]`,
      },
      resolved: false,
    },
    {
      id: "lease-12-1",
      clauseNumber: "Section 12.1",
      title: "Standard Utilities & Trash Allocation",
      category: "Utilities",
      riskLevel: "fair",
      originalText:
        "Landlord shall furnish and bear the cost of cold water, sewer service, and standard municipal refuse collection throughout the Lease Term. Tenant shall establish and maintain direct accounts for electricity, natural gas, and high-speed internet service serving the Premises.",
      plainEnglish:
        "The landlord covers water, sewer, and trash pickup. You only set up and pay for your own electricity, gas, and Wi-Fi—completely normal and fair.",
      keyHighlights: [
        { value: "Water & trash included", kind: "rule" },
      ],
      financialExposure: "Standard utility split",
      whyRisky: "This is a balanced, market-standard clause that clearly separates landlord and tenant responsibilities without hidden surcharges.",
      fairCounterClause: "",
      negotiationEmail: { toRole: "Landlord", subject: "", body: "" },
      resolved: false,
    },
  ],
};

const INTERNSHIP_AUDIT: ContractAudit = {
  documentTitle: "Northstar Cloud Systems — Engineering Internship",
  documentType: "Internship Agreement",
  tldr: [
    "The IP clause claims ownership over your personal weekend side-projects, hackathon builds, university coursework, and open-source repos created on your own laptop.",
    "A 12-month North America-wide non-compete tries to block you from interning or working at almost any cloud, software, or data company after your summer ends.",
    "You must give 30 days' notice to leave while the company can end the internship immediately—though the $750 office stipend plus $75/month internet allowance is genuinely generous.",
  ],
  source: "rubric",
  clauses: [
    {
      id: "intern-3-3",
      clauseNumber: "Section 3.3",
      title: "Blanket IP Assignment Including Side Projects",
      category: "Intellectual Property",
      riskLevel: "critical",
      originalText:
        "Intern hereby irrevocably assigns to Company all right, title, and interest in and to any software, algorithms, documentation, designs, prototypes, or inventions conceived, developed, or reduced to practice by Intern during the Internship Term—whether created during working hours, evenings, or weekends, and whether using Company equipment or Intern's personal laptop—including independent university coursework, hackathon entries, and open-source repositories.",
      plainEnglish:
        "Northstar automatically owns every line of code you write during your 12 weeks—even weekend side-projects, hackathon demos, class assignments, and open-source repos built on your own laptop.",
      keyHighlights: [
        { value: "12 weeks", kind: "time" },
        { value: "personal laptop", kind: "rule" },
        { value: "open-source & coursework", kind: "rule" },
      ],
      financialExposure: "Loss of personal & academic IP",
      whyRisky:
        "Employers legitimately own work created for them using company time or resources, but claiming rights to unrelated student coursework, personal laptops, and open-source contributions is unusually overbroad and can jeopardize your portfolio or future startup projects.",
      fairCounterClause:
        "Section 3.3 (Revised) — Assignment of Work-Related Inventions: Intern assigns to Company all IP created directly within the scope of Intern's assigned duties, using Company equipment or confidential information, or relating directly to Company's current business. Excluded from assignment are independent academic coursework, personal side-projects, hackathon entries, and open-source contributions developed entirely on Intern's own time without Company resources or proprietary data.",
      negotiationEmail: {
        toRole: "Recruiter / HR Manager",
        subject: "Quick carve-out request on Section 3.3 (IP Assignment) — Summer Internship",
        body: `Hi [Recruiter Name],

Thank you again for the offer to join Northstar Cloud Systems this summer! I am really looking forward to contributing to the team.

While reading through the agreement, I noticed Section 3.3 currently assigns personal weekend projects, open-source repositories, and university coursework created on my personal laptop. I want to make sure all work I build for Northstar is fully owned by the company, while preserving rights to unrelated schoolwork and personal side-projects.

Would it be possible to include a standard carve-out excluding independent coursework, open-source projects, and personal inventions created off-hours without company equipment or confidential information?

Happy to jump on a quick call if that helps. Thanks so much!

Best,
[Your Name]`,
      },
      resolved: false,
    },
    {
      id: "intern-5-1",
      clauseNumber: "Section 5.1",
      title: "12-Month Continent-Wide Non-Compete",
      category: "Non-Compete",
      riskLevel: "critical",
      originalText:
        "For a period of twelve (12) months immediately following the expiration or termination of the Internship Term, Intern shall not directly or indirectly accept employment, internship placement, or consulting engagements with any business entity operating within North America that designs, sells, or supports cloud software, developer tooling, or data analytics platforms.",
      plainEnglish:
        "After a 12-week internship, this clause tries to ban you for a full 12 months from taking any internship or full-time job at almost any tech company in North America building cloud, dev tools, or data software.",
      keyHighlights: [
        { value: "12 months", kind: "time" },
        { value: "North America", kind: "rule" },
        { value: "12-week internship", kind: "time" },
      ],
      financialExposure: "Blocks post-grad job search for 1 year",
      whyRisky:
        "A 12-month non-compete across an entire continent for a short student internship is heavily lopsided—it lasts 4× longer than the internship itself and could legally scare off future employers, even in states where non-competes are difficult to enforce.",
      fairCounterClause:
        "Section 5.1 (Revised) — Confidentiality Without Non-Compete: Following the Internship Term, Intern remains fully bound by the confidentiality and non-disclosure obligations regarding Company's proprietary code and trade secrets. No post-internship non-competition restriction shall prevent Intern from accepting future internships, academic positions, or full-time employment with other technology organizations.",
      negotiationEmail: {
        toRole: "Recruiter / HR Manager",
        subject: "Question about Section 5.1 (12-Month Non-Compete) — Internship Offer",
        body: `Hi [Recruiter Name],

Thanks for the offer package! Before signing, I wanted to flag Section 5.1, which restricts accepting internships or full-time roles across North America in cloud software, developer tools, or data analytics for 12 months after the internship.

Because I will be returning to school and recruiting for next year's roles immediately after the 12-week program, a year-long non-compete would severely limit my career options. I am completely committed to respecting all confidentiality and NDA obligations—could we remove the non-compete restriction for an intern role?

I really appreciate your help reviewing this with legal!

Best regards,
[Your Name]`,
      },
      resolved: false,
    },
    {
      id: "intern-6-4",
      clauseNumber: "Section 6.4",
      title: "One-Sided 30-Day Termination Notice",
      category: "Termination Notice",
      riskLevel: "caution",
      originalText:
        "Company may terminate this Internship Agreement at any time, with or without cause, effective immediately upon written notice and without severance obligation. Intern may resign prior to the scheduled end date only upon providing at least thirty (30) calendar days' advance written notice to Human Resources; failure to satisfy this notice period shall result in forfeiture of any unpaid bonus or return-offer eligibility.",
      plainEnglish:
        "Northstar can end your internship on zero days' notice for any reason, while you must give 30 days' notice to leave (a third of your entire 12-week internship) or forfeit unpaid bonuses.",
      keyHighlights: [
        { value: "30 days", kind: "time" },
        { value: "0 days", kind: "time" },
        { value: "100% bonus risk", kind: "percent" },
      ],
      financialExposure: "Asymmetric exit & bonus forfeiture",
      whyRisky:
        "Requiring a full month of notice from a temporary intern while reserving instant at-will termination creates an unfair double standard. Standard professional practice is a mutual 14-day (2-week) courtesy notice.",
      fairCounterClause:
        "Section 6.4 (Revised) — Mutual At-Will Notice: Both Company and Intern enter this Agreement on an at-will basis and agree to make good-faith efforts to provide at least fourteen (14) calendar days' written notice prior to early termination or resignation, except in cases of material misconduct. Earned compensation and prorated bonuses accrued through the final day worked shall remain payable.",
      negotiationEmail: {
        toRole: "Recruiter / HR Manager",
        subject: "Aligning notice period in Section 6.4 — Internship Agreement",
        body: `Hi [Recruiter Name],

One smaller question on Section 6.4: it currently requires 30 days' advance notice from an intern while allowing immediate termination by the company. For a 12-week internship, 30 days is a full third of the term.

Could we align this to a standard mutual two-week (14-day) notice period, with any earned compensation paid through the final day worked?

Thank you for your time and looking forward to joining!

Best,
[Your Name]`,
      },
      resolved: false,
    },
    {
      id: "intern-8-2",
      clauseNumber: "Section 8.2",
      title: "Remote Work & Home-Office Stipend",
      category: "Stipend & Equipment",
      riskLevel: "fair",
      originalText:
        "To support hybrid and remote engineering work, Company will provide a one-time, non-repayable home-office equipment stipend of $750.00 during the first pay cycle, plus a monthly internet reimbursement of up to $75.00 upon submission of a standard monthly billing receipt. Equipment purchased under this stipend remains the personal property of the Intern.",
      plainEnglish:
        "You get $750 up front to buy desk gear you keep permanently, plus up to $75 every month toward your internet bill—transparent, generous, and student-friendly.",
      keyHighlights: [
        { value: "$750", kind: "money" },
        { value: "$75/mo", kind: "money" },
      ],
      financialExposure: "+$975 net benefit over 12 weeks",
      whyRisky: "No downside detected. Confirm whether the stipend is reported as taxable income on your W-2 so there are no surprises at tax time.",
      fairCounterClause: "",
      negotiationEmail: { toRole: "Recruiter", subject: "", body: "" },
      resolved: false,
    },
  ],
};

export const SAMPLE_PRESETS: SamplePreset[] = [
  {
    id: "student-lease",
    label: "Load Sample Student Apartment Lease",
    shortLabel: "Student Lease",
    documentType: "Residential Lease",
    content: SAMPLE_LEASE_TEXT,
    audit: LEASE_AUDIT,
  },
  {
    id: "tech-internship",
    label: "Load Sample Tech Internship Contract",
    shortLabel: "Tech Internship",
    documentType: "Internship Agreement",
    content: SAMPLE_INTERNSHIP_TEXT,
    audit: INTERNSHIP_AUDIT,
  },
];

export function matchSamplePreset(text: string): SamplePreset | null {
  const normalized = text.replace(/\s+/g, " ").trim().toLowerCase();
  for (const preset of SAMPLE_PRESETS) {
    const presetNorm = preset.content.replace(/\s+/g, " ").trim().toLowerCase();
    if (normalized === presetNorm) {
      return preset;
    }
    // Partial match if user slightly edited the sample
    const snippet = presetNorm.slice(0, 80);
    if (normalized.length > 60 && normalized.includes(snippet)) {
      return preset;
    }
  }
  return null;
}

export function buildRubricAudit(rawText: string, notice?: string): ContractAudit {
  const matched = matchSamplePreset(rawText);
  if (matched) {
    return {
      ...matched.audit,
      clauses: matched.audit.clauses.map((c) => ({ ...c, resolved: false })),
      source: "rubric",
      notice,
    };
  }

  const lower = rawText.toLowerCase();
  const clauses: ClauseItem[] = [];

  const moneyMatches = rawText.match(/\$[0-9,]+(?:\.[0-9]{2})?/g) || [];
  const percentMatches = rawText.match(/\b\d{1,3}(?:\.\d+)?%/g) || [];
  const dayMatches = rawText.match(/\b\d{1,3}\s*(?:calendar\s+|business\s+)?(?:days?|months?|years?)\b/gi) || [];

  const extractSnippet = (pattern: RegExp, fallbackStart = 0): string => {
    const sentences = rawText
      .replace(/\s+/g, " ")
      .split(/(?<=[.!?])\s+/)
      .filter((s) => s.length > 20);
    const hit = sentences.find((s) => pattern.test(s));
    if (hit) return hit.slice(0, 320);
    return sentences[fallbackStart]?.slice(0, 280) || rawText.trim().slice(0, 260);
  };

  if (/arbitrat|class action|waiv.*jury/.test(lower)) {
    clauses.push({
      id: "custom-arb",
      clauseNumber: "Dispute Clause",
      title: "Mandatory Arbitration & Class-Action Waiver",
      category: "Dispute Rights",
      riskLevel: "critical",
      originalText: extractSnippet(/arbitrat|class action|jury/i),
      plainEnglish:
        "If a dispute comes up, you may give up your right to go to public court or join a group claim with other affected users or tenants. You're routed into private arbitration instead.",
      keyHighlights: [{ value: "No court / jury trial", kind: "rule" }],
      financialExposure: "Limits legal recourse & recovery",
      whyRisky:
        "Private arbitration limits discovery, restricts appeals, and removes the leverage of group/class actions—especially risky if a company systematically overcharges small fees.",
      fairCounterClause:
        "Disputes shall be resolved either in small claims court for qualifying claims or through a court of competent jurisdiction in the party's home venue. Nothing in this section waives either party's right to pursue statutory remedies.",
      negotiationEmail: {
        toRole: "Legal / Contract Representative",
        subject: "Request to preserve small-claims / opt-out right in Dispute Resolution clause",
        body: `Hi [Name],

I reviewed the agreement and noticed the dispute clause requires mandatory arbitration and waives class or jury options. Would you be willing to add a standard 30-day opt-out right or preserve access to small claims court for individual disputes?

Thanks for your help reviewing this.

Best,
[Your Name]`,
      },
      resolved: false,
    });
  }

  if (/auto(?:matic(?:ally)?)?\s*renew|evergreen|non-renewal|notice\s+prior/i.test(lower)) {
    const window = dayMatches.find((d) => /day|month/i.test(d)) || "60 days";
    clauses.push({
      id: "custom-renew",
      clauseNumber: "Renewal Clause",
      title: "Automatic Renewal Trap",
      category: "Auto-Renewal",
      riskLevel: "critical",
      originalText: extractSnippet(/auto(?:matic(?:ally)?)?\s*renew|evergreen|non-renewal/i),
      plainEnglish: `This contract renews itself unless you cancel ahead of time (watch for a ${window} cutoff). Miss that deadline and you may be billed or locked in for another full term.`,
      keyHighlights: [{ value: window, kind: "time" }, { value: "Auto-renewal", kind: "rule" }],
      financialExposure: "Full additional billing cycle",
      whyRisky:
        "Silent auto-renewals catch people off guard and often require awkward cancellation channels weeks before the expiration date.",
      fairCounterClause:
        "This Agreement shall not automatically renew without affirmative written confirmation from both parties following at least thirty (30) days' advance reminder notice stating the renewal price.",
      negotiationEmail: {
        toRole: "Account / Property Manager",
        subject: "Request to switch automatic renewal to affirmative opt-in",
        body: `Hi [Name],

I noticed this agreement includes an automatic renewal requirement. To avoid accidental lock-ins, could we update this clause so renewal requires mutual email confirmation after a 30-day reminder notice?

Thank you,
[Your Name]`,
      },
      resolved: false,
    });
  }

  if (/non-?refund|liquidat.*damag|early termination|penalt|forfeit|termination fee/i.test(lower)) {
    const amt = moneyMatches[0] || "early-exit fee";
    clauses.push({
      id: "custom-penalty",
      clauseNumber: "Fee / Exit Clause",
      title: "Early Exit Penalty or Non-Refundable Fee",
      category: "Financial Penalty",
      riskLevel: "critical",
      originalText: extractSnippet(/non-?refund|liquidat.*damag|early termination|penalt|forfeit/i),
      plainEnglish: `Leaving early or triggering a cancellation could cost you ${amt} with limited or no refund options.`,
      keyHighlights: [
        ...(moneyMatches[0] ? [{ value: moneyMatches[0], kind: "money" as const }] : [{ value: "Penalty fee", kind: "money" as const }]),
        ...(dayMatches[0] ? [{ value: dayMatches[0], kind: "time" as const }] : []),
      ],
      financialExposure: moneyMatches[0] ? `Exposure up to ${moneyMatches[0]}` : "Potential non-refundable penalty",
      whyRisky:
        "Heavy flat penalties punish legitimate life changes (relocation, medical events, program cancellation) far beyond the actual cost incurred by the other party.",
      fairCounterClause:
        "Upon thirty (30) days' written notice, either party may terminate early without punitive liquidated damages, paying solely for services rendered through the termination date plus any documented, mitigated direct costs.",
      negotiationEmail: {
        toRole: "Contract Contact",
        subject: "Request to cap or soften early termination / non-refundable fee",
        body: `Hi [Name],

While reviewing the agreement, I spotted a non-refundable / early termination penalty (${amt}). Could we revise this to prorate actual costs or cap the exit fee with a 30-day written notice?

Best regards,
[Your Name]`,
      },
      resolved: false,
    });
  }

  if (/non-?compet|intellectual property|assign.*invention|work\s+for\s+hire|perpetual|irrevocable|royalty-free/i.test(lower)) {
    clauses.push({
      id: "custom-ip",
      clauseNumber: "Rights Clause",
      title: "Broad IP Rights or Work Restriction",
      category: "IP & Restrictions",
      riskLevel: "critical",
      originalText: extractSnippet(/non-?compet|intellectual property|assign.*invention|perpetual|irrevocable|royalty-free/i),
      plainEnglish:
        "This section grants wide rights over content, code, or inventions you create—or limits where you can work or what you can share afterward.",
      keyHighlights: [{ value: "Broad license / assignment", kind: "rule" }],
      financialExposure: "Loss of ownership or future flexibility",
      whyRisky:
        "Overbroad IP transfers or non-competes can sweep in personal projects, portfolio pieces, or future career opportunities far outside the contract's real purpose.",
      fairCounterClause:
        "Rights granted under this Agreement are strictly limited to deliverables created specifically for the engagement during active hours. Pre-existing work, personal projects, academic work, and unrelated open-source contributions remain solely with the creator.",
      negotiationEmail: {
        toRole: "HR / Legal Team",
        subject: "Clarifying scope of IP / rights restriction clause",
        body: `Hi [Name],

I wanted to request a narrow carve-out clarifying that this clause only covers work created specifically for your organization, and excludes personal side-projects, coursework, and pre-existing materials.

Thanks for taking a look!

Best,
[Your Name]`,
      },
      resolved: false,
    });
  }

  if (/indemnif|hold harmless|limitation of liability|sole discretion|change these terms|without notice|sell.*data|third[- ]part/i.test(lower)) {
    clauses.push({
      id: "custom-caution",
      clauseNumber: "Liability / Terms",
      title: "Unilateral Changes or Liability Shift",
      category: "Liability & Control",
      riskLevel: "caution",
      originalText: extractSnippet(/indemnif|hold harmless|limitation of liability|sole discretion|change these terms|without notice|third[- ]part/i),
      plainEnglish:
        "The other party reserves broad freedom to update terms, share data, or shift legal blame onto you—often without advance warning.",
      keyHighlights: [
        ...(percentMatches[0] ? [{ value: percentMatches[0], kind: "percent" as const }] : []),
        { value: "One-sided control", kind: "rule" },
      ],
      financialExposure: "Uncapped or one-sided liability",
      whyRisky:
        "Unilateral modification and broad indemnification clauses leave you absorbing sudden policy changes or third-party claims outside your direct control.",
      fairCounterClause:
        "Material changes require at least thirty (30) days' written notice and allow you to cancel penalty-free if you disagree. Liability obligations apply mutually and are capped at amounts actually paid during the preceding 12 months.",
      negotiationEmail: {
        toRole: "Contract Contact",
        subject: "Request for advance notice & mutual liability cap",
        body: `Hi [Name],

Could we add a quick safeguard stating that material updates to the terms require 30 days' advance notice, and make the liability protection mutual rather than one-sided?

Appreciate your flexibility,
[Your Name]`,
      },
      resolved: false,
    });
  }

  // Ensure at least 2 extracted clauses even for short custom text
  if (clauses.length === 0) {
    clauses.push({
      id: "custom-general-caution",
      clauseNumber: "Section 1",
      title: "General Obligations & Missing Protections",
      category: "General Review",
      riskLevel: "caution",
      originalText: rawText.trim().slice(0, 320),
      plainEnglish:
        "This excerpt did not trigger our highest-severity trap patterns, but short excerpts often omit important cancellation, refund, and liability terms. Double-check the full contract before signing.",
      keyHighlights: [
        ...(moneyMatches.slice(0, 2).map((m) => ({ value: m, kind: "money" as const }))),
        ...(dayMatches.slice(0, 1).map((d) => ({ value: d, kind: "time" as const }))),
      ],
      financialExposure: "Verify full document terms",
      whyRisky:
        "Short excerpts can hide obligations in cross-referenced addenda, pricing schedules, or privacy policies linked elsewhere.",
      fairCounterClause:
        "All material fees, renewal dates, cancellation procedures, and refund timelines must be explicitly itemized in writing within this primary Agreement before execution.",
      negotiationEmail: {
        toRole: "Counterparty / Contact",
        subject: "Quick confirmation of cancellation & fee terms",
        body: `Hi [Name],

Before I sign, could you confirm in writing whether there are any additional fees, auto-renewal windows, or cancellation penalties referenced outside this excerpt?

Thank you!
[Your Name]`,
      },
      resolved: false,
    });
  }

  // Add a fair baseline clause if there are no fair clauses yet and text mentions something benign or has >20 words
  if (!clauses.some((c) => c.riskLevel === "fair")) {
    clauses.push({
      id: "custom-baseline-fair",
      clauseNumber: "Baseline Terms",
      title: "Transparent Written Scope",
      category: "Standard Terms",
      riskLevel: "fair",
      originalText: extractSnippet(/confidential|privacy|stipend|utilities|included|provide|agree|payment/i, 0),
      plainEnglish:
        "The core obligations described here appear clearly stated in writing. Still verify that key dates, dollar amounts, and contact emails match what you were promised verbally.",
      keyHighlights: moneyMatches[0]
        ? [{ value: moneyMatches[0], kind: "money" }]
        : [{ value: "Written confirmation", kind: "rule" }],
      financialExposure: "Low risk / standard",
      whyRisky: "Standard clause with no immediate hidden penalty identified in this passage.",
      fairCounterClause: "",
      negotiationEmail: { toRole: "", subject: "", body: "" },
      resolved: false,
    });
  }

  const critCount = clauses.filter((c) => c.riskLevel === "critical").length;
  const cautCount = clauses.filter((c) => c.riskLevel === "caution").length;

  return {
    documentTitle: inferDocTitle(lower),
    documentType: inferDocType(lower),
    tldr: [
      critCount > 0
        ? `Spotted ${critCount} high-risk clause${critCount > 1 ? "s" : ""} involving lock-in, exit fees, broad rights, or dispute restrictions.`
        : `No extreme penalty clauses detected, though ${cautCount} term${cautCount !== 1 ? "s" : ""} deserve a quick clarification before signing.`,
      moneyMatches.length > 0
        ? `Key figures flagged in your text include ${moneyMatches.slice(0, 3).join(", ")}${dayMatches.length > 0 ? ` alongside ${dayMatches[0]} deadlines` : ""}.`
        : dayMatches.length > 0
          ? `Important time windows mentioned: ${dayMatches.slice(0, 3).join(", ")}. Put cancellation reminders on your calendar immediately.`
          : "No specific dollar penalties appeared in this snippet—verify attached fee schedules or addenda.",
      "Use the counter-clause suggestions below to request clearer, more balanced wording before sending a signature.",
    ],
    clauses,
    source: "rubric",
    notice,
  };
}

function inferDocTitle(lower: string): string {
  if (/lease|tenant|landlord|premises|rent/.test(lower)) return "Rental & Lease Agreement Excerpt";
  if (/intern|employment|offer|non-compete|stipend/.test(lower)) return "Offer & Internship Agreement Excerpt";
  if (/terms of service|privacy|user content|subscription|account/.test(lower)) return "Terms of Service Excerpt";
  if (/nda|non-disclosure|confidential/.test(lower)) return "Confidentiality / NDA Excerpt";
  return "Uploaded Contract Audit";
}

function inferDocType(lower: string): string {
  if (/lease|tenant|landlord|rent/.test(lower)) return "Residential Lease";
  if (/intern|offer|employment/.test(lower)) return "Work Agreement";
  if (/terms of service|subscription|privacy/.test(lower)) return "Terms of Service";
  if (/nda|non-disclosure/.test(lower)) return "NDA";
  return "Contract Excerpt";
}
