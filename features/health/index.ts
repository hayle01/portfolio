import "server-only";

import { collections } from "@/lib/db/collections";
import { serializeDocs } from "@/lib/db/serialize";
import { getDb } from "@/lib/db";
import { env } from "@/lib/env";
import nodemailer from "nodemailer";
import { getActiveCvVersion } from "@/features/cv";
import type { HealthCheckName, HealthStatus } from "@/models/types";

export interface HealthCheckResult {
  check: HealthCheckName;
  status: HealthStatus;
  message?: string;
}

async function checkDatabase(): Promise<HealthCheckResult> {
  try {
    const db = await getDb();
    await db.command({ ping: 1 });
    return { check: "database", status: "healthy" };
  } catch (error) {
    return {
      check: "database",
      status: "failed",
      message: error instanceof Error ? error.message : "Connection failed",
    };
  }
}

async function checkSmtp(): Promise<HealthCheckResult> {
  try {
    const transporter = nodemailer.createTransport({
      host: env.SMTP_HOST,
      port: env.SMTP_PORT,
      secure: env.SMTP_SECURE,
      auth: { user: env.SMTP_USER, pass: env.SMTP_PASSWORD },
    });
    await transporter.verify();
    return { check: "smtp", status: "healthy" };
  } catch (error) {
    return {
      check: "smtp",
      status: "failed",
      message: error instanceof Error ? error.message : "SMTP verification failed",
    };
  }
}

async function checkActiveCv(): Promise<HealthCheckResult> {
  try {
    const active = await getActiveCvVersion();
    return active
      ? { check: "active-cv", status: "healthy", message: active.label }
      : { check: "active-cv", status: "degraded", message: "No active CV set" };
  } catch (error) {
    // This check itself depends on the database, so if the database is
    // down this reports as a database problem rather than a missing-CV
    // problem — same reasoning as checkDatabase() above.
    return {
      check: "active-cv",
      status: "failed",
      message: error instanceof Error ? error.message : "Could not read CV status",
    };
  }
}

// The health *report* must never fail to render just because the thing
// being reported on (the database) is down — that's the one case this
// endpoint most needs to survive. Every step below is independently
// guarded so a database outage still returns a full, accurate result set
// instead of a 500.
export async function runHealthChecks(): Promise<HealthCheckResult[]> {
  const results = await Promise.all([checkDatabase(), checkSmtp(), checkActiveCv()]);

  try {
    const col = await collections.healthEvents();
    const now = new Date();
    await col.insertMany(
      results.map((result) => ({
        check: result.check,
        status: result.status,
        message: result.message,
        checkedAt: now,
      }))
    );
  } catch (error) {
    console.error("[health] failed to persist health events:", error);
  }

  return results;
}

export async function listRecentHealthEvents(limit = 20) {
  try {
    const col = await collections.healthEvents();
    const docs = await col.find({}).sort({ checkedAt: -1 }).limit(limit).toArray();
    return serializeDocs(docs);
  } catch (error) {
    console.error("[health] failed to list health events:", error);
    return [];
  }
}
