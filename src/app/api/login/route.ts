import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { signSession, SESSION_COOKIE } from "@/lib/auth";
import { guardLogin, getClientIp } from "@/lib/login-guard";
import { audit } from "@/lib/audit";

const LoginSchema = z.object({
  email: z.string().trim().email().max(120),
  password: z.string().min(8).max(200),
});

export async function POST(request: Request) {
  const guard = await guardLogin(request);
  if (!guard.allowed) {
    return NextResponse.json(
      { success: false, error: guard.reason },
      { status: 429, headers: { "Retry-After": String(guard.retryAfter) } }
    );
  }

  const parsed = LoginSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    await audit("login.rejected", { success: false, ip: getClientIp(request) });
    return NextResponse.json({ error: "Invalid credentials" }, { status: 400 });
  }

  const expectedEmail = process.env.ADMIN_EMAIL || "";
  const hash = process.env.ADMIN_PASSWORD_HASH || "";
  if (!expectedEmail || !hash) {
    return NextResponse.json({ error: "Login not configured" }, { status: 503 });
  }

  if (parsed.data.email !== expectedEmail || !(await bcrypt.compare(parsed.data.password, hash))) {
    await audit("login.failed", { success: false, ip: getClientIp(request) });
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const token = await signSession(parsed.data.email);
  await audit("login.success", { success: true, ip: getClientIp(request), subject: parsed.data.email });
  const res = NextResponse.json({ success: true });
  res.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
  return res;
}
