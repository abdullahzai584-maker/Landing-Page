import { SignJWT, jwtVerify } from "jose";

export const SESSION_COOKIE = "os_session";

const key = () => new TextEncoder().encode(process.env.JWT_SECRET || "");
const version = () => process.env.SESSION_VERSION || "1";

export async function signSession(sub: string): Promise<string> {
  return new SignJWT({ role: "admin", v: version() })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(sub)
    .setIssuedAt()
    .setExpirationTime("8h")
    .sign(key());
}

export async function getRole(token?: string): Promise<string | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, key());
    if (payload.v !== version()) return null;
    return typeof payload.role === "string" ? payload.role : null;
  } catch {
    return null;
  }
}
