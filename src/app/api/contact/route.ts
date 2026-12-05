import { NextResponse } from "next/server";
import { z } from "zod";
import { getClient } from "@/lib/mongodb";
import { guardLogin } from "@/lib/login-guard";
import { audit } from "@/lib/audit";

const InquirySchema = z.object({
  name: z.string().trim().min(2).max(100),
  business: z.enum(["Institute", "Salon / Parlor", "E-Commerce", "Corporate", "Other"]),
  phone: z.string().trim().regex(/^\+?[0-9\s-]{10,20}$/),
  idea: z.string().trim().min(10).max(5000),
});

export async function POST(request: Request) {
  const guard = await guardLogin(request);
  if (!guard.allowed) {
    return NextResponse.json(
      { success: false, error: guard.reason, banned: guard.banned },
      { status: 429, headers: { "Retry-After": String(guard.retryAfter) } }
    );
  }

  const parsed = InquirySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    await audit("inquiry.rejected", { success: false });
    return NextResponse.json({ success: false, error: "Invalid fields" }, { status: 400 });
  }

  const client = await getClient();
  if (!client) {
    return NextResponse.json({ success: false, error: "MongoDB is not configured" }, { status: 500 });
  }

  try {
    await client.db("our_service_db").collection("inquiries").insertOne({
      ...parsed.data,
      createdAt: new Date().toISOString(),
    });
    await audit("inquiry.created", { success: true });
    return NextResponse.json({ success: true });
  } catch {
    await audit("inquiry.failed", { success: false });
    return NextResponse.json({ success: false, error: "Failed to save inquiry" }, { status: 500 });
  }
}
