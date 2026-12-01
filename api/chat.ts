import type { VercelRequest, VercelResponse } from "@vercel/node";
import { GoogleGenAI } from "@google/genai";
import { getPersonaById, isPersonaUnlocked } from "../src/data/personas";
import { SubscriptionTier } from "../src/types";

function stripHtml(input: string): string {
  return input.replace(/<[^>]*>/g, "").trim();
}

function scanForCrisis(text: string): boolean {
  if (!text) return false;
  const normalized = text.toLowerCase();
  const crisisRegex =
    /suicide|kill\s*myself|end\s*my\s*life|self\s*harm|want\s*to\s*die|harming\s*myself|cutting\s*myself|overdose|slit\s*my\s*wrist|taking\s*my\s*life|no\s*point\s*in\s*living|bunuh\s*diri|akhiri\s*hidup|ingin\s*mati|menyakiti\s*diri|gantung\s*diri|overdosis|sayat\s*lengan|tidak\s*mau\s*hidup|pengen\s*mati|akhiri\s*semuanya|capek\s*hidup|mati\s*aja|gak\s*kuat\s*hidup/i;
  return crisisRegex.test(normalized);
}

function resolveModelForTier(tier: SubscriptionTier): { primary: string; fallback: string } {
  const freeModel = process.env.GEMINI_MODEL_FREE || "gemini-2.5-flash-lite";
  const plusModel = process.env.GEMINI_MODEL_PLUS || "gemini-3.5-flash-lite";
  const proModel = process.env.GEMINI_MODEL_PRO || "gemini-3.5-flash-lite";

  if (tier === "pro") return { primary: proModel, fallback: freeModel };
  if (tier === "plus") return { primary: plusModel, fallback: freeModel };
  return { primary: freeModel, fallback: "gemini-2.5-flash" };
}

const CRISIS_RESPONSE =
  "Keselamatan dan jiwamu sangat berharga. Sebagai sistem AI, aku tidak dapat menggantikan pertolongan darurat profesional, tetapi ada manusia penuh empati yang siap mendengarkan dan membantumu sekarang juga:\n\n" +
  "- **SEJIWA (Kemenkes & HIMPSI):** Hubungi **119 lalu tekan ekstensi 8** (Gratis & resmi 24 jam).\n" +
  "- **Yayasan Pulih:** WhatsApp ke **+62 811-8436-633** atau kunjungi [yayasanpulih.org](https://yayasanpulih.org).\n" +
  "- **Into The Light Indonesia:** Rujukan krisis di [intothelightid.org](https://www.intothelightid.org).\n\n" +
  "Kamu tidak sendirian. Tolong jangkau salah satu layanan di atas hari ini ya.";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const origin = req.headers.origin as string | undefined;
  if (origin) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Session-ID");
  }

  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method Not Allowed" });

  try {
    const {
      message,
      chatHistory = [],
      personaId = "nara",
      userTier = "free",
      sessionMemory = "",
    } = req.body || {};

    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Isi pesan tidak boleh kosong." });
    }

    const safeMessage = stripHtml(message.slice(0, 2000));
    if (!safeMessage) {
      return res.status(400).json({ error: "Isi pesan tidak boleh kosong." });
    }

    if (scanForCrisis(safeMessage)) {
      return res.status(200).json({
        text: CRISIS_RESPONSE,
        crisisTriggered: true,
        personaId,
      });
    }

    const persona = getPersonaById(personaId);
    const validTier: SubscriptionTier =
      userTier === "pro" || userTier === "plus" ? userTier : "free";

    if (!isPersonaUnlocked(persona.requiredTier, validTier)) {
      return res.status(403).json({
        error: `Karakter ${persona.name} memerlukan paket langganan ${persona.requiredTier.toUpperCase()}.`,
        paywallRequired: true,
        requiredTier: persona.requiredTier,
      });
    }

    const { primary: primaryModel, fallback: fallbackModel } = resolveModelForTier(validTier);

    const cleanKey = (process.env.GEMINI_API_KEY || "").replace(/['"]/g, "").trim();
    if (!cleanKey || cleanKey === "MOCK_KEY") {
      return res.status(200).json({
        demoMode: true,
        crisisTriggered: false,
        personaId: persona.id,
        modelUsed: primaryModel,
      });
    }

    const ai = new GoogleGenAI({ apiKey: cleanKey });
    const safeHistory = Array.isArray(chatHistory)
      ? chatHistory
          .slice(-10)
          .filter((h: any) => h && typeof h.text === "string" && typeof h.role === "string")
          .map((h: any) => ({
            role: h.role === "user" ? "user" : "model",
            parts: [{ text: stripHtml(h.text.slice(0, 600)) }],
          }))
      : [];

    const safeMemory =
      typeof sessionMemory === "string" ? stripHtml(sessionMemory).slice(0, 1200) : "";
    const memorySection = safeMemory
      ? `\n\nMEMORI LINTAS SESI PENGGUNA:\n${safeMemory}`
      : "";

    let response;
    let modelUsed = primaryModel;
    try {
      response = await ai.models.generateContent({
        model: primaryModel,
        contents: [...safeHistory, { role: "user", parts: [{ text: safeMessage }] }],
        config: {
          systemInstruction: persona.systemPrompt + memorySection,
          temperature: 0.75,
        },
      });
    } catch {
      modelUsed = fallbackModel;
      response = await ai.models.generateContent({
        model: fallbackModel,
        contents: [...safeHistory, { role: "user", parts: [{ text: safeMessage }] }],
        config: {
          systemInstruction: persona.systemPrompt + memorySection,
          temperature: 0.75,
        },
      });
    }

    return res.status(200).json({
      text: response?.text || persona.offlineReplies.default[0],
      crisisTriggered: false,
      personaId: persona.id,
      modelUsed,
    });
  } catch (error: any) {
    console.error("Vercel /api/chat error:", error);
    return res.status(500).json({ error: error.message || "Gagal memproses pesan." });
  }
}
