import { NextRequest, NextResponse } from "next/server";
import { listCvVersions, createCvVersion } from "@/features/cv";
import { uploadBuffer } from "@/lib/storage/cloudinary";
import { cvUploadMetaSchema, MAX_CV_FILE_SIZE_BYTES, PDF_MAGIC_BYTES } from "@/lib/validation/cv";
import { requireSession } from "@/lib/auth/dal";
import { logActivity } from "@/lib/activity";
import { withErrorHandling } from "@/lib/api/with-error-handling";

async function handleGet() {
  const items = await listCvVersions();
  return NextResponse.json({ items });
}

async function handlePost(request: NextRequest) {
  const session = await requireSession().catch(() => null);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const formData = await request.formData().catch(() => null);
  const file = formData?.get("file");
  const label = formData?.get("label");
  const isPublicRaw = formData?.get("isPublic");

  const meta = cvUploadMetaSchema.safeParse({
    label,
    isPublic: isPublicRaw === "true" || isPublicRaw === null,
  });
  if (!meta.success || !(file instanceof File)) {
    return NextResponse.json({ error: "A label and a PDF file are required." }, { status: 400 });
  }

  if (file.type !== "application/pdf") {
    return NextResponse.json({ error: "Only PDF files are accepted." }, { status: 400 });
  }
  if (file.size > MAX_CV_FILE_SIZE_BYTES) {
    return NextResponse.json({ error: "File exceeds the 10MB limit." }, { status: 400 });
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  if (!buffer.subarray(0, 5).equals(PDF_MAGIC_BYTES)) {
    return NextResponse.json({ error: "File does not look like a valid PDF." }, { status: 400 });
  }

  const upload = await uploadBuffer(buffer, "cv", { resourceType: "raw", filename: file.name });

  const created = await createCvVersion({
    label: meta.data.label,
    storageKey: upload.publicId,
    originalFilename: file.name,
    mimeType: "application/pdf",
    fileSize: file.size,
    isPublic: meta.data.isPublic,
    uploadedBy: session.email as string,
  });

  await logActivity({
    actor: session.email as string,
    action: "upload",
    entityType: "cv-version",
    entityId: created._id,
  });

  return NextResponse.json({ item: created }, { status: 201 });
}

export const GET = withErrorHandling(handleGet);
export const POST = withErrorHandling(handlePost);
