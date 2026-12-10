import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { getDatabase } from "@/lib/store";
import type { TeamGroup } from "@/lib/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Team & founders",
  description:
    "The co-founder, developer and contributors behind Here Is The Note — Southcity College of Science and Technology, Birgunj.",
};

const groupLabel: Record<TeamGroup, string> = {
  cofounder: "Co-founder",
  developer: "Developer",
  contributor: "Contributors",
};

const groupIcon = {
  cofounder: "spark",
  developer: "code",
  contributor: "users",
} as const;

export default async function TeamPage() {
  const db = await getDatabase();
  const groups: TeamGroup[] = ["cofounder", "developer", "contributor"];

  return (
    <div className="page">
      <div className="wrap">
        <header className="page-head">
          <p className="kicker">The people</p>
          <h1>Team, co-founder &amp; developer</h1>
          <p className="section-sub">
            The students who curate, build and verify this library. Profiles are managed from the
            admin panel — names, roles, bios, photos and links.
          </p>
        </header>

        {db.team.length === 0 ? (
          <div className="glass empty">
            <Icon name="users" />
            <p>Team profiles will appear here.</p>
          </div>
        ) : (
          groups.map((g) => {
            const members = db.team.filter((m) => m.group === g);
            if (members.length === 0) return null;
            return (
              <div key={g} style={{ marginBottom: 36 }}>
                <h2 style={{ fontSize: "1.1rem", marginBottom: 16 }}>{groupLabel[g]}</h2>
                <div className="grid grid-3">
                  {members.map((m) => (
                    <article key={m.id} className="card glass">
                      <div className="avatar">
                        {m.photo ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={m.photo} alt={m.name} />
                        ) : (
                          m.initials || groupIcon[g]
                        )}
                      </div>
                      <h3>{m.name}</h3>
                      <p className="role">{m.role}</p>
                      <p className="muted">{m.bio}</p>
                      {m.links.length > 0 && (
                        <div className="profile-links">
                          {m.links.map((l, i) => (
                            <a key={i} href={l.url} target="_blank" rel="noopener noreferrer">
                              {l.label}
                            </a>
                          ))}
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
