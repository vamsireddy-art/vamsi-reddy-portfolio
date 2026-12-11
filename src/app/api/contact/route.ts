import { NextResponse } from "next/server";
import { Resend } from "resend";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";
import { isValidEmail } from "@/lib/utils";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string; // Honeypot field for spam protection
  formLoadedAt?: number;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    // Honeypot check: silently reject bots
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json(
        { ok: false, message: "Spam submission rejected." },
        { status: 400 }
      );
    }

    // Basic timing check (rejects instant automated submissions < 1.5s)
    if (
      typeof body.formLoadedAt === "number" &&
      Date.now() - body.formLoadedAt < 1500
    ) {
      return NextResponse.json(
        { ok: false, message: "Please take a moment before submitting." },
        { status: 429 }
      );
    }

    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const subject = body.subject?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (name.length < 2 || name.length > 100) {
      return NextResponse.json(
        { ok: false, message: "Please enter your name (2–100 characters)." },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { ok: false, message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (subject.length < 3 || subject.length > 150) {
      return NextResponse.json(
        { ok: false, message: "Please enter a subject (3–150 characters)." },
        { status: 400 }
      );
    }

    if (message.length < 10 || message.length > 3000) {
      return NextResponse.json(
        { ok: false, message: "Please enter a message (10–3000 characters)." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          ok: false,
          code: "EMAIL_NOT_CONFIGURED",
          message:
            "Server email delivery is not configured (missing RESEND_API_KEY). Use the direct email button below to send via your mail app.",
        },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);
    const toEmail =
      process.env.CONTACT_TO_EMAIL || PORTFOLIO_CONFIG.personal.email;
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Subject: ${subject}`,
        "",
        "Message:",
        message,
      ].join("\n"),
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          message: "Unable to send email right now. Please use the direct email option.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Thank you! Your message has been sent successfully.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }
}
