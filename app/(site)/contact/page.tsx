import type { Metadata } from "next";
import { getDatabase } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Here Is The Note — Southcity College of Science and Technology, Birgunj.",
};

export default async function ContactPage() {
  const db = await getDatabase();
  const form = db.settings.contributionFormUrl;

  return (
    <div className="page">
      <div className="wrap">
        <div className="glass contact">
          <div>
            <p className="kicker">Contact</p>
            <h1 style={{ fontSize: "clamp(1.8rem, 3vw, 2.4rem)", margin: "14px 0" }}>
              Found a broken link, or want to contribute?
            </h1>
            <p className="section-sub">
              Send the subject name and the link you have. Verified students and teachers can
              contribute notes, corrections or assignments.
            </p>
          </div>

          <div className="contact-actions">
            <a className="btn btn-primary" href={`mailto:${db.settings.email}`}>
              Email the team
            </a>
            {form && form !== "#" && (
              <a className="btn btn-ghost" href={form} target="_blank" rel="noopener noreferrer">
                Contribution form
              </a>
            )}
          </div>

          <dl className="contact-meta">
            <div>
              <dt>College</dt>
              <dd>{db.settings.college}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{db.settings.location}</dd>
            </div>
            <div>
              <dt>Programme</dt>
              <dd>{db.settings.programme}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${db.settings.email}`}>{db.settings.email}</a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
