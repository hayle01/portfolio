import { NextRequest, NextResponse } from "next/server";
import { getProfile, upsertProfile } from "@/features/profile";
import { profileSchema } from "@/lib/validation/profile";
import { requireSession } from "@/lib/auth/dal";
import { logActivity } from "@/lib/activity";
import { withErrorHandling } from "@/lib/api/with-error-handling";

async function handleGet() {
  const profile = await getProfile();
  return NextResponse.json({ item: profile });
}

async function handlePut(request: NextRequest) {
  const session = await requireSession().catch(() => null);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json().catch(() => null);
  const parsed = profileSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const updated = await upsertProfile(parsed.data);
  await logActivity({ actor: session.email as string, action: "update", entityType: "profile" });

  return NextResponse.json({ item: updated });
}

export const GET = withErrorHandling(handleGet);
export const PUT = withErrorHandling(handlePut);
