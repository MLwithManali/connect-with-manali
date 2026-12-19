import { NextResponse } from "next/server";

import {
  ASSISTANT_INSTRUCTIONS,
  getDirectContactReply,
  getPortfolioFallback,
} from "@/lib/portfolio-knowledge";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const MODEL = "openai/gpt-oss-20b";

let recentRequests: number[] = [];

function fail(error: string, status: number) {
  return NextResponse.json({ error }, { status });
}

export async function POST(request: Request) {
  let question = "";
  let previousQuestion = "";

  function fallback() {
    return NextResponse.json({
      reply: getPortfolioFallback(question, previousQuestion),
      source: "portfolio",
    });
  }

  try {
    // Validate request content type.

    if (
      !request.headers
        .get("content-type")
        ?.includes("application/json")
    ) {
      return fail("Expected JSON.", 415);
    }

    const raw = await request.text();

    if (raw.length > 24000) {
      return fail("Request is too large.", 413);
    }

    // Parse the request.

    let body;

    try {
      body = JSON.parse(raw);
    } catch {
      return fail("Invalid request.", 400);
    }

    if (
      !Array.isArray(body?.messages) ||
      !body.messages.length
    ) {
      return fail("Invalid conversation.", 400);
    }

    const messages: Message[] = [];

    // Keep recent conversation history.

    for (const item of body.messages.slice(-12)) {
      if (
        !item ||
        (item.role !== "user" &&
          item.role !== "assistant") ||
        typeof item.content !== "string" ||
        !item.content.trim() ||
        item.content.length > 6000
      ) {
        return fail("Invalid message.", 400);
      }

      messages.push({
        role: item.role,
        content: item.content.trim().slice(0, 1500),
      });
    }

    const last = messages[messages.length - 1];

    if (last.role !== "user") {
      return fail("Please enter a question.", 400);
    }

    question = last.content;

    previousQuestion =
      messages
        .slice(0, -1)
        .reverse()
        .find((item) => item.role === "user")
        ?.content ?? "";

    // Instant professional contact responses.
    // Questions covering multiple topics go to the AI.

    const direct = getDirectContactReply(question);

    if (
      direct &&
      !/\b(?:and|also|as well as)\b|\?\s*\S/i.test(question)
    ) {
      return NextResponse.json({
        reply: direct,
      });
    }

    // Check Groq configuration.

    const key = process.env.GROQ_API_KEY;

    if (!key) {
      return fallback();
    }

    // Basic rate limit for external AI requests.

    const now = Date.now();

    recentRequests = recentRequests.filter(
      (time) => now - time < 60000
    );

    if (recentRequests.length >= 12) {
      return fallback();
    }

    recentRequests.push(now);

    // Generate an intelligent live response.

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",

        headers: {
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          model: MODEL,

          messages: [
            {
              role: "system",
              content: ASSISTANT_INSTRUCTIONS,
            },

            ...messages.slice(-8),
          ],

          temperature: 0.3,
          reasoning_effort: "low",
          max_completion_tokens: 1000,
        }),

        cache: "no-store",

        signal: AbortSignal.timeout(20000),
      }
    );

    // Provide relevant portfolio information if Groq fails.

    if (!response.ok) {
      console.error(
        "Groq request failed:",
        response.status
      );

      return fallback();
    }

    const data = await response.json();

    const reply =
      data?.choices?.[0]?.message?.content;

    if (
      typeof reply !== "string" ||
      !reply.trim()
    ) {
      return fallback();
    }

    return NextResponse.json({
      reply: reply.trim(),
    });
  } catch (error) {
    console.error(
      "Assistant error:",
      error instanceof Error
        ? error.name
        : "Unknown"
    );

    return question
      ? fallback()
      : fail("Unable to process the request.", 500);
  }
}