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
          <p className="kicker">Information</p>
          <h1>Policies</h1>
          <p className="section-sub">How we handle shared materials, privacy and corrections.</p>
        </header>

        {db.settings.policies.length === 0 ? (
          <p className="empty">No policies have been added yet.</p>
        ) : <div className="grid grid-2 policy-list">
          {db.settings.policies.map((p, i) => (
            <article key={i} className="card policy-item">
              <h3>{p.title}</h3>
              <p className="muted">{p.body}</p>
            </article>
          ))}
        </div>}

        <p className="inline-note">Questions? <a href={`mailto:${db.settings.email}`}>Email the team</a>.</p>
      </div>
    </div>
  );
}
