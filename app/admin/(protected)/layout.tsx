import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { AdminChrome } from "@/components/admin/AdminChrome";
import { usingMongo } from "@/lib/store";

export const metadata = { title: "Admin", robots: { index: false, follow: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  return (
    <AdminChrome user={session.user} fallback={!usingMongo()}>
      {children}
    </AdminChrome>
  );
}
