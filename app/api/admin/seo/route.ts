import { NextRequest, NextResponse } from "next/server";
import { getSeoSettings, upsertSeoSettings } from "@/features/seo";
import { seoSettingsSchema } from "@/lib/validation/seo";
import { requireSession } from "@/lib/auth/dal";
import { logActivity } from "@/lib/activity";
import { withErrorHandling } from "@/lib/api/with-error-handling";

async function handleGet() {
  const settings = await getSeoSettings();
  return NextResponse.json({ item: settings });
}

async function handlePut(request: NextRequest) {
  const session = await requireSession().catch(() => null);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json().catch(() => null);
  const parsed = seoSettingsSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const updated = await upsertSeoSettings(parsed.data);
  await logActivity({ actor: session.email as string, action: "update", entityType: "seo-settings" });

  return NextResponse.json({ item: updated });
}

export const GET = withErrorHandling(handleGet);
export const PUT = withErrorHandling(handlePut);
