import { MongoClient } from "mongodb";
import { env } from "@/lib/env";

// Reuse a single client/connection promise across hot reloads in dev and
// across invocations in serverless prod, instead of opening a new
// connection per request. Created lazily, inside getDb(), so an invalid or
// missing MONGODB_URI only surfaces as a rejected promise the first time a
// caller actually awaits it — which every feature query wraps in try/catch
// to render a public-site fallback (CLAUDE.md §20) — rather than throwing
// at module-import time.
const globalForMongo = globalThis as unknown as {
  mongoClientPromise?: Promise<MongoClient>;
};

function createClientPromise(): Promise<MongoClient> {
  const client = new MongoClient(env.MONGODB_URI);
  return client.connect();
}

function getClientPromise(): Promise<MongoClient> {
  if (!globalForMongo.mongoClientPromise) {
    globalForMongo.mongoClientPromise = createClientPromise();
  }
  return globalForMongo.mongoClientPromise;
}

export async function getDb() {
  const client = await getClientPromise();
  return client.db();
}
