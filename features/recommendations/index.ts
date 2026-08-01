import "server-only";

import { collections } from "@/lib/db/collections";
import { createCrud } from "@/lib/db/crud";
import type { Recommendation } from "@/models/types";

export const recommendationCrud = createCrud<Omit<Recommendation, "_id">>(
  collections.recommendations
);

// Consent is enforced again here, not just in the Zod schema, so a
// published-but-unconsented record (e.g. from a direct DB edit) can never
// leak onto the public site.
export async function listPublishedRecommendations() {
  return recommendationCrud.list({
    isPublished: true,
    consentConfirmed: true,
  } as never);
}
