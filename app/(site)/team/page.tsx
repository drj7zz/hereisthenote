import type { Metadata } from "next";
import { getDatabase } from "@/lib/store";
import type { TeamGroup } from "@/lib/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Team",
  description: "Meet the students behind Here Is The Note.",
};

const groupLabel: Record<TeamGroup, string> = {
  cofounder: "Founders",
  developer: "Development",
  contributor: "Contributors",
};

export default async function TeamPage() {
  const db = await getDatabase();
  const groups: TeamGroup[] = ["cofounder", "developer", "contributor"];

  return (
    <div className="page">
      <div className="wrap">
        <header className="page-head">
          <p className="kicker">People</p>
          <h1>Our team</h1>
          <p className="section-sub">The students who maintain this library.</p>
        </header>

        {db.team.length === 0 ? (
          <p className="empty">Team profiles coming soon.</p>
        ) : (
          groups.map((group) => {
            const members = db.team.filter((member) => member.group === group);
            if (members.length === 0) return null;

            return (
              <section key={group} className="team-group">
                <h2>{groupLabel[group]}</h2>
                <div className="grid grid-3">
                  {members.map((member) => {
                    const initials =
                      member.initials ||
                      member.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();

                    return (
                      <article key={member.id} className="card team-member">
                        <div className="avatar">
                          {member.photo ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={member.photo} alt={member.name} />
                          ) : (
                            initials
                          )}
                        </div>
                        <h3>{member.name}</h3>
                        {member.role && <p className="role">{member.role}</p>}
                        {member.bio && <p className="muted">{member.bio}</p>}
                        {member.links.length > 0 && (
                          <div className="profile-links">
                            {member.links.map((link, index) => (
                              <a key={index} href={link.url} target="_blank" rel="noopener noreferrer">
                                {link.label} ↗
                              </a>
                            ))}
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })
        )}
      </div>
    </div>
  );
}
