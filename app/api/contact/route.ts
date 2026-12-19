
import { NextResponse } from "next/server";

// ========================================
// API CONFIGURATION
// ========================================

export const runtime = "nodejs";
export const maxDuration = 30;

const SITE_NAME = "connectWithManali()";
const TO_EMAIL = "manaligandhiuae@gmail.com";

const MAX_REQUEST_BYTES = 12000;

const RATE_LIMIT_WINDOW = 60_000;
const VISITOR_RATE_LIMIT = 3;
const GLOBAL_RATE_LIMIT = 5;

// ========================================
// TYPES
// ========================================

type RequestEntry = {
  ip: string;
  time: number;
};

let recentRequests: RequestEntry[] = [];

// ========================================
// RESPONSE HELPERS
// ========================================

function jsonResponse(
  data: Record<string, unknown>,
  status = 200
) {
  return NextResponse.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store",
      ...(status === 429
        ? { "Retry-After": "60" }
        : {}),
    },
  });
}

function fail(error: string, status: number) {
  return jsonResponse(
    {
      success: false,
      error,
    },
    status
  );
}

// ========================================
// REQUEST SIZE PROTECTION
// ========================================

async function readRequestBody(
  request: Request
): Promise<string | null> {
  if (!request.body) {
    return "";
  }

  const reader = request.body.getReader();

  const decoder = new TextDecoder("utf-8", {
    fatal: true,
  });

  let size = 0;
  let raw = "";

  try {
    while (true) {
      const { done, value } = await reader.read();

      if (done) {
        break;
      }

      size += value.byteLength;

      if (size > MAX_REQUEST_BYTES) {
        await reader.cancel().catch(() => {});
        return null;
      }

      raw += decoder.decode(value, {
        stream: true,
      });
    }

    raw += decoder.decode();

    return raw;
  } finally {
    reader.releaseLock();
  }
}

// ========================================
// INPUT VALIDATION HELPERS
// ========================================

function getString(value: unknown): string {
  return typeof value === "string"
    ? value.trim()
    : "";
}

function hasControlCharacters(
  value: string,
  allowMultiline = false
): boolean {
  return Array.from(value).some((character) => {
    const code = character.charCodeAt(0);

    if (
      allowMultiline &&
      (code === 9 || code === 10 || code === 13)
    ) {
      return false;
    }

    return code < 32 || code === 127;
  });
}

function isValidEmail(email: string): boolean {
  return (
    email.length <= 254 &&
    !hasControlCharacters(email) &&
    /^[^\s@<>(),;:]+@[^\s@<>(),;:]+\.[^\s@<>(),;:]+$/.test(
      email
    )
  );
}

// ========================================
// RATE LIMITING
// ========================================

function getVisitorIP(request: Request): string {
  return (
    request.headers
      .get("x-vercel-forwarded-for")
      ?.split(",")[0]
      ?.trim() || "unknown"
  );
}

function allowRequest(ip: string): boolean {
  const now = Date.now();

  recentRequests = recentRequests.filter(
    (entry) => now - entry.time < RATE_LIMIT_WINDOW
  );

  const visitorRequests = recentRequests.filter(
    (entry) => entry.ip === ip
  ).length;

  if (
    visitorRequests >= VISITOR_RATE_LIMIT ||
    recentRequests.length >= GLOBAL_RATE_LIMIT
  ) {
    return false;
  }

  recentRequests.push({
    ip,
    time: now,
  });

  return true;
}

// ========================================
// CONTACT ENQUIRY API
// ========================================

export async function POST(request: Request) {
  try {
    // ========================================
    // CROSS-SITE BROWSER REQUEST PROTECTION
    // ========================================

    if (
      request.headers.get("sec-fetch-site") ===
      "cross-site"
    ) {
      return fail("Request not allowed.", 403);
    }

    // ========================================
    // VALIDATE REQUEST FORMAT
    // ========================================

    const contentType = request.headers
      .get("content-type")
      ?.split(";")[0]
      ?.trim()
      .toLowerCase();

    if (contentType !== "application/json") {
      return fail("Expected JSON.", 415);
    }

    const contentLength = Number(
      request.headers.get("content-length") ?? 0
    );

    if (contentLength > MAX_REQUEST_BYTES) {
      return fail("Request is too large.", 413);
    }

    let raw: string | null;

    try {
      raw = await readRequestBody(request);
    } catch {
      return fail("Invalid request body.", 400);
    }

    if (raw === null) {
      return fail("Request is too large.", 413);
    }

    // ========================================
    // PARSE JSON SAFELY
    // ========================================

    let body: unknown;

    try {
      body = JSON.parse(raw);
    } catch {
      return fail("Invalid request.", 400);
    }

    if (
      !body ||
      typeof body !== "object" ||
      Array.isArray(body)
    ) {
      return fail("Invalid request.", 400);
    }

    const fields = body as Record<string, unknown>;

    // ========================================
    // EXTRACT CONTACT INFORMATION
    // ========================================

    const name = getString(fields.name);
    const email = getString(fields.email);
    const company = getString(fields.company);
    const message = getString(fields.message);

    // ========================================
    // VALIDATE CONTACT INFORMATION
    // ========================================

    if (
      !name ||
      name.length > 100 ||
      hasControlCharacters(name) ||

      !email ||
      !isValidEmail(email) ||

      company.length > 150 ||
      hasControlCharacters(company) ||

      !message ||
      message.length > 2000 ||
      hasControlCharacters(message, true)
    ) {
      return fail(
        "Please enter valid contact details and a message.",
        400
      );
    }

    // ========================================
    // CHECK EMAIL SERVICE CONFIGURATION
    // ========================================

    const key = process.env.RESEND_API_KEY;

    if (!key) {
      console.error("Contact email service is not configured.");

      return fail(
        "Contact service is temporarily unavailable.",
        503
      );
    }

    // ========================================
    // APPLY RATE LIMITING
    // ========================================

    const ip = getVisitorIP(request);

    if (!allowRequest(ip)) {
      return fail(
        "Too many requests. Please wait a minute and try again.",
        429
      );
    }

    // ========================================
    // SEND PROFESSIONAL ENQUIRY
    // ========================================

    const response = await fetch(
      "https://api.resend.com/emails",
      {
        method: "POST",

        headers: {
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          from:
            process.env.RESEND_FROM ||
            `"${SITE_NAME}" <onboarding@resend.dev>`,

          to: [TO_EMAIL],

          reply_to: email,

          subject: `New career enquiry | ${SITE_NAME}`,

          text: [
            SITE_NAME,
            "Explore. Interact. Connect.",

            "",

            "New portfolio enquiry",

            "",

            `Name: ${name}`,
            `Email: ${email}`,
            `Company: ${company || "Not provided"}`,

            "",

            "Message:",
            message,

            "",

            "Reply to this email to contact the visitor.",
          ].join("\n"),
        }),

        cache: "no-store",

        signal: AbortSignal.timeout(20000),
      }
    );

    // ========================================
    // HANDLE EMAIL PROVIDER ERRORS
    // ========================================

    if (!response.ok) {
      console.error(
        "Resend request failed:",
        response.status
      );

      return fail(
        "Email service could not send the message.",
        502
      );
    }

    const data = await response.json();

    // Confirm that Resend accepted the request.

    if (
      typeof data?.id !== "string" ||
      !data.id
    ) {
      return fail(
        "Email service did not confirm the request.",
        502
      );
    }

    // ========================================
    // SUCCESSFUL SUBMISSION
    // ========================================

    return jsonResponse({
      success: true,
    });

  } catch (error) {
    console.error(
      "Contact error:",
      error instanceof Error
        ? error.name
        : "Unknown"
    );

    return fail(
      "Unable to send the message right now.",
      500
    );
  }
}
