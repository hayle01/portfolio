import { NextRequest, NextResponse } from "next/server";
import { loginSchema } from "@/lib/validation/login";
import { login } from "@/lib/auth/login";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Enter a valid email and password." }, { status: 400 });
  }

  const result = await login(parsed.data.email, parsed.data.password);

  if (!result.success) {
    const status = result.error === "rate-limited" ? 429 : 401;
    const message =
      result.error === "rate-limited"
        ? "Too many attempts. Try again later."
        : "Invalid email or password.";
    return NextResponse.json({ error: message }, { status });
  }

  return NextResponse.json({ success: true });
}
