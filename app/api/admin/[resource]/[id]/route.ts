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
  { params }: { params: Promise<{ resource: string; id: string }> }
) {
  const { resource, id } = await params;
  if (!isAdminResource(resource)) {
    return NextResponse.json({ error: "Unknown resource" }, { status: 404 });
  }

  const item = await adminResources[resource].crud.getById(id);
  if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ item });
}

async function handlePatch(
  request: NextRequest,
  { params }: { params: Promise<{ resource: string; id: string }> }
) {
  const { resource, id } = await params;
  if (!isAdminResource(resource)) {
    return NextResponse.json({ error: "Unknown resource" }, { status: 404 });
  }

  const session = await requireSession().catch(() => null);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { crud, schema, entityType } = adminResources[resource];
  const body = await request.json().catch(() => null);
  const parsed = schema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  if (
    schema === recommendationSchema &&
    (parsed.data as Partial<z.infer<typeof recommendationSchema>>).isPublished &&
    !(parsed.data as Partial<z.infer<typeof recommendationSchema>>).consentConfirmed
  ) {
    return NextResponse.json(
      { error: "Cannot publish a recommendation without confirmed consent." },
      { status: 400 }
    );
  }

  if (schema === postSchema && (parsed.data as Partial<z.infer<typeof postSchema>>).slug) {
    const slugError = await validatePostSlug(
      postSchema,
      parsed.data as z.infer<typeof postSchema>,
      id
    );
    if (slugError) return NextResponse.json({ error: slugError }, { status: 400 });
  }

  const updated = await crud.update(id, parsed.data as never);
  if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });

  await logActivity({
    actor: session.email as string,
    action: "update",
    entityType,
    entityId: id,
  });

  return NextResponse.json({ item: updated });
}

async function handleDelete(
  _request: NextRequest,
  { params }: { params: Promise<{ resource: string; id: string }> }
) {
  const { resource, id } = await params;
  if (!isAdminResource(resource)) {
    return NextResponse.json({ error: "Unknown resource" }, { status: 404 });
  }

  const session = await requireSession().catch(() => null);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { crud, entityType } = adminResources[resource];
  const deleted = await crud.remove(id);
  if (!deleted) return NextResponse.json({ error: "Not found" }, { status: 404 });

  await logActivity({
    actor: session.email as string,
    action: "delete",
    entityType,
    entityId: id,
  });

  return NextResponse.json({ success: true });
}

export const GET = withErrorHandling(handleGet);
export const PATCH = withErrorHandling(handlePatch);
export const DELETE = withErrorHandling(handleDelete);
