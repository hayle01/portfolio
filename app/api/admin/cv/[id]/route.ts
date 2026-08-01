import { NextRequest, NextResponse } from "next/server";
import { deleteCvVersion } from "@/features/cv";
import { deleteAsset } from "@/lib/storage/cloudinary";
import { collections } from "@/lib/db/collections";
import { ObjectId } from "mongodb";
import { requireSession } from "@/lib/auth/dal";
import { logActivity } from "@/lib/activity";
import { withErrorHandling } from "@/lib/api/with-error-handling";

async function handleDelete(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const session = await requireSession().catch(() => null);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const col = await collections.cvVersions();
  const doc = await col.findOne({ _id: new ObjectId(id) });
  if (!doc) return NextResponse.json({ error: "Not found" }, { status: 404 });

  await deleteAsset(doc.storageKey, "raw").catch(() => null);
  await deleteCvVersion(id);

  await logActivity({
    actor: session.email as string,
    action: "delete",
    entityType: "cv-version",
    entityId: id,
  });

  return NextResponse.json({ success: true });
}

export const DELETE = withErrorHandling(handleDelete);
