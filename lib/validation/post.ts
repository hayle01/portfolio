import { z } from "zod";

export const postStatusSchema = z.enum(["draft", "scheduled", "published"]);

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const postSchema = z.object({
  title: z.string().trim().min(1).max(200),
  slug: z.string().trim().toLowerCase().regex(slugPattern, "Use lowercase letters, numbers, and hyphens only"),
  excerpt: z.string().trim().min(1).max(400),
  // HTML from the admin rich-text editor (Tiptap) — an empty editor still
  // serializes to "<p></p>", so validate on the stripped text length, not
  // the raw markup length.
  body: z
    .string()
    .trim()
    .refine((value) => value.replace(/<[^>]*>/g, "").trim().length > 0, {
      message: "Body cannot be empty",
    }),
  coverImageUrl: z.string().trim().url().optional().or(z.literal("")),
  category: z.string().trim().min(1).max(80),
  tags: z.array(z.string().trim().min(1).max(40)).default([]),
  author: z.string().trim().min(1).max(160),
  readTimeMinutes: z.coerce.number().int().min(1).max(120),
  status: postStatusSchema,
  publishedAt: z.coerce.date().optional(),
  seoTitle: z.string().trim().max(70).optional(),
  seoDescription: z.string().trim().max(160).optional(),
});

export type PostInput = z.infer<typeof postSchema>;
