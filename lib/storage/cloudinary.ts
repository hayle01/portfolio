import "server-only";

import { v2 as cloudinary } from "cloudinary";
import { env } from "@/lib/env";

let configured = false;

// Configured lazily on first use (upload routes are admin-only, but this
// keeps the module import side-effect-free and consistent with lib/db and
// lib/email).
function ensureConfigured() {
  if (configured) return;
  cloudinary.config({
    cloud_name: env.CLOUDINARY_CLOUD_NAME,
    api_key: env.CLOUDINARY_API_KEY,
    api_secret: env.CLOUDINARY_API_SECRET,
    secure: true,
  });
  configured = true;
}

export type UploadFolder =
  | "cv"
  | "certificates"
  | "insights-covers"
  | "recommendations";

export interface UploadResult {
  publicId: string;
  url: string;
  bytes: number;
  format: string;
}

// Accepts a Buffer (route handlers read the incoming File into one) rather
// than a browser File object — uploads always go through an authenticated
// admin API route, never directly from the browser to Cloudinary, so the
// API secret is never exposed client-side.
export async function uploadBuffer(
  buffer: Buffer,
  folder: UploadFolder,
  options: { resourceType?: "image" | "raw"; filename?: string } = {}
): Promise<UploadResult> {
  ensureConfigured();
  const { resourceType = "image", filename } = options;

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: `warsame-portfolio/${folder}`,
        resource_type: resourceType,
        filename_override: filename,
        use_filename: Boolean(filename),
        unique_filename: true,
      },
      (error, result) => {
        if (error || !result) {
          reject(error ?? new Error("Cloudinary upload returned no result"));
          return;
        }
        resolve({
          publicId: result.public_id,
          url: result.secure_url,
          bytes: result.bytes,
          format: result.format,
        });
      }
    );
    uploadStream.end(buffer);
  });
}

export async function deleteAsset(
  publicId: string,
  resourceType: "image" | "raw" = "image"
): Promise<void> {
  ensureConfigured();
  await cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
}

export function getAttachmentUrl(publicId: string, resourceType: "image" | "raw" = "raw"): string {
  ensureConfigured();
  return cloudinary.url(publicId, {
    resource_type: resourceType,
    secure: true,
    flags: "attachment",
  });
}
