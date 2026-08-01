import "server-only";

import { ObjectId } from "mongodb";
import { collections } from "@/lib/db/collections";
import { serializeDoc, serializeDocs } from "@/lib/db/serialize";
import type { CvVersion } from "@/models/types";

export async function listCvVersions() {
  const col = await collections.cvVersions();
  const docs = await col.find({}).sort({ uploadedAt: -1 }).toArray();
  return serializeDocs(docs);
}

export async function getActiveCvVersion() {
  const col = await collections.cvVersions();
  const doc = await col.findOne({ isActive: true, isPublic: true });
  return doc ? serializeDoc(doc) : null;
}

export async function createCvVersion(
  input: Omit<CvVersion, "_id" | "uploadedAt" | "downloadCount" | "isActive">
) {
  const col = await collections.cvVersions();
  const doc: Omit<CvVersion, "_id"> = {
    ...input,
    isActive: false,
    downloadCount: 0,
    uploadedAt: new Date(),
  };
  const result = await col.insertOne(doc);
  return serializeDoc({ _id: result.insertedId, ...doc });
}

// Exactly one version may be active at a time — the public /cv route
// always resolves through this flag, never a hardcoded filename.
export async function setActiveCvVersion(id: string) {
  const col = await collections.cvVersions();
  await col.updateMany({}, { $set: { isActive: false } });
  await col.updateOne({ _id: new ObjectId(id) }, { $set: { isActive: true } });
}

export async function archiveCvVersion(id: string) {
  const col = await collections.cvVersions();
  await col.updateOne({ _id: new ObjectId(id) }, { $set: { isActive: false, isPublic: false } });
}

export async function incrementDownloadCount(id: string) {
  const col = await collections.cvVersions();
  await col.updateOne({ _id: new ObjectId(id) }, { $inc: { downloadCount: 1 } });
}

export async function deleteCvVersion(id: string) {
  const col = await collections.cvVersions();
  const result = await col.deleteOne({ _id: new ObjectId(id) });
  return result.deletedCount === 1;
}
