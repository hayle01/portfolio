import { z } from "zod";

export const cvUploadMetaSchema = z.object({
  label: z.string().trim().min(1).max(120),
  isPublic: z.boolean().default(true),
});

export type CvUploadMetaInput = z.infer<typeof cvUploadMetaSchema>;

export const MAX_CV_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10MB
export const CV_MIME_TYPE = "application/pdf" as const;
// %PDF- magic bytes — validate the actual file signature, not just the
// browser-reported MIME type, which a client can spoof.
export const PDF_MAGIC_BYTES = Buffer.from([0x25, 0x50, 0x44, 0x46, 0x2d]);
