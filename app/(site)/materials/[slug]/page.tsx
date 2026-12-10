import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ResourceCard } from "@/components/Cards";
import { getDatabase } from "@/lib/store";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const db = await getDatabase();
  const semester = db.semesters.find((item) => item.slug === slug);
  return {
    title: semester?.title || "Semester",
    description: semester?.description,
  };
}

export default async function SemesterPage({ params }: Props) {
  const { slug } = await params;
  const db = await getDatabase();
  const semester = db.semesters.find((item) => item.slug === slug);
  if (!semester) notFound();

  const resources = db.resources.filter((resource) => resource.semesterId === semester.id);
  const availableCount = resources.filter(
    (resource) => resource.status === "live" && Boolean(resource.url && resource.url !== "#"),
  ).length;

  return (
    <div className="page">
      <div className="wrap">
        <Link href="/materials" className="back-link">← All materials</Link>
        <header className="page-head semester-head">
          <p className="kicker">Year {semester.year} · Semester {semester.term}</p>
          <h1>{semester.title}</h1>
          {semester.description && <p className="section-sub">{semester.description}</p>}
          <p className="meta semester-count">{availableCount} {availableCount === 1 ? "resource" : "resources"} available</p>
        </header>

        {semester.status !== "live" && (
          <p className="inline-note">This semester has not been published yet.</p>
        )}

        {resources.length === 0 ? (
          <p className="empty">No resources have been added yet.</p>
        ) : (
          <div className="grid grid-2 resource-grid">
            {resources.map((resource) => <ResourceCard key={resource.id} resource={resource} />)}
          </div>
        )}
      </div>
    </div>
  );
}
