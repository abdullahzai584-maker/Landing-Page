import type { Db } from "mongodb";
import { getClient } from "./mongodb";

const MAX_ATTEMPTS = 5;
const WINDOW_MS = 60_000;          // 1 minute
const BAN_MS = 24 * 60 * 60 * 1000; // 1 day

type GuardResult =
  | { allowed: true; remaining: number }
  | { allowed: false; banned: boolean; retryAfter: number; reason: string };

let indexesReady = false;

async function ensureIndexes(db: Db): Promise<void> {
  if (indexesReady) return;
  await Promise.all([
    db.collection("login_attempts").createIndex(
      { createdAt: 1 },
      { expireAfterSeconds: 120 }
    ),
    db.collection("login_bans").createIndex(
      { bannedUntil: 1 },
      { expireAfterSeconds: 0 }
    ),
  ]);
  indexesReady = true;
}

export function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

/**
 * 5 attempts / minute per IP. The 6th attempt bans that IP for 24 hours.
 * Call this at the very top of ANY login/attempt endpoint, before any work.
 */
export async function guardLogin(req: Request): Promise<GuardResult> {
  const ip = getClientIp(req);
  const client = await getClient();

  if (!client) {
    return {
      allowed: false,
      banned: false,
      retryAfter: 60,
      reason: "Service temporarily unavailable",
    };
  }

  const db = client.db("our_service_db");
  await ensureIndexes(db);

  const attempts = db.collection<{ _id: string; count: number; createdAt: Date }>("login_attempts");
  const bans = db.collection<{ _id: string; bannedUntil: number; createdAt: Date }>("login_bans");
  const now = Date.now();

  // 1) Still banned?
  const ban = await bans.findOne({ _id: ip });
  if (ban && typeof ban.bannedUntil === "number" && ban.bannedUntil > now) {
    return {
      allowed: false,
      banned: true,
      retryAfter: Math.ceil((ban.bannedUntil - now) / 1000),
      reason: "Too many attempts — this IP is banned for 24 hours",
    };
  }

  // 2) Atomic per-minute counter (per IP)
  const minuteKey = `${ip}:${Math.floor(now / WINDOW_MS)}`;
  const result = (await attempts.findOneAndUpdate(
    { _id: minuteKey },
    { $inc: { count: 1 }, $setOnInsert: { createdAt: new Date(now) } },
    { upsert: true, returnDocument: "after" }
  )) as { count?: number } | null;

  const count = result?.count ?? 1;

  // 3) 6th attempt => 24h ban
  if (count > MAX_ATTEMPTS) {
    await bans.updateOne(
      { _id: ip },
      { $set: { bannedUntil: now + BAN_MS, createdAt: new Date(now) } },
      { upsert: true }
    );
    return {
      allowed: false,
      banned: true,
      retryAfter: BAN_MS / 1000,
      reason: "Too many attempts — this IP is banned for 24 hours",
    };
  }

  return { allowed: true, remaining: MAX_ATTEMPTS - count };
}
