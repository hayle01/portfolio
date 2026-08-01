import { z } from "zod";

export const accaExamStatusSchema = z.enum([
  "passed",
  "in-progress",
  "awaiting-result",
  "planned",
  "exempted",
  "not-started",
]);

export const accaExamSchema = z.object({
  title: z.string().trim().min(1).max(160),
  code: z.string().trim().min(1).max(20),
  legacyCode: z.string().trim().max(20).optional(),
  journeyOrder: z.coerce.number().int().min(1),
  stage: z.string().trim().min(1).max(120),
  status: accaExamStatusSchema,
  sittingDate: z.coerce.date().optional(),
  resultDate: z.coerce.date().optional(),
  // Never invent a score — this is only ever set by the admin, never
  // defaulted or derived.
  score: z.coerce.number().min(0).max(100).optional(),
  showScore: z.boolean().default(false),
  notes: z.string().trim().max(2000).optional(),
  isPublished: z.boolean().default(false),
  displayOrder: z.coerce.number().int().min(0).default(0),
});

export type AccaExamInput = z.infer<typeof accaExamSchema>;
