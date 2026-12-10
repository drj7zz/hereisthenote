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
  return (
    <span className={`status-pill ${status}`}>
      {status === "live" ? "Available" : "Coming soon"}
    </span>
  );
}

export function ResourceCard({ resource }: { resource: Resource }) {
  const live = resource.status === "live" && resource.url && resource.url !== "#";
  const href = resource.url || "#";

  const body = (
    <>
      <div className="card-top">
        <span className="code">{resource.code || resource.type}</span>
        <StatusPill status={live ? "live" : "soon"} />
      </div>
      <div className="icon">
        <Icon name={resourceIcon[resource.type]} />
      </div>
      <h3>{resource.title}</h3>
      <p className="muted">{resource.description}</p>
      <div className="card-foot">
        <span className="meta">
          {resource.type === "notes" ? "Notes · PDF" : resource.type.toUpperCase()}
        </span>
        <span className={`link-arrow ${live ? "" : "disabled"}`}>
          {live ? "Open" : "Locked"} <span aria-hidden="true">→</span>
        </span>
      </div>
    </>
  );

  if (!live) {
    return <article className="card glass card-soon">{body}</article>;
  }
  return (
    <a className="card glass" href={href} target="_blank" rel="noopener noreferrer">
      {body}
    </a>
  );
}

export function SemesterCard({
  title,
  status,
  collection,
  description,
  slug,
}: {
  title: string;
  status: Status;
  collection: string;
  description: string;
  slug: string;
}) {
  return (
    <Link className="card glass" href={`/materials/${slug}`}>
      <div className="card-top">
        <span className="code">{collection}</span>
        <StatusPill status={status} />
      </div>
      <div className="icon">
        <Icon name="layers" />
      </div>
      <h3>{title}</h3>
      <p className="muted">{description}</p>
      <div className="card-foot">
        <span className="meta">View semester</span>
        <span className="link-arrow">
          Open <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}
