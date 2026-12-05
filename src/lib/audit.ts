import "server-only";
import { getClient } from "./mongodb";

/** Minimal audit trail — never pass passwords, tokens or request bodies here. */
export async function audit(
  action: string,
  meta: { success: boolean; ip?: string; subject?: string } = { success: true }
): Promise<void> {
  try {
    const client = await getClient();
    if (!client) return;
    await client.db("our_service_db").collection("audit_logs").insertOne({
      action,
      success: meta.success,
      ip: meta.ip || "unknown",
      subject: meta.subject || null,
      createdAt: new Date().toISOString(),
    });
  } catch {
    // audit must never break the request
  }
}
