import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const apiKey = process.env.GEMINI_API_KEY?.trim();

const ai = apiKey
  ? new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { "User-Agent": "aistudio-build" } },
    })
  : null;

const AUDIT_SCHEMA = {
  type: "object",
  properties: {
    documentTitle: {
      type: "string",
      description: "Concise human title for the document, e.g. 'Maple Street Apartment Lease'",
    },
    documentType: {
      type: "string",
      description: "Category such as Residential Lease, Internship Agreement, Terms of Service, NDA, or Freelance Contract",
    },
    tldr: {
      type: "array",
      items: { type: "string" },
      description: "Exactly 3 crisp plain-English bullet takeaways a student can grasp in 10 seconds.",
    },
    clauses: {
      type: "array",
      description: "3 to 6 extracted key clauses ordered from highest risk to fair.",
      items: {
        type: "object",
        properties: {
          id: { type: "string" },
          clauseNumber: { type: "string", description: "e.g. 'Section 7.2' or 'Clause 3'" },
          title: { type: "string", description: "Clear short title for the clause" },
          category: { type: "string", description: "Short 1-2 word category e.g. Early Exit, Auto-Renewal, IP Rights" },
          riskLevel: { type: "string", enum: ["critical", "caution", "fair"] },
          originalText: { type: "string", description: "Exact verbatim excerpt from the pasted document" },
          plainEnglish: {
            type: "string",
            description: "Clear everyday translation keeping exact dollar amounts, percentages, and deadlines.",
          },
          keyHighlights: {
            type: "array",
            description: "2-3 exact numbers, dollar amounts, percentages, deadlines, or key rules appearing in plainEnglish",
            items: {
              type: "object",
              properties: {
                value: { type: "string" },
                kind: { type: "string", enum: ["money", "time", "percent", "rule"] },
              },
              required: ["value", "kind"],
            },
          },
          financialExposure: {
            type: "string",
            description: "Short bottom-line exposure e.g. 'Up to $5,400 fee' or 'Standard utility split'",
          },
          whyRisky: {
            type: "string",
            description: "Concise explanation of the legal or financial trap, or why it is fair.",
          },
          fairCounterClause: {
            type: "string",
            description: "Balanced replacement legal clause ready to propose. Empty string for fair clauses.",
          },
          negotiationEmail: {
            type: "object",
            properties: {
              toRole: { type: "string", description: "e.g. 'Property Manager / Landlord' or 'Recruiter / HR Manager'" },
              subject: { type: "string" },
              body: { type: "string", description: "Polite, ready-to-send email using [Your Name] and [Name] placeholders." },
            },
            required: ["toRole", "subject", "body"],
          },
        },
        required: [
          "id",
          "clauseNumber",
          "title",
          "category",
          "riskLevel",
          "originalText",
          "plainEnglish",
          "keyHighlights",
          "financialExposure",
          "whyRisky",
          "fairCounterClause",
          "negotiationEmail",
        ],
      },
    },
  },
  required: ["documentTitle", "documentType", "tldr", "clauses"],
};

const SYSTEM_INSTRUCTION = `You are ClauseGuard AI, a calm, authoritative, student-friendly LegalTech contract auditor.
Analyze pasted leases, internship agreements, employment offers, freelance contracts, NDAs, or Terms of Service.
Rules:
1. Extract 3 to 6 distinct, high-value clauses directly from the provided text (verbatim excerpts in originalText).
2. Classify each clause accurately as:
   - "critical": aggressive penalties, automatic renewals with long lock-ins, overbroad IP assignment claiming personal/weekend projects, broad non-competes, mandatory arbitration waivers, hidden large fees.
   - "caution": one-sided notice windows, non-refundable turnover fees, unilateral modification clauses, unclear reimbursement/liability caps.
   - "fair": balanced, standard, protective terms (e.g., standard utilities split, fair stipend, mutual confidentiality).
3. Include exact dollar amounts, percentages, and time deadlines verbatim in plainEnglish and list them in keyHighlights so the UI can highlight them cleanly.
4. For critical and caution clauses, write a realistic, balanced, professional fairCounterClause and a polite, concise negotiationEmail to the landlord/recruiter/company. Leave fairCounterClause as "" for fair clauses.
5. Keep tldr to exactly 3 sharp, everyday sentences.
6. Tone: calm, editorial, practical, reassuring—never alarmist or robotic. Never give formal legal advice.`;

async function callGeminiWithRetry(text: string) {
  if (!ai) {
    throw new Error("NO_API_KEY");
  }

  let lastError: unknown;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const interaction = await ai.interactions.create({
        model: "gemini-helium",
        system_instruction: SYSTEM_INSTRUCTION,
        input: `Audit the following contract text and return the structured JSON audit:\n\n---\n${text}\n---`,
        store: false,
        generation_config: {
          thinking_level: "low",
        },
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: AUDIT_SCHEMA,
        },
      });

      const rawOutput = interaction.output_text?.trim();
      if (!rawOutput) {
        throw new Error("EMPTY_RESPONSE");
      }

      const parsed = JSON.parse(rawOutput);
      return parsed;
    } catch (err) {
      lastError = err;
      if (attempt === 0) {
        await new Promise((r) => setTimeout(r, 450));
      }
    }
  }
  throw lastError;
}

function normalizeAudit(raw: Record<string, unknown>) {
  const rawClauses = Array.isArray(raw.clauses) ? raw.clauses : [];
  const clauses = rawClauses.slice(0, 8).map((c: Record<string, unknown>, idx: number) => {
    const riskLevel =
      c.riskLevel === "critical" || c.riskLevel === "caution" || c.riskLevel === "fair"
        ? c.riskLevel
        : "caution";
    const rawEmail = (c.negotiationEmail || {}) as Record<string, unknown>;
    const rawHighlights = Array.isArray(c.keyHighlights) ? c.keyHighlights : [];

    return {
      id: typeof c.id === "string" && c.id.trim() ? c.id.trim() : `clause-${idx + 1}`,
      clauseNumber: typeof c.clauseNumber === "string" ? c.clauseNumber : `Clause ${idx + 1}`,
      title: typeof c.title === "string" ? c.title : "Contract Clause",
      category: typeof c.category === "string" ? c.category : "General",
      riskLevel,
      originalText: typeof c.originalText === "string" ? c.originalText : "",
      plainEnglish: typeof c.plainEnglish === "string" ? c.plainEnglish : "",
      keyHighlights: rawHighlights
        .filter((h: unknown): h is { value: string; kind: string } => Boolean(h && typeof (h as { value?: unknown }).value === "string"))
        .slice(0, 4)
        .map((h) => ({
          value: h.value,
          kind: h.kind === "money" || h.kind === "time" || h.kind === "percent" || h.kind === "rule" ? h.kind : "rule",
        })),
      financialExposure: typeof c.financialExposure === "string" ? c.financialExposure : "Review terms",
      whyRisky: typeof c.whyRisky === "string" ? c.whyRisky : "",
      fairCounterClause: typeof c.fairCounterClause === "string" ? c.fairCounterClause : "",
      negotiationEmail: {
        toRole: typeof rawEmail.toRole === "string" ? rawEmail.toRole : "Contract Contact",
        subject: typeof rawEmail.subject === "string" ? rawEmail.subject : "",
        body: typeof rawEmail.body === "string" ? rawEmail.body : "",
      },
      resolved: false,
    };
  });

  const rawTldr = Array.isArray(raw.tldr) ? raw.tldr.map(String).filter(Boolean) : [];
  while (rawTldr.length < 3) {
    rawTldr.push("Review highlighted dollar figures, dates, and exit options carefully before signing.");
  }

  return {
    documentTitle: typeof raw.documentTitle === "string" ? raw.documentTitle : "Contract Audit Report",
    documentType: typeof raw.documentType === "string" ? raw.documentType : "Contract",
    tldr: [rawTldr[0], rawTldr[1], rawTldr[2]] as [string, string, string],
    clauses,
    source: "gemini" as const,
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "200kb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, aiReady: Boolean(ai) });
  });

  app.post("/api/analyze", async (req, res) => {
    const text = typeof req.body?.text === "string" ? req.body.text.trim() : "";

    if (text.length < 25) {
      res.status(400).json({ error: "Please paste at least a short clause or paragraph (25+ characters) to scan." });
      return;
    }

    if (text.length > 40000) {
      res.status(400).json({ error: "Contract text exceeds the 40,000-character limit. Please paste the key sections." });
      return;
    }

    if (!ai) {
      res.json({
        fallback: true,
        reason: "no_key",
        notice: "Showing built-in legal rubric audit (server AI key not active).",
      });
      return;
    }

    try {
      const parsed = await callGeminiWithRetry(text);
      const audit = normalizeAudit(parsed as Record<string, unknown>);
      res.json({ fallback: false, audit });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Upstream AI request failed";
      console.error("[ClauseGuard AI] Gemini analysis error:", message);
      res.json({
        fallback: true,
        reason: "upstream_error",
        notice: "Live AI analysis was temporarily unavailable; showing ClauseGuard's built-in structured audit.",
      });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`ClauseGuard AI server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
