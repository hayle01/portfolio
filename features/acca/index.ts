import "server-only";

import { collections } from "@/lib/db/collections";
import { createCrud } from "@/lib/db/crud";
import type { AccaExam } from "@/models/types";

export const accaExamCrud = createCrud<Omit<AccaExam, "_id">>(collections.accaExams);

// Sorted by journeyOrder, not a hardcoded exam count — the ACCA section
// must adapt to however many entries the admin has published.
export async function listPublishedAccaExams() {
  const col = await collections.accaExams();
  const docs = await col.find({ isPublished: true }).sort({ journeyOrder: 1 }).toArray();
  return docs.map((doc) => {
    const { _id, ...rest } = doc;
    return { _id: _id.toString(), ...rest };
  });
}

export async function getCurrentAccaExam() {
  const exams = await listPublishedAccaExams();
  return (
    exams.find((exam) => exam.status === "in-progress") ??
    exams.find((exam) => exam.status === "awaiting-result") ??
    null
  );
}
