import type { Metadata } from "next";
import Link from "next/link";
import { getDatabase } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About & responsibility",
  description:
    "What Here Is The Note is and is not — a student-run library for Southcity College of Science and Technology, Birgunj.",
};

export default async function AboutPage() {
  const db = await getDatabase();

  return (
    <div className="page">
      <div className="wrap">
        <header className="page-head">
          <p className="kicker">Responsibility</p>
          <h1>What this site is — and what it is not</h1>
          <p className="section-sub">
            We would rather state our limits plainly than overpromise. Please read this before you
            rely on anything here.
          </p>
        </header>

        <div className="grid grid-2">
          <article className="card glass">
            <h3>What this is</h3>
            <ul className="check-list">
              <li>A student-run study library for {db.settings.college}, Birgunj.</li>
              <li><strong>Collection A:</strong> notes and PDFs shared by teachers or available publicly.</li>
              <li>Assignments written and published by verified students, credited to them.</li>
              <li>Free to access, with clean direct links and no sign-up wall.</li>
            </ul>
          </article>

          <article className="card glass">
            <h3>What this is not</h3>
            <ul className="cross-list">
              <li>Not an official website of the college, its management or its administration.</li>
              <li>We do not claim authorship or ownership of third-party material.</li>
              <li>We are not affiliated with, endorsed by or acting for any administrator.</li>
              <li>Not a substitute for your teacher, syllabus or official exam notices.</li>
            </ul>
          </article>
        </div>

        <div className="notice glass">
          <span className="notice-icon" aria-hidden="true">i</span>
          <p>
            If you own material published here and want it credited differently or removed, write to{" "}
            <a href={`mailto:${db.settings.email}`}>{db.settings.email}</a> and it will be handled
            without argument. See also our <Link href="/policy">policy</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}
