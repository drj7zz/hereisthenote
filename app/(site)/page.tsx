import Link from "next/link";
import { getDatabase } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const db = await getDatabase();
  const semester = db.semesters.find((item) => item.status === "live");
  const resources = semester
    ? db.resources.filter(
        (item) =>
          item.semesterId === semester.id &&
          item.status === "live" &&
          Boolean(item.url && item.url !== "#"),
      )
    : [];

  return (
    <div className="page home-page">
      <div className="wrap">
        <section className="home-intro">
          <p className="eyebrow">BIT · Southcity College, Birgunj</p>
          <h1>
            {db.settings.heroHeadline} <span className="grad">{db.settings.heroAccent}</span>
          </h1>
          <p className="lede">{db.settings.heroSub}</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" href="/materials">Browse materials</Link>
          </div>
        </section>

        <section className="availability" aria-labelledby="availability-title">
          <div className="availability-head">
            <div>
              <p className="kicker">Currently available</p>
              <h2 id="availability-title">{semester?.title || "No materials yet"}</h2>
            </div>
            {semester && (
              <span className="availability-count">{resources.length} {resources.length === 1 ? "subject" : "subjects"}</span>
            )}
          </div>

          {resources.length ? (
            <ul className="resource-list">
              {resources.map((resource) => (
                <li key={resource.id}>
                  <a href={resource.url} target="_blank" rel="noopener noreferrer">
                    <span>{resource.title}</span>
                    <span className="resource-arrow" aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">New notes and PDFs will appear here when published.</p>
          )}
        </section>

        {db.settings.notice?.trim() && (
          <div className="home-note">
            <span className="kicker">Notice</span>
            <p>{db.settings.notice}</p>
          </div>
        )}
      </div>
    </div>
  );
}
