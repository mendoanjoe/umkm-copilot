import { createUIMessageStream, createUIMessageStreamResponse } from "ai";

import { demoAnswer } from "./demo";

/** Streams a pre-written OpenUI Lang answer line by line as an AI SDK UIMessage stream. */
export function demoResponse(question: string, signal?: AbortSignal): Response {
  const program = demoAnswer(question);
  const stream = createUIMessageStream({
    execute: async ({ writer }) => {
      const id = "demo-text";
      writer.write({ type: "start" });
      writer.write({ type: "text-start", id });
      for (const line of program.split("\n")) {
        if (signal?.aborted) break;
        writer.write({ type: "text-delta", id, delta: line + "\n" });
        await new Promise((r) => setTimeout(r, 60));
      }
      writer.write({ type: "text-end", id });
      writer.write({ type: "finish" });
    },
  });
  return createUIMessageStreamResponse({ stream });
}
