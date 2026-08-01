import "server-only";

import nodemailer from "nodemailer";
import { env } from "@/lib/env";
import type { InboxMessage } from "@/models/types";

let transporter: nodemailer.Transporter | null = null;

function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: env.SMTP_HOST,
      port: env.SMTP_PORT,
      secure: env.SMTP_SECURE,
      auth: { user: env.SMTP_USER, pass: env.SMTP_PASSWORD },
    });
  }
  return transporter;
}

export interface SendResult {
  delivered: boolean;
  error?: string;
}

// Never let an SMTP failure surface as an unhandled rejection — the
// contact-form flow always saves the inquiry first and calls this
// afterwards, so a failure here must return a result the caller can log
// and retry, not throw.
export async function sendContactNotification(message: InboxMessage): Promise<SendResult> {
  try {
    await getTransporter().sendMail({
      from: env.SMTP_FROM_EMAIL,
      to: env.SMTP_NOTIFICATION_EMAIL,
      replyTo: message.email,
      subject: `New inquiry: ${message.reason} — ${message.name}`,
      text: [
        `Name: ${message.name}`,
        `Email: ${message.email}`,
        message.organization ? `Organization: ${message.organization}` : null,
        `Reason: ${message.reason}`,
        "",
        message.message,
      ]
        .filter(Boolean)
        .join("\n"),
    });
    return { delivered: true };
  } catch (error) {
    return {
      delivered: false,
      error: error instanceof Error ? error.message : "Unknown SMTP error",
    };
  }
}
