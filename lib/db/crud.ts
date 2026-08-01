import "server-only";

import { ObjectId, type Collection, type Filter } from "mongodb";
import { serializeDoc, serializeDocs } from "@/lib/db/serialize";

// Shared CRUD shape reused by every admin content editor (experience, ACCA
// exams, education, certificates, recommendations, insights) so each
// feature module only has to supply its collection + validated input type.
export function createCrud<TDoc extends Record<string, unknown>>(
  getCollection: () => Promise<Collection<TDoc>>
) {
  async function list(filter: Filter<TDoc> = {}) {
    const col = await getCollection();
    const docs = await col
      .find(filter)
      .sort({ displayOrder: 1 } as never)
      .toArray();
    return serializeDocs(docs);
  }

  async function getById(id: string) {
    const col = await getCollection();
    const doc = await col.findOne({ _id: new ObjectId(id) } as Filter<TDoc>);
    return doc ? serializeDoc(doc) : null;
  }

  async function create(input: TDoc) {
    const col = await getCollection();
    const now = new Date();
    const doc = { ...input, createdAt: now, updatedAt: now } as TDoc;
    const result = await col.insertOne(doc as never);
    return serializeDoc({ _id: result.insertedId, ...doc } as never);
  }

  async function update(id: string, input: Partial<TDoc>) {
    const col = await getCollection();
    const result = await col.findOneAndUpdate(
      { _id: new ObjectId(id) } as Filter<TDoc>,
      { $set: { ...input, updatedAt: new Date() } } as never,
      { returnDocument: "after" }
    );
    return result ? serializeDoc(result) : null;
  }

  async function remove(id: string) {
    const col = await getCollection();
    const result = await col.deleteOne({ _id: new ObjectId(id) } as Filter<TDoc>);
    return result.deletedCount === 1;
  }

  async function reorder(ids: string[]) {
    const col = await getCollection();
    await Promise.all(
      ids.map((id, index) =>
        col.updateOne(
          { _id: new ObjectId(id) } as Filter<TDoc>,
          { $set: { displayOrder: index, updatedAt: new Date() } } as never
        )
      )
    );
  }

  return { list, getById, create, update, remove, reorder };
}
