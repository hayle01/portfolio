import "server-only";

import { collections } from "@/lib/db/collections";
import { createCrud } from "@/lib/db/crud";
import { serializeDoc } from "@/lib/db/serialize";
import type { Post } from "@/models/types";

export const postCrud = createCrud<Omit<Post, "_id">>(collections.posts);

// "published" means live now — full stop. It must not also require
// publishedAt <= now: the "Published date" admin field is a date-only
// picker, and Mogadishu (UTC+3) means picking "today" there can serialize
// to a UTC midnight that's still a few hours in the future, which made
// posts explicitly marked published stay invisible until that UTC instant
// passed. The future-date hold-back only makes sense for "scheduled"
// posts, which this query already excludes by filtering on status.
export async function listPublishedPosts() {
  const col = await collections.posts();
  const docs = await col
    .find({ status: "published" })
    .sort({ publishedAt: -1 })
    .toArray();
  return docs.map(serializeDoc);
}

export async function getPublishedPostBySlug(slug: string) {
  const col = await collections.posts();
  const doc = await col.findOne({ slug, status: "published" });
  return doc ? serializeDoc(doc) : null;
}

export async function isSlugTaken(slug: string, excludeId?: string) {
  const col = await collections.posts();
  const existing = await col.findOne({ slug });
  if (!existing) return false;
  if (excludeId && existing._id.toString() === excludeId) return false;
  return true;
}
