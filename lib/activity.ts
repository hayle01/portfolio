import "server-only";

import { collections } from "@/lib/db/collections";
import { serializeDocs } from "@/lib/db/serialize";

// Called from every destructive/mutating admin action so there is a
// consistent audit trail (CLAUDE.md §15: "Log destructive actions").
export async function logActivity(entry: {
  actor: string;
  action: string;
  entityType: string;
  entityId?: string;
  metadata?: Record<string, unknown>;
}) {
  const col = await collections.activityLogs();
  await col.insertOne({ ...entry, createdAt: new Date() });
}

export async function listRecentActivity(limit = 50) {
  const col = await collections.activityLogs();
  const docs = await col.find({}).sort({ createdAt: -1 }).limit(limit).toArray();
  return serializeDocs(docs);
}
