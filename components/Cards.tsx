import Link from "next/link";
import { Icon, type IconName } from "./Icon";
import type { Resource, ResourceType, Status } from "@/lib/types";

export const resourceIcon: Record<ResourceType, IconName> = {
  notes: "book",
  pdf: "fileText",
  lab: "spark",
  "past-paper": "file",
  syllabus: "layers",
  other: "file",
};

export function StatusPill({ status }: { status: Status }) {
  return <span className={`status-pill ${status}`}>{status === "live" ? "Live" : "Coming soon"}</span>;
}

export function ResourceCard({ resource }: { resource: Resource }) {
  const available = resource.status === "live" && Boolean(resource.url && resource.url !== "#");
  const content = (
    <>
      <span className="folder-icon" aria-hidden="true">📁</span>
      <h3>{resource.title}</h3>
      {resource.description && <p className="muted">{resource.description}</p>}
      <span className={`link-arrow ${available ? "" : "disabled"}`}>
        {available ? "Open folder" : "Coming soon"} <span aria-hidden="true">{available ? "→" : ""}</span>
      </span>
    </>
  );

  if (!available) return <article className="card resource-card">{content}</article>;
  return (
    <a className="card resource-card" href={resource.url} target="_blank" rel="noopener noreferrer">
      {content}
    </a>
  );
}

export function SemesterCard({
  title,
  status,
  count,
  description,
  slug,
}: {
  title: string;
  status: Status;
  count: number;
  description: string;
  slug: string;
}) {
  return (
    <Link className="card semester-card" href={`/materials/${slug}`}>
      <span className="folder-icon" aria-hidden="true">📁</span>
      <h2>{title}</h2>
      <p className="muted">{count} {count === 1 ? "subject" : "subjects"}{description ? ` · ${description}` : ""}</p>
      <span className="link-arrow">Open folder <span aria-hidden="true">→</span></span>
    </Link>
  );
}
