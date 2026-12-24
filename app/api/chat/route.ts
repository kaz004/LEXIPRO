import { openai } from "@ai-sdk/openai"
import { streamText } from "ai"

export const maxDuration = 30

const SYSTEM = `You are Lexi, a legal assistant for the LexiPro platform. Give clear, legally relevant information, focused on Indian law where it applies. Always say that this is AI-generated and not a substitute for advice from a lawyer.`

export async function POST(request: Request) {
  if (!process.env.OPENAI_API_KEY) {
    return new Response("The assistant needs OPENAI_API_KEY on the server.", { status: 503 })
  }

  const body = await request.json().catch(() => null)
  if (!Array.isArray(body?.messages) || body.messages.length === 0) {
    return new Response("Send at least one message.", { status: 400 })
  }

  // Keep only user and assistant turns, so a caller cannot replace the system prompt.
  const messages = body.messages
    .filter((m: any) => (m?.role === "user" || m?.role === "assistant") && typeof m.content === "string")
    .slice(-20)
    .map((m: any) => ({ role: m.role, content: m.content.slice(0, 8000) }))
  if (messages.length === 0) {
    return new Response("Send at least one message.", { status: 400 })
  }

  return streamText({ model: openai("gpt-4o"), system: SYSTEM, messages }).toDataStreamResponse()
}
