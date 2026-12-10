import { createOpenAI } from "@ai-sdk/openai";
import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
  type UIMessage,
} from "ai";

import { demoResponse } from "@/lib/demo-stream";
import { buildSystemPrompt, resolveBackend } from "@/lib/llm";

export const runtime = "nodejs";

const MAX_MESSAGES = 20;

export function GET() {
  const backend = resolveBackend();
  return Response.json({
    mode: backend.kind === "demo" ? "demo" : "live",
    model: backend.kind === "demo" ? null : backend.model,
  });
}

export async function POST(req: Request) {
  const { messages } = (await req.json()) as { messages?: UIMessage[] };

  if (!Array.isArray(messages) || messages.length === 0) {
    return Response.json({ error: { message: "messages must be a non-empty UIMessage[]" } }, { status: 400 });
  }

  const modelMessages = await convertToModelMessages(messages.slice(-MAX_MESSAGES));
  const question = modelMessages.at(-1);
  if (question?.role !== "user") {
    return Response.json({ error: { message: "messages must end with a user message" } }, { status: 400 });
  }

  const backend = resolveBackend();

  if (backend.kind === "demo") {
    const text =
      typeof question.content === "string"
        ? question.content
        : question.content.map((p) => (p.type === "text" ? p.text : "")).join(" ");
    return demoResponse(text, req.signal);
  }

  const provider = createOpenAI({ baseURL: backend.baseURL, apiKey: backend.apiKey });
  const result = streamText({
    model: provider.chat(backend.model),
    system: buildSystemPrompt(backend.kind === "openui-cloud"),
    messages: modelMessages,
    abortSignal: req.signal,
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  });
}
