import type { Metadata } from "next";
import { SemesterCard } from "@/components/Cards";
import { getDatabase } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Materials",
  description:
    "BIT materials for Southcity College of Science and Technology, Birgunj — notes and PDFs shared by teachers or publicly available, organised by semester.",
};

export default async function MaterialsPage() {
  const db = await getDatabase();
  const countFor = (semesterId: string) =>
    db.resources.filter((r) => r.semesterId === semesterId && r.status === "live").length;

  return (
    <div className="page">
      <div className="wrap">
        <header className="page-head">
          <p className="kicker">Collection A</p>
          <h1>Materials by semester</h1>
          <p className="section-sub">
            Choose a semester to open its subjects. Notes and PDFs are provided directly by teachers
            or sourced from publicly available material. Each subject is a single clean link.
          </p>
        </header>

        <div className="grid grid-3">
          {db.semesters.map((s) => (
            <SemesterCard
              key={s.id}
              slug={s.slug}
              title={s.title}
              status={s.status}
              collection={s.collection}
              description={
                s.status === "live"
                  ? `${s.description} ${countFor(s.id)} subjects available.`
                  : s.description
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}
