import { NextRequest, NextResponse } from "next/server";
import { setActiveCvVersion } from "@/features/cv";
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

  await setActiveCvVersion(id);
  await logActivity({
    actor: session.email as string,
    action: "activate",
    entityType: "cv-version",
    entityId: id,
  });

  return NextResponse.json({ success: true });
}

export const POST = withErrorHandling(handlePost);
