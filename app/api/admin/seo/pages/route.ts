import { NextRequest, NextResponse } from "next/server";
import { listPageSeo, upsertPageSeo } from "@/features/seo";
import { pageSeoSchema } from "@/lib/validation/seo";
import { requireSession } from "@/lib/auth/dal";
import { logActivity } from "@/lib/activity";
import { withErrorHandling } from "@/lib/api/with-error-handling";

async function handleGet() {
  const items = await listPageSeo();
  return NextResponse.json({ items });
}

async function handlePut(request: NextRequest) {
  const session = await requireSession().catch(() => null);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json().catch(() => null);
  const parsed = pageSeoSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const updated = await upsertPageSeo(parsed.data);
  await logActivity({
    actor: session.email as string,
    action: "update",
    entityType: "page-seo",
    entityId: parsed.data.path,
  });

  return NextResponse.json({ item: updated });
}

export const GET = withErrorHandling(handleGet);
export const PUT = withErrorHandling(handlePut);
