import { NextResponse } from "next/server";

import {
  ASSISTANT_INSTRUCTIONS,
} from "@/lib/portfolio-knowledge";

// Public professional contact information

const PUBLIC_CONTACTS = {
  email: "manaligandhiuae@gmail.com",

  linkedin:
    "https://www.linkedin.com/in/manali-gandhi-44b465384/",

  github: "https://github.com/MLwithManali",
} as const;

const CONTACT_OPTIONS = [
  "Email: " + PUBLIC_CONTACTS.email,

  "LinkedIn: " + PUBLIC_CONTACTS.linkedin,

  "GitHub (projects and code): " +
    PUBLIC_CONTACTS.github,

  "",

  "For a job opportunity or collaboration, you can also use the Send a message button on this portfolio.",
].join("\n");

// Direct contact responses

function getDirectContactReply(
  question: string
): string | null {
  const q = question.toLowerCase().trim();

  // Phone number and WhatsApp requests

  const phoneRequest =
    /\b(?:phone|mobile|telephone|whatsapp|contact)\s*(?:number|no\.?|#)\b/.test(
      q
    ) ||
    /\b(?:phone|mobile|whatsapp)\b.*\b(?:manali|her|hers)\b/.test(
      q
    ) ||
    /\b(?:manali|her|hers)\b.*\b(?:phone|mobile|whatsapp)\b/.test(
      q
    ) ||
    /\b(?:can i|how (?:can|do) i)\s+call\b/.test(
      q
    ) ||
    /^(?:phone|mobile|whatsapp|telephone)\??\s*$/.test(
      q
    );

  if (phoneRequest) {
    return (
      "Manali's phone number is not publicly shared, but you can reach her through the following professional channels:\n\n" +
      CONTACT_OPTIONS
    );
  }

  // General contact information

  const generalContactRequest =
    /\bcontact (?:details|information|info|options)\b/.test(
      q
    ) ||
    /\b(?:how|where)\b.*\b(?:contact|reach|get in touch|connect with)\b/.test(
      q
    ) ||
    /^(?:contact|contact manali|contact her|how to contact her)[.!?]?\s*$/.test(
      q
    );

  if (generalContactRequest) {
    return (
      "You can connect with Manali through these professional channels:\n\n" +
      CONTACT_OPTIONS
    );
  }

  // Email requests

  if (
    /^(?:(?:her|manali's)\s+)?(?:e-?mail|gmail)(?:\s+(?:id|address))?[.!?]?\s*$/.test(
      q
    )
  ) {
    return (
      "Manali's professional email is " +
      PUBLIC_CONTACTS.email +
      ". You can also use the Send a message button to submit your enquiry."
    );
  }

  // LinkedIn requests

  if (
    /^(?:(?:her|manali's)\s+)?linkedin(?:\s+(?:profile|id|link|url))?[.!?]?\s*$/.test(
      q
    )
  ) {
    return (
      "Connect professionally with Manali on LinkedIn:\n" +
      PUBLIC_CONTACTS.linkedin +
      "\n\nYou can also send her an enquiry through this portfolio."
    );
  }

  // GitHub requests

  if (
    /^(?:(?:her|manali's)\s+)?github(?:\s+(?:profile|id|link|url))?[.!?]?\s*$/.test(
      q
    )
  ) {
    return (
      "Explore Manali's projects and code on GitHub:\n" +
      PUBLIC_CONTACTS.github
    );
  }

  return null;
}

// Intelligent response instructions

const RESPONSE_RULES = `

For every question, answer using verified portfolio facts first.

If information is incomplete, private or unavailable,
say so briefly and give the closest relevant verified fact,
portfolio section or next action.

Do not invent facts, links, project completion
or hiring commitments.

AVAILABLE PORTFOLIO SECTIONS

- About
- Skills
- Experience
- Projects
- Education
- Research
- Achievements
- Download CV
- Send a message

Suggest the relevant option when it helps the visitor.
Do not repeat every option after every answer.

PRIVACY AND CONTACT

Never provide private phone numbers, WhatsApp numbers,
home addresses, family details, immigration information
or credentials.

Approved professional contact channels:

Email: ${PUBLIC_CONTACTS.email}

LinkedIn: ${PUBLIC_CONTACTS.linkedin}

GitHub: ${PUBLIC_CONTACTS.github}

GitHub is available for exploring professional
projects and source code.

For contact, hiring or collaboration,
suggest the Send a message button.

HELPFUL ALTERNATIVES

If an exact salary, project demo, interview time
or another detail is not verified, provide a relevant
alternative instead of guessing.

If someone asks for a project demonstration,
provide documented project information and GitHub.

If someone asks about qualifications,
provide education details and suggest Download CV.

If someone asks about career opportunities,
provide relevant professional experience
and approved contact information.

For unrelated questions, politely redirect
to Manali's professional profile.

Always be helpful, friendly and professional.

Use plain text and short paragraphs.
Do not use Markdown symbols or HTML.
Show approved public URLs in full.

`;

type Message = {
  role: "user" | "assistant";
  content: string;
};

const MODEL = "openai/gpt-oss-20b";

let recentRequests: number[] = [];

function fail(error: string, status: number) {
  return NextResponse.json(
    { error },
    { status }
  );
}

// Main assistant API

export async function POST(request: Request) {
  try {
    // Validate request type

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

    let body;

    try {
      body = JSON.parse(raw);
    } catch {
      return fail("Invalid request.", 400);
    }

    // Validate conversation

    if (
      !Array.isArray(body?.messages) ||
      body.messages.length < 1 ||
      body.messages.length > 12
    ) {
      return fail("Invalid conversation.", 400);
    }

    const messages: Message[] = [];

    for (const item of body.messages) {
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

    const lastMessage =
      messages[messages.length - 1];

    if (lastMessage.role !== "user") {
      return fail("Please enter a question.", 400);
    }

    // Check direct contact requests first

    const directReply = getDirectContactReply(
      lastMessage.content
    );

    if (directReply) {
      return NextResponse.json({
        reply: directReply,
      });
    }

    // Check Groq API configuration

    const key = process.env.GROQ_API_KEY;

    if (!key) {
      return fail(
        "AI service is not configured.",
        503
      );
    }

    // Basic external API rate limitation

    const now = Date.now();

    recentRequests = recentRequests.filter(
      (time) => now - time < 60000
    );

    if (recentRequests.length >= 12) {
      return fail(
        "Please wait a minute and try again.",
        429
      );
    }

    recentRequests.push(now);

    // Generate a live AI response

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

              content:
                ASSISTANT_INSTRUCTIONS +
                "\n\n" +
                RESPONSE_RULES,
            },

            ...messages.slice(-8),
          ],

          temperature: 0.3,
          reasoning_effort: "low",
          max_completion_tokens: 800,
        }),

        cache: "no-store",

        signal: AbortSignal.timeout(20000),
      }
    );

    // Handle provider errors

    if (!response.ok) {
      console.error(
        "Groq request failed:",
        response.status
      );

      return fail(
        "AI service is temporarily unavailable.",
        response.status === 429 ? 429 : 502
      );
    }

    const data = await response.json();

    const reply =
      data?.choices?.[0]?.message?.content;

    if (
      typeof reply !== "string" ||
      !reply.trim()
    ) {
      return fail(
        "AI did not return an answer.",
        502
      );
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

    return fail(
      "Unable to answer right now.",
      500
    );
  }
}