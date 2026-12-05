import { NextResponse, type NextRequest } from "next/server";
import { getRole, SESSION_COOKIE } from "@/lib/auth";

export async function proxy(req: NextRequest) {
  const role = await getRole(req.cookies.get(SESSION_COOKIE)?.value);
  if (role !== "admin") {
    if (req.nextUrl.pathname.startsWith("/api/")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.redirect(new URL("/", req.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
