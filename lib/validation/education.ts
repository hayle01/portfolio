import { z } from "zod";

export const educationSchema = z.object({
  title: z.string().trim().min(1).max(200),
  institution: z.string().trim().min(1).max(200),
  startDate: z.coerce.date(),
  endDate: z.coerce.date().optional(),
  status: z.string().trim().min(1).max(120),
  description: z.string().trim().max(2000).optional(),
  displayOrder: z.coerce.number().int().min(0).default(0),
  isPublished: z.boolean().default(false),
});

export type EducationInput = z.infer<typeof educationSchema>;
