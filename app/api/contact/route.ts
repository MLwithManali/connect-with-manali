import { NextResponse } from "next/server";

// Website brand identity

const SITE_NAME = "connectWithManali()";

const TO_EMAIL = "manaligandhiuae@gmail.com";

let recentRequests: number[] = [];

// Return a consistent error response

function fail(error: string, status: number) {
  return NextResponse.json(
    { success: false, error },
    { status }
  );
}

// Contact enquiry API

export async function POST(request: Request) {

  const key = process.env.RESEND_API_KEY;

  if (!key) {
    return fail(
      "Email service is not configured.",
      503
    );
  }

  try {

    // Validate request format

    if (
      !request.headers
        .get("content-type")
        ?.includes("application/json")
    ) {
      return fail("Expected JSON.", 415);
    }

    const raw = await request.text();

    if (raw.length > 12000) {
      return fail(
        "Request is too large.",
        413
      );
    }

    let body;

    try {
      body = JSON.parse(raw);
    } catch {
      return fail(
        "Invalid request.",
        400
      );
    }

    // Extract contact information

    const name =
      typeof body?.name === "string"
        ? body.name.trim()
        : "";

    const email =
      typeof body?.email === "string"
        ? body.email.trim()
        : "";

    const company =
      typeof body?.company === "string"
        ? body.company.trim()
        : "";

    const message =
      typeof body?.message === "string"
        ? body.message.trim()
        : "";

    // Validate contact information

    if (
      !name ||
      name.length > 100 ||
      !email ||
      email.length > 254 ||
      !/^[^\s@<>(),;:]+@[^\s@<>(),;:]+\.[^\s@<>(),;:]+$/.test(email) ||
      company.length > 150 ||
      !message ||
      message.length > 2000
    ) {
      return fail(
        "Please enter valid contact details and a message.",
        400
      );
    }

    // Basic rate limiting

    const now = Date.now();

    recentRequests = recentRequests.filter(
      (time) => now - time < 60000
    );

    if (recentRequests.length >= 5) {
      return fail(
        "Please wait a minute and try again.",
        429
      );
    }

    recentRequests.push(now);

    // Send recruiter enquiry through Resend

    const response = await fetch(
      "https://api.resend.com/emails",
      {
        method: "POST",

        headers: {
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/json",
        },

        body: JSON.stringify({

          // Email sender

          from:
            process.env.RESEND_FROM ||
            `"${SITE_NAME}" <onboarding@resend.dev>`,

          // Your professional email

          to: [TO_EMAIL],

          // Reply directly to the recruiter

          reply_to: email,

          // New branded email subject

          subject:
            `New career enquiry | ${SITE_NAME}`,

          // Email content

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

    // Handle email provider errors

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

    // Confirm that Resend accepted the request

    if (
      typeof data?.id !== "string" ||
      !data.id
    ) {
      return fail(
        "Email service did not confirm the request.",
        502
      );
    }

    // Successful submission

    return NextResponse.json({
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