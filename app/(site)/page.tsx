import Link from "next/link";
import { Icon } from "@/components/Icon";
import { getDatabase } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const db = await getDatabase();
  const liveSemester = db.semesters.find((s) => s.status === "live") || db.semesters[0];
  const liveResources = db.resources.filter(
    (r) => r.status === "live" && r.semesterId === liveSemester?.id,
  );

  return (
    <div className="page">
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <p className="eyebrow">
              <span className="pin" aria-hidden="true" />
              Southcity College of Science and Technology · Birgunj, Nepal
            </p>

            <h1 style={{ marginTop: 22 }}>
              {db.settings.heroHeadline}
              <br />
              <span className="grad">{db.settings.heroAccent}</span>
            </h1>

            <p className="lede" style={{ marginTop: 20 }}>
              {db.settings.heroSub}
            </p>

            <div className="meta-chips" role="list" aria-label="Collection details">
              <span className="chip" role="listitem">
                {liveSemester?.title || "BIT"}
              </span>
              <span className="chip" role="listitem">{liveSemester?.collection || "Collection A"}</span>
              <span className="chip" role="listitem">{liveResources.length} subjects live</span>
              <span className="chip" role="listitem">Updated Dec 2026</span>
            </div>

            <div className="hero-actions">
              <Link className="btn btn-primary" href="/materials">
                Browse materials
              </Link>
              <Link className="btn btn-ghost" href="/about">
                How this works
              </Link>
            </div>
          </div>

          <aside className="glass hero-card" aria-label="Current availability">
            <div className="card-top" style={{ marginBottom: 4 }}>
              <span className="status-pill live">Current release</span>
              <span className="mono">v2.0</span>
            </div>
            <h2 className="card-title">{liveSemester?.title || "1st Semester"}</h2>
            <p className="muted">
              {liveSemester?.description || "Materials are being published."}
            </p>

            <ul className="mini-list">
              {liveResources.map((r) => (
                <li key={r.id}>
                  <span>{r.title}</span>
                  <span className="tag ok">Ready</span>
                </li>
              ))}
              {db.semesters
                .filter((s) => s.status !== "live")
                .map((s) => (
                  <li key={s.id}>
                    <span>{s.title}</span>
                    <span className="tag soon">Soon</span>
                  </li>
                ))}
            </ul>

            <p className="fineprint">
              Curated for students of {db.settings.college}, Birgunj. Not an official college portal.
            </p>
          </aside>
        </div>

        <div className="notice glass" role="note">
          <span className="notice-icon" aria-hidden="true">!</span>
          <p>
            <strong>{db.settings.notice}</strong> See <Link href="/contact">Contact</Link> if a link is
            missing.
          </p>
        </div>

        <div className="grid grid-3" style={{ marginTop: 40 }}>
          <Link className="card glass" href="/materials">
            <div className="icon"><Icon name="book" /></div>
            <h3>Materials</h3>
            <p className="muted">Notes and PDFs shared by teachers or drawn from public sources.</p>
            <div className="card-foot">
              <span className="meta">Collection A</span>
              <span className="link-arrow">Open <span aria-hidden="true">→</span></span>
            </div>
          </Link>

          <Link className="card glass" href="/assignments">
            <div className="icon"><Icon name="fileText" /></div>
            <h3>Assignments</h3>
            <p className="muted">Written and published by verified students, credited to their author.</p>
            <div className="card-foot">
              <span className="meta">{db.assignments.length} published</span>
              <span className="link-arrow">Open <span aria-hidden="true">→</span></span>
            </div>
          </Link>

          <Link className="card glass" href="/team">
            <div className="icon"><Icon name="users" /></div>
            <h3>Team &amp; founders</h3>
            <p className="muted">The students who curate, build and verify everything here.</p>
            <div className="card-foot">
              <span className="meta">Co-founder · Developer</span>
              <span className="link-arrow">Open <span aria-hidden="true">→</span></span>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
