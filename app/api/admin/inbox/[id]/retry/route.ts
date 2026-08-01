import { NextRequest, NextResponse } from "next/server";
import { getInboxMessage, recordEmailDeliveryResult } from "@/features/inbox";
import { sendContactNotification } from "@/lib/email";
import { requireSession } from "@/lib/auth/dal";
import { logActivity } from "@/lib/activity";
import { withErrorHandling } from "@/lib/api/with-error-handling";

async function handlePost(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const session = await requireSession().catch(() => null);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const message = await getInboxMessage(id);
  if (!message) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const result = await sendContactNotification(message);
  await recordEmailDeliveryResult(id, result.delivered, result.error);
  await logActivity({
    actor: session.email as string,
    action: "retry-email",
    entityType: "inbox-message",
    entityId: id,
    metadata: { delivered: result.delivered },
  });

  return NextResponse.json({ delivered: result.delivered, error: result.error });
}

export const POST = withErrorHandling(handlePost);
