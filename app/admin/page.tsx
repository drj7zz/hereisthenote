import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";

export const metadata = { title: "Admin", robots: { index: false, follow: false } };

// /admin → dashboard if signed in, otherwise the login page.
export default async function AdminIndex() {
  const session = await getSession();
  redirect(session ? "/admin/dashboard" : "/admin/login");
}
