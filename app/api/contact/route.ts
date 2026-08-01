import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { contactFormSchema } from "@/lib/validation/contact";
import { isHoneypotTripped } from "@/lib/security/honeypot";
import { rateLimit } from "@/lib/security/rateLimit";
import { createInboxMessage, recordEmailDeliveryResult } from "@/features/inbox";
import { sendContactNotification } from "@/lib/email";

export async function POST(request: NextRequest) {
  const requestHeaders = await headers();
  const ip = requestHeaders.get("x-forwarded-for") ?? "unknown";

  const limit = rateLimit(`contact:${ip}`, { limit: 5, windowMs: 15 * 60 * 1000 });
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many submissions. Please try again later." },
      { status: 429 }
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    // Surface the specific field problem (e.g. "Message is too short")
    // rather than a generic message — CLAUDE.md §13 requires error
    // messages connected to the input that caused them.
    const firstIssue = parsed.error.issues[0]?.message ?? "Please check the form and try again.";
    return NextResponse.json({ error: firstIssue }, { status: 400 });
  }

  if (isHoneypotTripped(parsed.data.website_url)) {
    // Pretend success so the bot doesn't learn the honeypot was tripped.
    return NextResponse.json({ success: true });
  }

  // Save first — an SMTP outage must never lose a valid inquiry
  // (CLAUDE.md §8.10). A database failure, unlike an SMTP failure, means
  // the inquiry genuinely cannot be recorded, so it's reported as an error
  // rather than a false success.
  try {
    const message = await createInboxMessage({
      name: parsed.data.name,
      email: parsed.data.email,
      organization: parsed.data.organization || undefined,
      reason: parsed.data.reason,
      message: parsed.data.message,
    });

    const deliveryResult = await sendContactNotification(message);
    await recordEmailDeliveryResult(message._id, deliveryResult.delivered, deliveryResult.error);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[contact] failed to persist inquiry:", error);
    return NextResponse.json(
      { error: "We couldn't save your message right now. Please try again shortly." },
      { status: 503 }
    );
  }
}
