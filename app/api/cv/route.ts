import { NextResponse } from "next/server";
import { getActiveCvVersion, incrementDownloadCount } from "@/features/cv";
import { getAttachmentUrl } from "@/lib/storage/cloudinary";

export async function GET(request: Request) {
  const active = await getActiveCvVersion().catch(() => null);

  if (!active) {
    return NextResponse.redirect(new URL("/cv", request.url));
  }

  await incrementDownloadCount(active._id).catch(() => null);

  const url = getAttachmentUrl(active.storageKey, "raw");
  return NextResponse.redirect(url);
}
