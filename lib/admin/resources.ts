import "server-only";

import type { z } from "zod";
import { experienceCrud } from "@/features/experience";
import { educationCrud } from "@/features/education";
import { certificateCrud } from "@/features/certificates";
import { accaExamCrud } from "@/features/acca";
import { recommendationCrud } from "@/features/recommendations";
import { postCrud, isSlugTaken } from "@/features/insights";
import { experienceSchema } from "@/lib/validation/experience";
import { educationSchema } from "@/lib/validation/education";
import { certificateSchema } from "@/lib/validation/certificate";
import { accaExamSchema } from "@/lib/validation/accaExam";
import { recommendationSchema } from "@/lib/validation/recommendation";
import { postSchema } from "@/lib/validation/post";

export const adminResources = {
  experiences: { crud: experienceCrud, schema: experienceSchema, entityType: "experience" },
  education: { crud: educationCrud, schema: educationSchema, entityType: "education" },
  certificates: { crud: certificateCrud, schema: certificateSchema, entityType: "certificate" },
  "acca-exams": { crud: accaExamCrud, schema: accaExamSchema, entityType: "acca-exam" },
  recommendations: {
    crud: recommendationCrud,
    schema: recommendationSchema,
    entityType: "recommendation",
  },
  posts: { crud: postCrud, schema: postSchema, entityType: "post" },
} as const;

export type AdminResourceName = keyof typeof adminResources;

export function isAdminResource(value: string): value is AdminResourceName {
  return value in adminResources;
}

export async function validatePostSlug(
  schema: typeof postSchema,
  input: z.infer<typeof postSchema>,
  excludeId?: string
) {
  if (schema !== postSchema) return null;
  const taken = await isSlugTaken(input.slug, excludeId);
  return taken ? "That slug is already in use." : null;
}
