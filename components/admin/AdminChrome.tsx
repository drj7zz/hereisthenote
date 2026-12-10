"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Icon, type IconName } from "@/components/Icon";

const nav: { href: string; label: string; icon: IconName }[] = [
  { href: "/admin/dashboard", label: "Dashboard", icon: "grid" },
  { href: "/admin/semesters", label: "Semesters", icon: "layers" },
  { href: "/admin/resources", label: "Resources", icon: "book" },
  { href: "/admin/assignments", label: "Assignments", icon: "fileText" },
  { href: "/admin/team", label: "Team", icon: "users" },
  { href: "/admin/settings", label: "Site settings", icon: "settings" },
];

export function AdminChrome({
  user,
  fallback,
  children,
}: {
  user: string;
  fallback: boolean;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth", { method: "DELETE" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="admin-shell">
      <aside className="admin-side">
        <div className="admin-brand">
          <span className="brand-mark" aria-hidden="true">N</span>
          <div>
            <strong>Admin</strong>
            <small>Here Is The Note</small>
          </div>
        </div>

        <nav className="admin-nav" aria-label="Admin">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={pathname === n.href ? "active" : ""}
            >
              <Icon name={n.icon} />
              {n.label}
            </Link>
          ))}
          <Link href="/" target="_blank">
            <Icon name="external" />
            View site
          </Link>
        </nav>

        <div className="admin-side-foot">
          {fallback && (
            <p className="fineprint" style={{ marginBottom: 10 }}>
              Local JSON store — connect MongoDB via <code className="mono">MONGODB_URI</code>.
            </p>
          )}
          <button className="btn btn-ghost btn-sm" style={{ width: "100%" }} onClick={logout}>
            <Icon name="logout" style={{ width: 15, height: 15 }} />
            Sign out ({user})
          </button>
        </div>
      </aside>

      <main className="admin-main">{children}</main>
    </div>
  );
}
