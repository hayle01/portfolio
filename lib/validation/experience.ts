import { z } from "zod";

export const experienceSchema = z.object({
  role: z.string().trim().min(1).max(160),
  organization: z.string().trim().min(1).max(160),
  startDate: z.coerce.date(),
  endDate: z.coerce.date().optional(),
  isCurrent: z.boolean().default(false),
  location: z.string().trim().min(1).max(160),
  summary: z.string().trim().min(1).max(2000),
  responsibilities: z
    .array(
      z.object({
        theme: z.string().trim().min(1).max(160),
        detail: z.string().trim().min(1).max(2000),
      })
    )
    .default([]),
  skillTags: z.array(z.string().trim().min(1).max(60)).default([]),
  displayOrder: z.coerce.number().int().min(0).default(0),
  isPublished: z.boolean().default(false),
});

export type ExperienceInput = z.infer<typeof experienceSchema>;
