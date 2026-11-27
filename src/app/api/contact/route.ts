import type { NextRequest } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string; // Honeypot field
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: NextRequest) {
  let body: ContactPayload;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  // Honeypot check: silently succeed for bots without forwarding
  if (body.website && body.website.trim().length > 0) {
    return Response.json({
      ok: true,
      mode: "filtered",
      message: "Message received.",
    });
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const subject = (body.subject ?? "").trim();
  const message = (body.message ?? "").trim();

  const fieldErrors: Record<string, string> = {};
  if (name.length < 2 || name.length > 100) {
    fieldErrors.name = "Please enter your name (2–100 characters).";
  }
  if (!EMAIL_PATTERN.test(email) || email.length > 160) {
    fieldErrors.email = "Please enter a valid email address.";
  }
  if (subject.length < 3 || subject.length > 150) {
    fieldErrors.subject = "Please enter a subject (3–150 characters).";
  }
  if (message.length < 10 || message.length > 3000) {
    fieldErrors.message = "Please enter a message (10–3000 characters).";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return Response.json(
      {
        ok: false,
        error: "Please fix the highlighted fields before submitting.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  // Option 1: Deliver via Resend API when configured
  const resendKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  if (resendKey && toEmail) {
    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from:
            process.env.CONTACT_FROM_EMAIL ||
            "Portfolio Contact <onboarding@resend.dev>",
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        }),
      });

      if (!resendRes.ok) {
        const errText = await resendRes.text();
        console.error("Resend delivery error:", errText);
        return Response.json(
          {
            ok: false,
            error:
              "Email provider could not deliver your message right now. Please try direct email.",
          },
          { status: 502 }
        );
      }

      return Response.json({
        ok: true,
        mode: "email",
        message: "Your message has been delivered! Thanks for reaching out.",
      });
    } catch {
      return Response.json(
        {
          ok: false,
          error:
            "Network error while contacting email service. Please try direct email.",
        },
        { status: 502 }
      );
    }
  }

  // Option 2: Forward to configurable webhook (Formspree, Make, Slack, etc.)
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const webhookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!webhookRes.ok) {
        return Response.json(
          {
            ok: false,
            error:
              "Webhook service returned an error. Please try emailing directly.",
          },
          { status: 502 }
        );
      }

      return Response.json({
        ok: true,
        mode: "webhook",
        message: "Your message has been submitted! Thanks for reaching out.",
      });
    } catch {
      return Response.json(
        {
          ok: false,
          error: "Could not reach the configured contact webhook.",
        },
        { status: 502 }
      );
    }
  }

  // Option 3: Validated local/preview mode when no external email provider env is set
  console.info("[Portfolio Contact Submission - Demo Mode]", {
    name,
    email,
    subject,
    receivedAt: new Date().toISOString(),
  });

  return Response.json({
    ok: true,
    mode: "demo",
    message:
      "Message validated and logged on the server (demo mode). Add RESEND_API_KEY + CONTACT_TO_EMAIL or CONTACT_WEBHOOK_URL in .env.local to forward live emails.",
  });
}
