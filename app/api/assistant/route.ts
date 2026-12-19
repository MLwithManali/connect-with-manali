import { NextResponse } from "next/server";

import {
  ASSISTANT_INSTRUCTIONS,
} from "@/lib/portfolio-knowledge";

// Approved public professional information

const PUBLIC_CONTACTS = {
  email: "manaligandhiuae@gmail.com",

  linkedin:
    "https://www.linkedin.com/in/manali-gandhi-44b465384/",

  github:
    "https://github.com/MLwithManali",
} as const;

// Fixed CV response

const CONTACT_CV_REPLY =
  "Manali's professional contact details are available in her CV. " +
  "Please use the Download CV button to access them.";

// ========================================
// DIRECT CONTACT RESPONSES
// ========================================

function getDirectContactReply(
  question: string
): string | null {
  const q = question
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, " ")
    .trim();

  // Phone, mobile and WhatsApp requests

  const phoneRequest =
    /\b(?:phone|mobile|telephone|cell(?:\s*phone)?|whats\s*app|contact)\s*[- ]?\s*(?:number|num|no\.?|#)(?!\w)/.test(
      q
    ) ||
    /\b(?:her|manali(?:'s)?|your)\s+(?:number|phone|mobile|telephone|whats\s*app)\b/.test(
      q
    ) ||
    /\b(?:phone|mobile|telephone|whats\s*app)\b.*\b(?:manali|her|hers)\b/.test(
      q
    ) ||
    /\b(?:manali|her|hers)\b.*\b(?:phone|mobile|telephone|whats\s*app)\b/.test(
      q
    ) ||
    /\b(?:can i|may i|how (?:can|do) i|how to)\s+call\b/.test(
      q
    ) ||
    /^(?:phone|mobile|telephone|whats\s*app|number|contact no)[.!?]?\s*$/.test(
      q
    );

  // General contact details

  const generalContactRequest =
    /\bcontact\s*[- ]?\s*(?:details?|information|info|options?)\b/.test(
      q
    ) ||
    /\b(?:how|where)\b.*\b(?:contact|reach|get in touch|connect with)\b/.test(
      q
    ) ||
    /\b(?:contact|reach|get in touch with|connect with)\s+(?:manali(?: gandhi)?|her|you)\b/.test(
      q
    ) ||
    /\b(?:manali(?:'s)?|her|your)\s+contact\b/.test(
      q
    ) ||
    /^contact[.!?]?\s*$/.test(q);

  // Return ONLY the CV-related answer.

  if (
    phoneRequest ||
    generalContactRequest
  ) {
    return CONTACT_CV_REPLY;
  }

  // ========================================
  // INDIVIDUAL PROFESSIONAL EMAIL REQUESTS
  // ========================================

  const emailRequest =
    /\b(?:e-?mail|gmail)\s*(?:id|address)\b/.test(
      q
    ) ||
    /^(?:(?:her|manali's|your)\s+)?(?:e-?mail|gmail)[.!?]?\s*$/.test(
      q
    ) ||
    /\b(?:what|give|share|send|provide|show|know|tell|need|want)\b.*\b(?:e-?mail|gmail)\b/.test(
      q
    );

  if (emailRequest) {
    return (
      "Manali's professional email is " +
      PUBLIC_CONTACTS.email +
      "."
    );
  }

  // ========================================
  // INDIVIDUAL LINKEDIN REQUESTS
  // ========================================

  const linkedinRequest =
    /\blinked\s*in\s*(?:profile|id|link|url)\b/.test(
      q
    ) ||
    /^(?:(?:her|manali's|your)\s+)?linked\s*in[.!?]?\s*$/.test(
      q
    ) ||
    /\b(?:what|give|share|send|provide|show|know|tell|need|want)\b.*\blinked\s*in\b/.test(
      q
    );

  if (linkedinRequest) {
    return (
      "Connect professionally with Manali on LinkedIn:\n" +
      PUBLIC_CONTACTS.linkedin
    );
  }

  // ========================================
  // INDIVIDUAL GITHUB REQUESTS
  // ========================================

  const githubRequest =
    /\bgit\s*hub\s*(?:profile|id|link|url)\b/.test(
      q
    ) ||
    /^(?:(?:her|manali's|your)\s+)?git\s*hub[.!?]?\s*$/.test(
      q
    ) ||
    /\b(?:what|give|share|send|provide|show|know|tell|need|want)\b.*\bgit\s*hub\b/.test(
      q
    );

  if (githubRequest) {
    return (
      "Explore Manali's projects and code on GitHub:\n" +
      PUBLIC_CONTACTS.github
    );
  }

  return null;
}

// ========================================
// INTELLIGENT RESPONSE INSTRUCTIONS
// ========================================

const RESPONSE_RULES = `

Use verified portfolio facts first.

If information is incomplete, private or unavailable,
offer the closest relevant verified fact, portfolio
section or next action.

Do not invent information.


CONTACT PRIVACY — IMPORTANT

For general contact details, phone numbers, mobile
numbers, telephone numbers, WhatsApp numbers, and
questions about how to contact Manali, answer only:

${CONTACT_CV_REPLY}

Do not add phone numbers, email addresses, LinkedIn,
GitHub, personal information or other alternatives
to that general contact reply.

If the visitor explicitly requests only a public
professional email address, LinkedIn profile or
GitHub profile, these approved values may be shared:

Email: ${PUBLIC_CONTACTS.email}

LinkedIn: ${PUBLIC_CONTACTS.linkedin}

GitHub: ${PUBLIC_CONTACTS.github}

Never disclose private phone or WhatsApp numbers,
home addresses, family details, immigration information
or credentials.

For hiring or collaboration enquiries unrelated
to a request for contact details, suggest
Send a message.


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

Suggest the relevant section when helpful.

If asked for a project demonstration, share documented
project details and the verified GitHub profile.

If asked about qualifications, provide education details
and suggest Download CV.

If asked about career opportunities, provide verified
experience and suggest Send a message.

Do not claim that any job, interview, project completion
or commitment has been confirmed without evidence.

For unrelated questions, politely redirect to Manali's
professional portfolio.

Answer in friendly, concise professional English.

Use plain text and short paragraphs,
not Markdown or HTML.

Show approved public URLs in full.

`;

// ========================================
// MESSAGE TYPES AND API CONFIGURATION
// ========================================

type Message = {
  role: "user" | "assistant";
  content: string;
};

const MODEL = "openai/gpt-oss-20b";

let recentRequests: number[] = [];

function fail(
  error: string,
  status: number
) {
  return NextResponse.json(
    { error },
    { status }
  );
}

// ========================================
// MAIN ASSISTANT API
// ========================================

export async function POST(
  request: Request
) {
  try {
    // Validate request content type.

    if (
      !request.headers
        .get("content-type")
        ?.includes("application/json")
    ) {
      return fail(
        "Expected JSON.",
        415
      );
    }

    const raw = await request.text();

    if (raw.length > 24000) {
      return fail(
        "Request is too large.",
        413
      );
    }

    // Parse request body.

    let body;

    try {
      body = JSON.parse(raw);

    } catch {
      return fail(
        "Invalid request.",
        400
      );
    }

    // Validate conversation.

    if (
      !Array.isArray(body?.messages) ||
      body.messages.length < 1
    ) {
      return fail(
        "Invalid conversation.",
        400
      );
    }

    const messages: Message[] = [];

    // Keep the latest twelve messages.
    //
    // Do not reject the conversation simply
    // because the visitor has asked more questions.

    for (const item of body.messages.slice(-12)) {
      if (
        !item ||
        (
          item.role !== "user" &&
          item.role !== "assistant"
        ) ||
        typeof item.content !== "string" ||
        !item.content.trim() ||
        item.content.length > 6000
      ) {
        return fail(
          "Invalid message.",
          400
        );
      }

      messages.push({
        role: item.role,

        content:
          item.content
            .trim()
            .slice(0, 1500),
      });
    }

    const lastMessage =
      messages[messages.length - 1];

    if (lastMessage.role !== "user") {
      return fail(
        "Please enter a question.",
        400
      );
    }

    // ========================================
    // INSTANT CONTACT RESPONSES
    // ========================================

    // These responses do not require Groq,
    // an API key or an external model call.

    const directReply =
      getDirectContactReply(
        lastMessage.content
      );

    if (directReply) {
      return NextResponse.json({
        reply: directReply,
      });
    }

    // ========================================
    // GROQ API CONFIGURATION
    // ========================================

    const key =
      process.env.GROQ_API_KEY;

    if (!key) {
      return fail(
        "AI service is not configured.",
        503
      );
    }

    // Basic rate limit for external model requests.

    const now = Date.now();

    recentRequests =
      recentRequests.filter(
        (time) =>
          now - time < 60000
      );

    if (recentRequests.length >= 12) {
      return fail(
        "Please wait a minute and try again.",
        429
      );
    }

    recentRequests.push(now);

    // ========================================
    // GENERATE LIVE AI RESPONSE
    // ========================================

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",

        headers: {
          Authorization: `Bearer ${key}`,

          "Content-Type":
            "application/json",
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

        signal:
          AbortSignal.timeout(20000),
      }
    );

    // Handle provider errors.

    if (!response.ok) {
      console.error(
        "Groq request failed:",
        response.status
      );

      return fail(
        "AI service is temporarily unavailable.",
        response.status === 429
          ? 429
          : 502
      );
    }

    const data = await response.json();

    const reply =
      data?.choices?.[0]?.message?.content;

    // Validate generated response.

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