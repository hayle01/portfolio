import "server-only";

import { ObjectId } from "mongodb";
import { collections } from "@/lib/db/collections";
import { serializeDoc, serializeDocs } from "@/lib/db/serialize";
import type { ContactFormInput } from "@/lib/validation/contact";
import type { InboxMessage } from "@/models/types";

export async function createInboxMessage(
  input: Omit<ContactFormInput, "website_url">
): Promise<InboxMessage> {
  const col = await collections.inboxMessages();
  const now = new Date();
  const doc: Omit<InboxMessage, "_id"> = {
    name: input.name,
    email: input.email,
    organization: input.organization || undefined,
    reason: input.reason,
    message: input.message,
    status: "unread",
    emailDelivery: "pending",
    createdAt: now,
    updatedAt: now,
  };
  const result = await col.insertOne(doc);
  return serializeDoc({ _id: result.insertedId, ...doc });
}

export async function recordEmailDeliveryResult(
  id: string,
  delivered: boolean,
  error?: string
) {
  const col = await collections.inboxMessages();
  await col.updateOne(
    { _id: new ObjectId(id) },
    {
      $set: {
        emailDelivery: delivered ? "sent" : "failed",
        emailDeliveryError: error,
        updatedAt: new Date(),
      },
    }
  );
}

export async function listInboxMessages(filter: {
  status?: InboxMessage["status"];
  reason?: InboxMessage["reason"];
} = {}) {
  const col = await collections.inboxMessages();
  // MongoDB's driver does NOT treat an `undefined`-valued key as "no
  // constraint" — { status: undefined } matches documents where the field
  // is literally absent, i.e. none of them. Strip undefined keys so an
  // unfiltered call (both status and reason omitted) actually returns
  // everything instead of nothing.
  const cleanFilter = Object.fromEntries(
    Object.entries(filter).filter(([, value]) => value !== undefined)
  );
  const docs = await col
    .find(cleanFilter)
    .sort({ createdAt: -1 })
    .toArray();
  return serializeDocs(docs);
}

export async function getInboxMessage(id: string) {
  const col = await collections.inboxMessages();
  const doc = await col.findOne({ _id: new ObjectId(id) });
  return doc ? serializeDoc(doc) : null;
}

export async function updateInboxMessage(
  id: string,
  patch: Partial<Pick<InboxMessage, "status" | "internalNotes">>
) {
  const col = await collections.inboxMessages();
  const result = await col.findOneAndUpdate(
    { _id: new ObjectId(id) },
    { $set: { ...patch, updatedAt: new Date() } },
    { returnDocument: "after" }
  );
  return result ? serializeDoc(result) : null;
}

export async function deleteInboxMessage(id: string) {
  const col = await collections.inboxMessages();
  const result = await col.deleteOne({ _id: new ObjectId(id) });
  return result.deletedCount === 1;
}
