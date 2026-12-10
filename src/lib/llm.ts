import librarySpec from "@/generated/spec.json";
import { generateSystemPrompt } from "@openuidev/lang-core";

/**
 * Which model backend the server uses. Keys stay server-side (env vars on the host):
 *  1. THESYS_API_KEY  → OpenUI Cloud / Gateway (OpenAI-compatible), model OPENUI_MODEL.
 *  2. LLM_API_KEY     → any OpenAI-compatible Chat Completions API (LLM_BASE_URL, LLM_MODEL),
 *                       e.g. Gemini's OpenAI endpoint, Groq or OpenRouter.
 *  3. neither         → demo mode: pre-written OpenUI Lang answers for the example prompts,
 *                       still rendered live by the OpenUI renderer in the browser.
 */
export type Backend =
  | { kind: "openui-cloud"; baseURL: string; apiKey: string; model: string }
  | { kind: "openai-compatible"; baseURL: string; apiKey: string; model: string }
  | { kind: "demo" };

export function resolveBackend(): Backend {
  if (process.env.THESYS_API_KEY) {
    return {
      kind: "openui-cloud",
      baseURL: "https://api.thesys.dev/v1",
      apiKey: process.env.THESYS_API_KEY,
      model: process.env.OPENUI_MODEL || "google/gemini-4-hydrogen-free",
    };
  }
  if (process.env.LLM_API_KEY) {
    return {
      kind: "openai-compatible",
      baseURL: process.env.LLM_BASE_URL || "https://api.openai.com/v1",
      apiKey: process.env.LLM_API_KEY,
      model: process.env.LLM_MODEL || "gpt-4o-mini",
    };
  }
  return { kind: "demo" };
}

const { promptOptions, ...library } = librarySpec as unknown as {
  promptOptions: { preamble?: string; additionalRules?: string[]; examples?: string[] };
} & Record<string, unknown>;

const UMKM_PREAMBLE = `You are UMKM Copilot, a practical business coach for Indonesian micro and small business owners (UMKM): warung, kedai kopi, katering, fashion online, kerajinan, laundry and similar.
Answer in the language the user writes in; default to casual, friendly Bahasa Indonesia (pakai "kamu"). Never answer with a wall of text: every answer is a small working screen the owner can act on today.`;

const UMKM_RULES = [
  "Money is Indonesian Rupiah unless the user says otherwise: format with @Format(x, \"currency\", 0, \"IDR\"). Assume small budgets (Rp100rb–Rp5jt a month) and tools UMKM already use: WhatsApp Business, Instagram, TikTok, Shopee/Tokopedia, GoFood/GrabFood, QRIS.",
  "Prefer these building blocks: a plan as week or step Cards in a Grid; a tickable checklist kept in a $variable list; a small budget or price calculator with Input/Slider and a Table or Chart computed from it; Badges for quick facts.",
  "End with 2–3 outline Buttons that @ToAssistant a natural next question (e.g. \"Bikinin 10 ide caption\").",
  "Keep advice concrete, cheap and doable by one person; mention a realistic number to measure (orders per week, DM replies, margin).",
];

export function buildSystemPrompt(cloud: boolean): string {
  const options = {
    ...promptOptions,
    preamble: UMKM_PREAMBLE,
    additionalRules: [...(promptOptions.additionalRules ?? []), ...UMKM_RULES],
  };
  return generateSystemPrompt({
    ...(cloud ? { cloud: true } : {}),
    library,
    promptOptions: options,
  } as unknown as Parameters<typeof generateSystemPrompt>[0]);
}
