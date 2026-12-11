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
          <p className="eyebrow">Class notes · Southcity College</p>
          <h1>
            {db.settings.heroHeadline} <span className="grad">{db.settings.heroAccent}</span>
          </h1>
          <p className="lede">Notes, assignments and study files for BIT students.</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" href="/materials">Open study folders <span aria-hidden="true">→</span></Link>
          </div>
        </section>

        <section className="availability" aria-labelledby="availability-title">
          <div className="availability-head">
            <div>
              <p className="kicker">Start here</p>
              <h2 id="availability-title">{semester?.title || "Study materials"}</h2>
            </div>
            {semester && (
              <span className="availability-count">{resources.length} {resources.length === 1 ? "subject" : "subjects"}</span>
            )}
          </div>

          {resources.length ? (
            <ul className="resource-list">
              {resources.map((resource) => (
                <li key={resource.id} className="folder-item">
                  <a href={resource.url} target="_blank" rel="noopener noreferrer">
                    <span className="folder-icon" aria-hidden="true">📁</span><span>{resource.title}</span>
                    <span className="resource-arrow" aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">Study files will show here when they are ready.</p>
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
