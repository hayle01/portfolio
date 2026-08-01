import { z } from "zod";

export const recommendationSchema = z.object({
  quotation: z.string().trim().min(1).max(2000),
  personName: z.string().trim().min(1).max(160),
  position: z.string().trim().min(1).max(160),
  organization: z.string().trim().min(1).max(160),
  relationship: z.string().trim().min(1).max(160),
  photoUrl: z.string().trim().url().optional().or(z.literal("")),
  // A recommendation must never be published without documented consent —
  // enforced again server-side in the mutation, not just here.
  consentConfirmed: z.boolean(),
  isFeatured: z.boolean().default(false),
  displayOrder: z.coerce.number().int().min(0).default(0),
  isPublished: z.boolean().default(false),
});

export type RecommendationInput = z.infer<typeof recommendationSchema>;
