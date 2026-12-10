# UMKM Copilot

**An AI business coach for Indonesian small businesses (UMKM) that answers with UI, not a wall of text.**
Built with [OpenUI](https://www.openui.com) for the [Burn The Chat](https://www.burnthechat.com/) buildathon (Application track).

Ask *"Gimana cara naikin penjualan kopi saya di Instagram?"* and you get a 4-week plan as cards, a checklist you can tick,
and a promo budget slider with a table and chart. Ask about pricing and you get a working cost-of-goods (HPP) and
margin calculator. Ask about bookkeeping and you get a step-by-step guide and a sample weekly cash chart.

- 🇮🇩 Bahasa Indonesia by default (answers in English if you ask in English), Rupiah everywhere
- 🧩 Every answer is OpenUI Lang rendered live by `@openuidev/react-ui` + `@openuidev/intelligent-ui-library`
- 🧮 Answers are small working tools: `$variables`, sliders, inputs, checklists and computed tables/charts
- 🔑 Keys stay server-side; runs with OpenUI Cloud, any OpenAI-compatible API, or a no-key demo mode

**Live demo:** https://mendoanjoe.github.io/umkm-copilot/ (static demo mode: pre-written OpenUI Lang answers for the example prompts)

**Demo video (1:46):** https://mendoanjoe.github.io/umkm-copilot/demo.mp4

## How it works

```
browser (AgentInterface + OpenUI renderer)
   │  POST /api/chat  (AI SDK UIMessage stream)
   ▼
Next.js route ──► LLM with the OpenUI system prompt (component library + UMKM rules)
                   └─ streams OpenUI Lang ──► rendered as cards, checklists, sliders, tables, charts
```

- `src/lib/llm.ts`: picks the backend and builds the system prompt: the OpenUI intelligent UI library plus UMKM rules
  (Rupiah formatting, small budgets, WhatsApp/Instagram/marketplace tools, end with next-step buttons).
- `src/app/api/chat/route.ts`: streams the model's OpenUI Lang answer with the Vercel AI SDK.
- `src/lib/demo.ts`: hand-written OpenUI Lang programs used in demo mode (no key needed).
- `src/components/umkm-chat.tsx`: the chat UI (OpenUI `AgentInterface`), Indonesian welcome screen and starters.

## Run it

```bash
npm install
cp .env.example .env.local   # optional: add THESYS_API_KEY or LLM_API_KEY for live answers
npm run dev                  # http://localhost:3000
```

| Env var | Purpose |
| --- | --- |
| `THESYS_API_KEY` | OpenUI Cloud / Gateway key (`npx @openuidev/cli@latest generate-api-key`), optional `OPENUI_MODEL` |
| `LLM_API_KEY`, `LLM_BASE_URL`, `LLM_MODEL` | Any OpenAI-compatible Chat Completions API (Gemini, Groq, OpenRouter, OpenAI…) |
| none | Demo mode: example prompts answered with pre-written OpenUI Lang |

Deploy with live AI on Vercel: `npx @openuidev/cli@latest deploy --prod` (or import the repo in Vercel and set one of the env vars).

Static demo build (GitHub Pages, no server): `NEXT_PUBLIC_BASE_PATH=/umkm-copilot npm run build:static` → `out/`.
The workflow in `.github/workflows/pages.yml` does this on every push to `main`, and decodes the demo video
(`media/demo.mp4.b64`) to `/demo.mp4` on the site.

## License

MIT
