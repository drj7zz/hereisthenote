import type { Metadata } from "next";
import { SemesterCard } from "@/components/Cards";
import { getDatabase } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Materials",
  description: "Browse BIT notes and PDFs by semester.",
};

export default async function MaterialsPage() {
  const db = await getDatabase();
  const countFor = (semesterId: string) =>
    db.resources.filter(
      (resource) =>
        resource.semesterId === semesterId &&
        resource.status === "live" &&
        Boolean(resource.url && resource.url !== "#"),
    ).length;

  return (
    <div className="page">
      <div className="wrap">
        <header className="page-head">
          <p className="kicker">Study library</p>
          <h1>Materials</h1>
          <p className="section-sub">Notes and PDFs, organized by semester.</p>
        </header>

        {db.semesters.length === 0 ? (
          <p className="empty">No semesters published yet.</p>
        ) : (
          <div className="grid grid-2 semester-list">
            {db.semesters.map((semester) => (
              <SemesterCard
                key={semester.id}
                slug={semester.slug}
                title={semester.title}
                status={semester.status}
                count={countFor(semester.id)}
                description={semester.description}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
