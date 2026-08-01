import { z } from "zod";

export const certificateSchema = z.object({
  title: z.string().trim().min(1).max(200),
  issuer: z.string().trim().min(1).max(200),
  issueDate: z.coerce.date(),
  expirationDate: z.coerce.date().optional(),
  credentialId: z.string().trim().max(200).optional(),
  credentialUrl: z.string().trim().url().optional().or(z.literal("")),
  documentUrl: z.string().trim().url().optional().or(z.literal("")),
  description: z.string().trim().max(2000).optional(),
  isFeatured: z.boolean().default(false),
  displayOrder: z.coerce.number().int().min(0).default(0),
  isPublished: z.boolean().default(false),
});

export type CertificateInput = z.infer<typeof certificateSchema>;
