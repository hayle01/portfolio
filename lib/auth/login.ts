import "server-only";

import bcrypt from "bcryptjs";
import { cookies, headers } from "next/headers";
import { env } from "@/lib/env";
import { rateLimit } from "@/lib/security/rateLimit";
import { createSessionToken, sessionCookieOptions } from "@/lib/auth/session";

export interface LoginResult {
  success: boolean;
  error?: "rate-limited" | "invalid-credentials";
}

export async function login(email: string, password: string): Promise<LoginResult> {
  const requestHeaders = await headers();
  const ip = requestHeaders.get("x-forwarded-for") ?? "unknown";

  const limit = rateLimit(`login:${ip}`, { limit: 5, windowMs: 15 * 60 * 1000 });
  if (!limit.allowed) {
    return { success: false, error: "rate-limited" };
  }

  const normalizedEmail = email.trim().toLowerCase();
  const isValidEmail = normalizedEmail === env.ADMIN_EMAIL.toLowerCase();
  const isValidPassword = isValidEmail
    ? await bcrypt.compare(password, env.ADMIN_PASSWORD_HASH)
    : false;

  if (!isValidEmail || !isValidPassword) {
    return { success: false, error: "invalid-credentials" };
  }

  const token = await createSessionToken({ email: normalizedEmail });
  const cookieStore = await cookies();
  cookieStore.set(sessionCookieOptions.name, token, sessionCookieOptions);

  return { success: true };
}

export async function logout(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(sessionCookieOptions.name);
}
