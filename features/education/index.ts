import "server-only";

import { collections } from "@/lib/db/collections";
import { createCrud } from "@/lib/db/crud";
import type { Education } from "@/models/types";

export const educationCrud = createCrud<Omit<Education, "_id">>(collections.education);

export async function listPublishedEducation() {
  return educationCrud.list({ isPublished: true } as never);
}
