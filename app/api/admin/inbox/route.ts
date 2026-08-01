import { NextRequest, NextResponse } from "next/server";
import { listInboxMessages } from "@/features/inbox";
import type { InboxMessage } from "@/models/types";
import { withErrorHandling } from "@/lib/api/with-error-handling";

async function handleGet(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status") as InboxMessage["status"] | null;
  const reason = searchParams.get("reason") as InboxMessage["reason"] | null;

  const items = await listInboxMessages({
    status: status ?? undefined,
    reason: reason ?? undefined,
  });

  return NextResponse.json({ items });
}

export const GET = withErrorHandling(handleGet);
