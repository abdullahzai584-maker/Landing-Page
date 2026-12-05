import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getRole, SESSION_COOKIE } from "@/lib/auth";
import AdminDashboard from "@/components/AdminDashboard";

// Uses cookies() -> must render at request time (Next 16)
export const instant = false;

export default async function AdminPage() {
  // Server-side role check (middleware bhi same check karta hai — defense in depth)
  const role = await getRole((await cookies()).get(SESSION_COOKIE)?.value);
  if (role !== "admin") redirect("/");
  return <AdminDashboard />;
}
