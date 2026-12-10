import type { Metadata } from "next";
import { getDatabase } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Policy & agreements",
  description:
    "Content policy, terms of use, privacy and takedown policy for Here Is The Note.",
};

export default async function PolicyPage() {
  const db = await getDatabase();

  return (
    <div className="page">
      <div className="wrap">
        <header className="page-head">
          <p className="kicker">Policy &amp; agreements</p>
          <h1>The rules, in plain language</h1>
          <p className="section-sub">
            No ownership is claimed over third-party material. This site is student-run and
            unofficial. Contact us for any correction or takedown.
          </p>
        </header>

        <div className="grid grid-2">
          {db.settings.policies.map((p, i) => (
            <article key={i} className="card glass">
              <h3>{p.title}</h3>
              <p className="muted">{p.body}</p>
            </article>
          ))}
        </div>

        <div className="notice glass">
          <span className="notice-icon" aria-hidden="true">i</span>
          <p>
            Requests are handled at <a href={`mailto:${db.settings.email}`}>{db.settings.email}</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
