import Link from "next/link";
import { getDatabase } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const db = await getDatabase();
  const liveSemester = db.semesters.find((semester) => semester.status === "live");
  const liveResources = liveSemester
    ? db.resources.filter(
        (resource) =>
          resource.semesterId === liveSemester.id &&
          resource.status === "live" &&
          Boolean(resource.url && resource.url !== "#"),
      )
    : [];

  return (
    <div className="page home-page">
      <div className="wrap">
        <section className="hero-grid">
          <div className="home-intro">
            <p className="eyebrow">BIT · Southcity College, Birgunj</p>
            <h1>
              {db.settings.heroHeadline} <span className="grad">{db.settings.heroAccent}</span>
            </h1>
            <p className="lede">{db.settings.heroSub}</p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="/materials">Browse materials</Link>
              <Link className="text-link" href="/assignments">View assignments <span aria-hidden="true">↗</span></Link>
            </div>
          </div>

          <aside className="home-aside" aria-labelledby="available-heading">
            <div className="home-aside-top">
              <p className="kicker" id="available-heading">Available now</p>
              <span className="home-count">{liveResources.length} {liveResources.length === 1 ? "subject" : "subjects"}</span>
            </div>
            <h2>{liveSemester?.title || "No semester published"}</h2>
            {liveResources.length > 0 ? (
              <ul className="resource-list">
                {liveResources.slice(0, 4).map((resource) => (
                  <li key={resource.id}>
                    <span>{resource.title}</span>
                    <a href={resource.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${resource.title}`}>
                      Open <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="muted">New materials will appear here when published.</p>
            )}
            {liveSemester && liveResources.length > 4 && (
              <Link className="text-link home-all-link" href={`/materials/${liveSemester.slug}`}>
                All {liveResources.length} subjects <span aria-hidden="true">→</span>
              </Link>
            )}
          </aside>
        </section>

        {db.settings.notice?.trim() && (
          <div className="home-note">
            <span className="kicker">Notice</span>
            <p>{db.settings.notice}</p>
          </div>
        )}

        <nav className="home-links" aria-label="Explore">
          <Link href="/materials"><span>Materials</span><span aria-hidden="true">↗</span></Link>
          <Link href="/assignments"><span>Assignments</span><span aria-hidden="true">↗</span></Link>
          <Link href="/team"><span>Our team</span><span aria-hidden="true">↗</span></Link>
        </nav>
      </div>
    </div>
  );
}
