import type { ObjectId, WithId } from "mongodb";

// Mongo returns `_id` as an ObjectId; every domain type models it as a
// string so it can flow straight into React props / JSON API responses
// without a per-caller `.toString()`.
export function serializeDoc<T>(doc: WithId<T>): T & { _id: string } {
  const { _id, ...rest } = doc;
  return { _id: (_id as ObjectId).toString(), ...rest } as T & { _id: string };
}

export function serializeDocs<T>(docs: WithId<T>[]): (T & { _id: string })[] {
  return docs.map(serializeDoc);
}
