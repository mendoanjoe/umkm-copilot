"use client";

import { APP_LOGO, STARTERS } from "@/lib/starters";
import { library, ThemeProvider } from "@openuidev/intelligent-ui-library";
import type { UIMessage } from "ai";
import { useEffect, useMemo, useState } from "react";

import { demoResponse } from "@/lib/demo-stream";
import {
  AgentInterface,
  type ChatLLM,
  fetchLLM,
  useThemeModePreference,
  vercelAIAdapter,
  vercelAIMessageFormat,
} from "@openuidev/react-ui";

// Static builds (GitHub Pages) have no server: answers come from the bundled demo programs.
const STATIC_DEMO = process.env.NEXT_PUBLIC_STATIC_DEMO === "1";

function lastUserText(messages: UIMessage[]): string {
  const last = [...messages].reverse().find((m) => m.role === "user");
  return (last?.parts ?? []).map((p) => (p.type === "text" ? p.text : "")).join(" ");
}

export default function UmkmChat() {
  const { setPreference, mode } = useThemeModePreference();
  const [backend, setBackend] = useState<{ mode: "live" | "demo"; model: string | null }>({
    mode: STATIC_DEMO ? "demo" : "live",
    model: null,
  });

  useEffect(() => {
    if (STATIC_DEMO) return;
    fetch("/api/chat")
      .then((r) => r.json())
      .then(setBackend)
      .catch(() => {});
  }, []);

  // The route returns the AI SDK's UIMessage stream; the browser decodes it with the
  // SDK's adapter and renders the OpenUI Lang answer with the component library.
  const llm = useMemo<ChatLLM>(() => {
    if (!STATIC_DEMO) {
      return fetchLLM({
        url: "/api/chat",
        streamAdapter: vercelAIAdapter(),
        messageFormat: vercelAIMessageFormat,
      });
    }
    return {
      streamProtocol: vercelAIAdapter(),
      send: async ({ messages, signal }) =>
        demoResponse(lastUserText(vercelAIMessageFormat.toApi(messages) as UIMessage[]), signal),
    };
  }, []);

  return (
    <ThemeProvider mode={mode}>
      <AgentInterface
        llm={llm}
        componentLibrary={library}
        logoUrl={APP_LOGO}
        agentName="UMKM Copilot"
        theme={{ mode }}
        starters={STARTERS}
      >
        <AgentInterface.SidebarHeader
          agentName={
            <div className="umkm-brand">
              <span>UMKM Copilot</span>
            </div>
          }
        />
        <AgentInterface.SidebarFooter>
          <div className="umkm-footnote">
            {backend.mode === "demo" ? "Mode demo · contoh jawaban" : `Model: ${backend.model ?? ""}`}
            <br />
            Dibuat dengan <a href="https://www.openui.com" target="_blank" rel="noreferrer">OpenUI</a>
          </div>
          <AgentInterface.ThemeModeToggle mode={mode} onModeChange={setPreference} />
        </AgentInterface.SidebarFooter>
        <AgentInterface.MobileHeader agentName="UMKM Copilot" />
        <AgentInterface.ThreadHeader
          showChatTitle={false}
          start={
            <span className="umkm-pill">
              {backend.mode === "demo" ? "Mode demo" : "Live AI"} · dibuat dengan OpenUI
            </span>
          }
        />
        <AgentInterface.Composer placeholder="Tanya soal usahamu… (Bahasa Indonesia atau English)" />
        <AgentInterface.Welcome
          image={<img src={APP_LOGO} alt="" width={56} height={56} />}
          title="Mau ngembangin usaha apa hari ini?"
          description="Tanya soal jualan, harga, promosi atau keuangan. Jawabannya berupa rencana, checklist dan kalkulator yang bisa langsung kamu pakai, bukan tembok teks."
          starterVariant="card"
          glowAnimation
        />
      </AgentInterface>
    </ThemeProvider>
  );
}
