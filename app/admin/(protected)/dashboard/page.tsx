import Link from "next/link";
import { getDatabase, usingMongo } from "@/lib/store";
import { Icon } from "@/components/Icon";

export const dynamic = "force-dynamic";
export const metadata = { title: "Dashboard", robots: { index: false } };

export default async function DashboardPage() {
  const db = await getDatabase();
  const liveSemesters = db.semesters.filter((s) => s.status === "live").length;
  const liveResources = db.resources.filter((r) => r.status === "live").length;

  const stats = [
    { n: db.semesters.length, l: "Semesters", href: "/admin/semesters" },
    { n: db.resources.length, l: "Resources", href: "/admin/resources" },
    { n: db.assignments.length, l: "Assignments", href: "/admin/assignments" },
    { n: db.team.length, l: "Team members", href: "/admin/team" },
  ];

  const recent = [...db.resources]
    .sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1))
    .slice(0, 5);

  return (
    <>
      <div className="admin-head">
        <div>
          <h1>Dashboard</h1>
          <p>Overview of everything published on the site.</p>
        </div>
        <Link href="/" target="_blank" className="btn btn-ghost btn-sm">
          <Icon name="external" style={{ width: 15, height: 15 }} /> Open site
        </Link>
      </div>

      {!usingMongo() && (
        <div className="notice glass" style={{ marginTop: 0, marginBottom: 24 }} role="note">
          <span className="notice-icon" aria-hidden="true">!</span>
          <p>
            Running on the local JSON store (<code className="mono">data/db.json</code>). Add
            <code className="mono"> MONGODB_URI</code> to <code className="mono">.env.local</code> for
            a real database.
          </p>
        </div>
      )}

      <div className="stat-grid">
        {stats.map((s) => (
          <Link key={s.l} href={s.href} className="glass stat" style={{ display: "block" }}>
            <div className="n">{s.n}</div>
            <div className="l">{s.l}</div>
          </Link>
        ))}
      </div>

      <div className="grid grid-2">
        <div className="glass" style={{ padding: 22 }}>
          <h3 style={{ marginBottom: 14 }}>Publishing status</h3>
          <ul className="mini-list">
            <li>
              <span>Live semesters</span>
              <span className="tag ok">{liveSemesters}</span>
            </li>
            <li>
              <span>Live resources</span>
              <span className="tag ok">{liveResources}</span>
            </li>
            <li>
              <span>Coming soon semesters</span>
              <span className="tag soon">{db.semesters.length - liveSemesters}</span>
            </li>
            <li>
              <span>Verified assignments</span>
              <span className="tag ok">{db.assignments.filter((a) => a.verified).length}</span>
            </li>
          </ul>
        </div>

        <div className="glass" style={{ padding: 22 }}>
          <h3 style={{ marginBottom: 14 }}>Recently updated resources</h3>
          {recent.length === 0 ? (
            <p className="muted">Nothing yet.</p>
          ) : (
            <ul className="mini-list">
              {recent.map((r) => (
                <li key={r.id}>
                  <span>{r.title}</span>
                  <span className={`tag ${r.status === "live" ? "ok" : "soon"}`}>{r.status}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  );
}
