import type { Metadata } from "next";
import { getDatabase } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About",
  description: "A student-run BIT study library for Southcity College, Birgunj.",
};

export default async function AboutPage() {
  const db = await getDatabase();

  return (
    <div className="page">
      <div className="wrap">
        <header className="page-head">
          <p className="kicker">About</p>
          <h1>A student-run study library.</h1>
          <p className="section-sub">Free BIT notes, PDFs and student assignments for {db.settings.college}.</p>
        </header>

        <div className="grid grid-2 info-grid">
          <section className="info-section">
            <h2>What you’ll find</h2>
            <ul className="check-list">
              <li>Notes and PDFs shared by teachers or available publicly.</li>
              <li>Student assignments, credited to their authors.</li>
              <li>Direct links organized by semester.</li>
            </ul>
          </section>
          <section className="info-section">
            <h2>What this isn’t</h2>
            <ul className="cross-list">
              <li>An official college website.</li>
              <li>A claim of ownership over third-party material.</li>
              <li>A substitute for classes or official exam notices.</li>
            </ul>
          </section>
        </div>

        <p className="inline-note">
          Need a correction or takedown? <a href={`mailto:${db.settings.email}`}>Email the team</a>.
        </p>
      </div>
    </div>
  );
}
