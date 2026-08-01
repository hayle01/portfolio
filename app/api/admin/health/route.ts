import { NextResponse } from "next/server";
import { runHealthChecks, listRecentHealthEvents } from "@/features/health";

export async function GET() {
  const results = await runHealthChecks().catch(() => null);
  const recent = await listRecentHealthEvents();
  return NextResponse.json({ results, recent });
}
