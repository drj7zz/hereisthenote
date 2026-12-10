import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { LoginForm } from "./LoginForm";

export const metadata = { title: "Admin sign in", robots: { index: false, follow: false } };

export default async function LoginPage() {
  const session = await getSession();
  if (session) redirect("/admin/dashboard");

  return (
    <div className="login-wrap">
      <div className="glass login-card">
        <div className="admin-brand" style={{ padding: "0 0 22px" }}>
          <span className="brand-mark" aria-hidden="true">N</span>
          <div>
            <strong>Here Is The Note</strong>
            <small>Admin panel</small>
          </div>
        </div>
        <h1 style={{ fontSize: "1.4rem", marginBottom: 6 }}>Sign in</h1>
        <p className="muted" style={{ marginBottom: 22, fontSize: ".86rem" }}>
          For the site maintainers only. Credentials are set in <code className="mono">.env.local</code>.
        </p>
        <LoginForm />
      </div>
    </div>
  );
}
