import { NextResponse } from "next/server";
import { Resend } from "resend";

const MAX_NAME_LEN = 80;
const MAX_SUBJECT_LEN = 120;
const MAX_MESSAGE_LEN = 2000;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX = 5;

const ipRequests = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip") || "unknown";
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          error:
            "Too many messages sent. Please wait a few minutes or email me directly.",
        },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    // Honeypot check: silently accept without sending
    const honeypot =
      typeof body.website === "string" ? body.website.trim() : "";
    if (honeypot.length > 0) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const subject = typeof body.subject === "string" ? body.subject.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    if (name.length > MAX_NAME_LEN) {
      return NextResponse.json(
        { error: `Name must be ${MAX_NAME_LEN} characters or fewer.` },
        { status: 400 }
      );
    }

    if (subject.length > MAX_SUBJECT_LEN) {
      return NextResponse.json(
        { error: `Subject must be ${MAX_SUBJECT_LEN} characters or fewer.` },
        { status: 400 }
      );
    }

    if (message.length > MAX_MESSAGE_LEN) {
      return NextResponse.json(
        { error: `Message must be ${MAX_MESSAGE_LEN} characters or fewer.` },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const recipient =
      process.env.CONTACT_EMAIL || "aniketbhoyar.tech@gmail.com";
    const fromAddress =
      process.env.RESEND_FROM || "Portfolio Contact <onboarding@resend.dev>";

    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "Contact form email delivery is not configured on this server yet. Please email me directly.",
          fallbackEmail: recipient,
        },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

    const { error } = await resend.emails.send({
      from: fromAddress,
      to: [recipient],
      replyTo: email,
      subject: `[Portfolio] ${subject} — ${name}`,
      html: `
        <div style="font-family: sans-serif; line-height: 1.6; color: #111111;">
          <h2 style="margin-bottom: 12px;">New Portfolio Message</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Subject:</strong> ${safeSubject}</p>
          <hr style="border: none; border-top: 1px solid #e5e5e5; margin: 16px 0;" />
          <p>${safeMessage}</p>
        </div>
      `,
    });

    if (error) {
      return NextResponse.json(
        {
          error: "Failed to send email. Please email me directly.",
          fallbackEmail: recipient,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Unable to process your request right now." },
      { status: 500 }
    );
  }
}
