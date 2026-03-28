import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  try {
    const body = await request.json();
    const email = body?.email?.trim()?.toLowerCase();

    if (!email || !emailPattern.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    if (!resend) {
      return NextResponse.json(
        {
          error:
            "Waitlist email is not configured yet. Add RESEND_API_KEY to enable confirmations.",
        },
        { status: 500 },
      );
    }

    const from = process.env.RESEND_FROM_EMAIL || "Trackly <onboarding@resend.dev>";

    await resend.emails.send({
      from,
      to: email,
      subject: "You’re on the Trackly waitlist",
      html: `
        <div style="background:#f3f7f5;padding:32px;font-family:Arial,sans-serif;color:#111827">
          <div style="max-width:560px;margin:0 auto;border:1px solid rgba(16,185,129,0.14);border-radius:20px;padding:32px;background:#ffffff">
            <p style="margin:0 0 12px;font-size:12px;letter-spacing:0.24em;text-transform:uppercase;color:#10b981">Trackly</p>
            <h1 style="margin:0 0 16px;font-size:28px;line-height:1.2">You’re officially on the list.</h1>
            <p style="margin:0 0 16px;font-size:16px;line-height:1.7;color:#374151">
              Thanks for joining the Trackly waitlist. We’ll let you know as soon as early access opens.
            </p>
            <p style="margin:0 0 24px;font-size:16px;line-height:1.7;color:#374151">
              Early members will get first access to the cleanest way to track projects, deadlines, and client work.
            </p>
            <div style="display:inline-block;padding:12px 18px;border-radius:999px;background:#10b981;color:#ffffff;font-weight:600">
              All your projects. Zero chaos.
            </div>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Waitlist signup failed", error);

    return NextResponse.json(
      { error: "Something went wrong. Please try again in a moment." },
      { status: 500 },
    );
  }
}
