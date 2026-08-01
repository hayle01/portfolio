import "server-only";

import { collections } from "@/lib/db/collections";
import { serializeDoc, serializeDocs } from "@/lib/db/serialize";
import type { SeoSettings, PageSeo } from "@/models/types";

export async function getSeoSettings() {
  const col = await collections.seoSettings();
  const doc = await col.findOne({});
  return doc ? serializeDoc(doc) : null;
}

export async function upsertSeoSettings(input: Omit<SeoSettings, "_id" | "updatedAt">) {
  const col = await collections.seoSettings();
  const existing = await col.findOne({});
  const now = new Date();

  if (!existing) {
    const result = await col.insertOne({ ...input, updatedAt: now });
    return serializeDoc({ _id: result.insertedId, ...input, updatedAt: now });
  }

  const result = await col.findOneAndUpdate(
    { _id: existing._id },
    { $set: { ...input, updatedAt: now } },
    { returnDocument: "after" }
  );
  return result ? serializeDoc(result) : null;
}

export async function listPageSeo() {
  const col = await collections.pageSeo();
  return serializeDocs(await col.find({}).toArray());
}

export async function getPageSeo(path: string) {
  const col = await collections.pageSeo();
  const doc = await col.findOne({ path });
  return doc ? serializeDoc(doc) : null;
}

export async function upsertPageSeo(input: Omit<PageSeo, "_id" | "updatedAt">) {
  const col = await collections.pageSeo();
  const now = new Date();
  const result = await col.findOneAndUpdate(
    { path: input.path },
    { $set: { ...input, updatedAt: now } },
    { upsert: true, returnDocument: "after" }
  );
  return result ? serializeDoc(result) : null;
}

// A completeness score to help the admin spot gaps — never presented as a
// ranking guarantee (CLAUDE.md §9.4).
export function seoCompletenessScore(seo: PageSeo | null): number {
  if (!seo) return 0;
  const fields = [seo.title, seo.description, seo.ogTitle, seo.ogDescription, seo.ogImage];
  const filled = fields.filter((field) => Boolean(field && field.length > 0)).length;
  return Math.round((filled / fields.length) * 100);
}
