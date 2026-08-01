import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getInboxMessage, updateInboxMessage, deleteInboxMessage } from "@/features/inbox";
import { requireSession } from "@/lib/auth/dal";
import { logActivity } from "@/lib/activity";
import { withErrorHandling } from "@/lib/api/with-error-handling";

const patchSchema = z.object({
  status: z.enum(["unread", "read", "archived"]).optional(),
  internalNotes: z.string().trim().max(4000).optional(),
});

async function handleGet(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const item = await getInboxMessage(id);
  if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ item });
}

async function handlePatch(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const session = await requireSession().catch(() => null);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json().catch(() => null);
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const updated = await updateInboxMessage(id, parsed.data);
  if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });

  await logActivity({
    actor: session.email as string,
    action: "update",
    entityType: "inbox-message",
    entityId: id,
  });

  return NextResponse.json({ item: updated });
}

async function handleDelete(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const session = await requireSession().catch(() => null);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const deleted = await deleteInboxMessage(id);
  if (!deleted) return NextResponse.json({ error: "Not found" }, { status: 404 });

  await logActivity({
    actor: session.email as string,
    action: "delete",
    entityType: "inbox-message",
    entityId: id,
  });

  return NextResponse.json({ success: true });
}

export const GET = withErrorHandling(handleGet);
export const PATCH = withErrorHandling(handlePatch);
export const DELETE = withErrorHandling(handleDelete);
