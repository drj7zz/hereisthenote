import type { Metadata } from "next";
import { getDatabase } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send corrections or materials to the Here Is The Note team.",
};

export default async function ContactPage() {
  const db = await getDatabase();
  const form = db.settings.contributionFormUrl;

  return (
    <div className="page">
      <div className="wrap contact-page">
        <header className="page-head">
          <p className="kicker">Contact</p>
          <h1>Help keep the notes useful.</h1>
          <p className="section-sub">Send a correction, report a broken link, or share materials.</p>
        </header>

        <div className="contact-actions">
          <a className="btn btn-primary" href={`mailto:${db.settings.email}`}>Email the team</a>
          {form && form !== "#" && (
            <a className="text-link" href={form} target="_blank" rel="noopener noreferrer">
              Submit materials <span aria-hidden="true">↗</span>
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
            <dt>Email</dt>
            <dd><a href={`mailto:${db.settings.email}`}>{db.settings.email}</a></dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
