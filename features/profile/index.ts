import "server-only";

import { collections } from "@/lib/db/collections";
import { serializeDoc } from "@/lib/db/serialize";
import type { Profile } from "@/models/types";

export async function getProfile() {
  const col = await collections.profile();
  const doc = await col.findOne({});
  return doc ? serializeDoc(doc) : null;
}

export async function upsertProfile(input: Omit<Profile, "_id" | "updatedAt">) {
  const col = await collections.profile();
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
