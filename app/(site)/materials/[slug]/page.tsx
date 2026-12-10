import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { ResourceCard } from "@/components/Cards";
import { getDatabase } from "@/lib/store";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const db = await getDatabase();
  const semester = db.semesters.find((s) => s.slug === slug);
  return {
    title: semester ? semester.title : "Semester",
    description: semester?.description,
  };
}

export default async function SemesterPage({ params }: Props) {
  const { slug } = await params;
  const db = await getDatabase();
  const semester = db.semesters.find((s) => s.slug === slug);
  if (!semester) notFound();

  const resources = db.resources.filter((r) => r.semesterId === semester.id);

  return (
    <div className="page">
      <div className="wrap">
        <Link href="/materials" className="link-arrow" style={{ marginBottom: 18, display: "inline-flex" }}>
          ← All semesters
        </Link>

        <header className="page-head">
          <p className="kicker">{semester.collection}</p>
          <h1>{semester.title}</h1>
          <p className="section-sub">{semester.description}</p>
          <div className="meta-chips">
            <span className="chip">{resources.filter((r) => r.status === "live").length} live</span>
            <span className="chip">Year {semester.year} · Term {semester.term}</span>
          </div>
        </header>

        {semester.status !== "live" && (
          <div className="notice glass" role="note">
            <span className="notice-icon" aria-hidden="true">!</span>
            <p>This semester is not published yet. Its subjects will appear here once reviewed.</p>
          </div>
        )}

        {resources.length === 0 ? (
          <div className="glass empty" style={{ marginTop: 32 }}>
            <Icon name="layers" />
            <p>No resources published for this semester yet.</p>
          </div>
        ) : (
          <div className="grid grid-3" style={{ marginTop: 12 }}>
            {resources.map((r) => (
              <ResourceCard key={r.id} resource={r} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
