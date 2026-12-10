import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { getDatabase } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Assignments",
  description:
    "Assignments written and published by verified students at Southcity College of Science and Technology, Birgunj.",
};

export default async function AssignmentsPage() {
  const db = await getDatabase();

  return (
    <div className="page">
      <div className="wrap">
        <header className="page-head">
          <p className="kicker">Student work</p>
          <h1>Assignments, written by verified students</h1>
          <p className="section-sub">
            Every assignment here was written and published by a verified student of the college.
            They are study references, not official submissions, and are credited to their author.
          </p>
        </header>

        {db.assignments.length === 0 ? (
          <div className="glass empty">
            <Icon name="fileText" />
            <p>No assignments published yet.</p>
          </div>
        ) : (
          <div className="grid grid-3">
            {db.assignments.map((a) => {
              const live = a.url && a.url !== "#";
              const body = (
                <>
                  <div className="card-top">
                    <span className="badge-verified">
                      <span aria-hidden="true">✓</span> {a.verified ? "Verified student" : "Student"}
                    </span>
                    <span className="mono">{a.year}</span>
                  </div>
                  <h3>{a.title}</h3>
                  <p className="muted">{a.description}</p>
                  <div className="card-foot">
                    <span className="meta">By {a.author} · {a.subject}</span>
                    <span className={`link-arrow ${live ? "" : "disabled"}`}>
                      {live ? "Read" : "Locked"} <span aria-hidden="true">→</span>
                    </span>
                  </div>
                </>
              );
              return live ? (
                <a key={a.id} className="card glass" href={a.url} target="_blank" rel="noopener noreferrer">
                  {body}
                </a>
              ) : (
                <article key={a.id} className="card glass card-soon">{body}</article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
