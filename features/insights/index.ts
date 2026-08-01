import "server-only";

import { collections } from "@/lib/db/collections";
import { createCrud } from "@/lib/db/crud";
import { serializeDoc } from "@/lib/db/serialize";
import type { Post } from "@/models/types";

export const postCrud = createCrud<Omit<Post, "_id">>(collections.posts);

export async function listPublishedPosts() {
  const col = await collections.posts();
  const docs = await col
    .find({ status: "published", publishedAt: { $lte: new Date() } })
    .sort({ publishedAt: -1 })
    .toArray();
  return docs.map(serializeDoc);
}

export async function getPublishedPostBySlug(slug: string) {
  const col = await collections.posts();
  const doc = await col.findOne({
    slug,
    status: "published",
    publishedAt: { $lte: new Date() },
  });
  return doc ? serializeDoc(doc) : null;
}

export async function isSlugTaken(slug: string, excludeId?: string) {
  const col = await collections.posts();
  const existing = await col.findOne({ slug });
  if (!existing) return false;
  if (excludeId && existing._id.toString() === excludeId) return false;
  return true;
}
