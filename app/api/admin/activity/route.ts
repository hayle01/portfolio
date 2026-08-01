import { NextResponse } from "next/server";
import { listRecentActivity } from "@/lib/activity";
import { withErrorHandling } from "@/lib/api/with-error-handling";

async function handleGet() {
  const items = await listRecentActivity();
  return NextResponse.json({ items });
}

export const GET = withErrorHandling(handleGet);
