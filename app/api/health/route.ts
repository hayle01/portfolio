import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

// Public, coarse-grained health probe (uptime monitors, load balancers).
// Deliberately returns no messages or stack traces — the detailed,
// authenticated view lives at /admin/health via /api/admin/health.
export async function GET() {
  try {
    const db = await getDb();
    await db.command({ ping: 1 });
    return NextResponse.json({ status: "healthy" });
  } catch {
    return NextResponse.json({ status: "degraded" }, { status: 503 });
  }
}
