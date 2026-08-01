import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { adminResources, isAdminResource, validatePostSlug } from "@/lib/admin/resources";
import { postSchema } from "@/lib/validation/post";
import { recommendationSchema } from "@/lib/validation/recommendation";
import { requireSession } from "@/lib/auth/dal";
import { logActivity } from "@/lib/activity";
import { withErrorHandling } from "@/lib/api/with-error-handling";

async function handleGet(
  _request: NextRequest,
  { params }: { params: Promise<{ resource: string }> }
) {
  const { resource } = await params;
  if (!isAdminResource(resource)) {
    return NextResponse.json({ error: "Unknown resource" }, { status: 404 });
  }

  const { crud } = adminResources[resource];
  const items = await crud.list({});
  return NextResponse.json({ items });
}

async function handlePost(
  request: NextRequest,
  { params }: { params: Promise<{ resource: string }> }
) {
  const { resource } = await params;
  if (!isAdminResource(resource)) {
    return NextResponse.json({ error: "Unknown resource" }, { status: 404 });
  }

  const session = await requireSession().catch(() => null);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { crud, schema, entityType } = adminResources[resource];
  const body = await request.json().catch(() => null);

  if (body && typeof body === "object" && "order" in body) {
    const orderResult = z.array(z.string()).safeParse((body as { order: unknown }).order);
    if (!orderResult.success) {
      return NextResponse.json({ error: "Invalid order payload" }, { status: 400 });
    }
    await crud.reorder(orderResult.data);
    await logActivity({
      actor: session.email as string,
      action: "reorder",
      entityType,
    });
    return NextResponse.json({ success: true });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  if (
    schema === recommendationSchema &&
    (parsed.data as z.infer<typeof recommendationSchema>).isPublished &&
    !(parsed.data as z.infer<typeof recommendationSchema>).consentConfirmed
  ) {
    return NextResponse.json(
      { error: "Cannot publish a recommendation without confirmed consent." },
      { status: 400 }
    );
  }

  if (schema === postSchema) {
    const slugError = await validatePostSlug(postSchema, parsed.data as z.infer<typeof postSchema>);
    if (slugError) return NextResponse.json({ error: slugError }, { status: 400 });
  }

  const created = (await crud.create(parsed.data as never)) as { _id: string };
  await logActivity({
    actor: session.email as string,
    action: "create",
    entityType,
    entityId: created._id,
  });

  return NextResponse.json({ item: created }, { status: 201 });
}

export const GET = withErrorHandling(handleGet);
export const POST = withErrorHandling(handlePost);
