import { NextResponse } from "next/server";
import { audit } from "@/lib/audit";

export async function POST() {
  await audit("logout", { success: true });
  const res = NextResponse.json({ success: true });
  res.cookies.delete("os_session");
  return res;
}
