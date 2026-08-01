import "server-only";

import { collections } from "@/lib/db/collections";
import { createCrud } from "@/lib/db/crud";
import type { Experience } from "@/models/types";

export const experienceCrud = createCrud<Omit<Experience, "_id">>(collections.experiences);

export async function listPublishedExperiences() {
  return experienceCrud.list({ isPublished: true } as never);
}
