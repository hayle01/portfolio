import { z } from "zod";

export const profileSchema = z.object({
  name: z.string().trim().min(1).max(160),
  role: z.string().trim().min(1).max(200),
  location: z.string().trim().min(1).max(160),
  availability: z.string().trim().min(1).max(160),
  statement: z.string().trim().min(1).max(2000),
  capabilities: z
    .array(
      z.object({
        title: z.string().trim().min(1).max(160),
        description: z.string().trim().min(1).max(400),
      })
    )
    .default([]),
  email: z.string().trim().email().optional().or(z.literal("")),
  linkedin: z.string().trim().url().optional().or(z.literal("")),
});

export type ProfileInput = z.infer<typeof profileSchema>;
