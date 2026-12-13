import { GoogleGenerativeAI } from "@google/generative-ai"

import { CHAT_SYSTEM_PROMPT } from "@/features/chat/knowledge"

export type ChatMessage = {
  role: "user" | "assistant"
  content: string
}

function getApiKey(): string | null {
  const key = process.env.NEXT_PUBLIC_GEMINI_API_KEY?.trim()
  return key || null
}

export function isChatConfigured(): boolean {
  return Boolean(getApiKey())
}

/**
 * Streams a reply from Gemini in the browser — no app backend.
 * Restrict the key to your site referrer in Google AI Studio.
 */
export async function streamPortfolioReply(options: {
  messages: ChatMessage[]
  onDelta: (text: string) => void
  signal?: AbortSignal
}): Promise<string> {
  const apiKey = getApiKey()
  if (!apiKey) {
    throw new Error(
      "Chat is not configured. Set NEXT_PUBLIC_GEMINI_API_KEY in Netlify environment variables (or .env.local locally) and redeploy."
    )
  }

  const genAI = new GoogleGenerativeAI(apiKey)
  const model = genAI.getGenerativeModel({
    model: "gemini-flash-latest",
    systemInstruction: CHAT_SYSTEM_PROMPT,
    generationConfig: {
      temperature: 0.4,
      maxOutputTokens: 1024,
    },
  })

  const latest = options.messages.at(-1)
  if (!latest || latest.role !== "user") {
    throw new Error("Missing user message.")
  }

  // Gemini requires history to start with a user turn. Drop the UI welcome
  // (assistant-first) and any empty bubbles before building the session.
  const history = options.messages
    .slice(0, -1)
    .filter((message) => message.content.trim().length > 0)
    .map((message) => ({
      role: (message.role === "assistant" ? "model" : "user") as
        | "user"
        | "model",
      parts: [{ text: message.content }],
    }))

  while (history[0]?.role === "model") {
    history.shift()
  }

  const chat = model.startChat({ history })
  const result = await chat.sendMessageStream(latest.content, {
    signal: options.signal,
  })

  let full = ""
  for await (const chunk of result.stream) {
    if (options.signal?.aborted) {
      break
    }
    const piece = chunk.text()
    if (!piece) continue
    full += piece
    options.onDelta(full)
  }

  return full.trim()
}
