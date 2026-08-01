import "server-only";

import { collections } from "@/lib/db/collections";
import { createCrud } from "@/lib/db/crud";
import type { Certificate } from "@/models/types";

export const certificateCrud = createCrud<Omit<Certificate, "_id">>(collections.certificates);

export async function listPublishedCertificates() {
  return certificateCrud.list({ isPublished: true } as never);
}
