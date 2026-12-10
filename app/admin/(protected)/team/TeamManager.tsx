"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";
import { Modal, Toast, EmptyState } from "@/components/admin/Modal";
import { useAdminData } from "@/components/admin/useAdminData";
import type { TeamGroup, TeamMember } from "@/lib/types";

const groups: { value: TeamGroup; label: string }[] = [
  { value: "cofounder", label: "Co-founder" },
  { value: "developer", label: "Developer" },
  { value: "contributor", label: "Contributor" },
];

export function TeamManager() {
  const { db, loading, save, remove } = useAdminData();
  const [editing, setEditing] = useState<Partial<TeamMember> | null>(null);
  const [linksText, setLinksText] = useState("");
  const [toast, setToast] = useState<{ msg: string; err?: boolean } | null>(null);
  const [busy, setBusy] = useState(false);

  const blank = (): Partial<TeamMember> => ({
    name: "",
    role: "",
    bio: "",
    initials: "",
    photo: "",
    group: "contributor",
    links: [],
    order: 99,
  });

  function open(m?: TeamMember) {
    const item = m ?? blank();
    setEditing(item);
    setLinksText((item.links ?? []).map((l) => `${l.label} | ${l.url}`).join("\n"));
  }

  function flash(msg: string, err = false) {
    setToast({ msg, err });
    setTimeout(() => setToast(null), 2500);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setBusy(true);
    try {
      const links = linksText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
          const [label, url] = line.split("|").map((s) => s.trim());
          return { label: label || "Link", url: url || "#" };
        });
      await save("team", { ...editing, links, order: Number(editing.order) || 99 });
      setEditing(null);
      flash("Profile saved");
    } catch (err) {
      flash((err as Error).message, true);
    } finally {
      setBusy(false);
    }
  }

  async function del(m: TeamMember) {
    if (!confirm(`Delete "${m.name}"?`)) return;
    try {
      await remove("team", m.id);
      flash("Profile deleted");
    } catch (err) {
      flash((err as Error).message, true);
    }
  }

  const groupLabel = (g: TeamGroup) => groups.find((x) => x.value === g)?.label || g;

  return (
    <>
      <div className="admin-head">
        <div>
          <h1>Team &amp; founders</h1>
          <p>Co-founder, developer and contributor profiles shown on the Team page.</p>
        </div>
        <button className="btn btn-primary btn-sm" onClick={() => open()}>
          <Icon name="plus" style={{ width: 15, height: 15 }} /> New profile
        </button>
      </div>

      {loading ? (
        <p className="muted">Loading…</p>
      ) : !db || db.team.length === 0 ? (
        <EmptyState text="No team profiles yet." />
      ) : (
        <div className="glass table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Name</th>
                <th>Role</th>
                <th>Group</th>
                <th>Links</th>
                <th style={{ textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {db.team.map((m) => (
                <tr key={m.id}>
                  <td>
                    <strong>{m.name}</strong>
                  </td>
                  <td>{m.role}</td>
                  <td>
                    <span className="status-pill soon">{groupLabel(m.group)}</span>
                  </td>
                  <td>{m.links.length}</td>
                  <td>
                    <div className="row-actions">
                      <button className="btn btn-ghost btn-sm" onClick={() => open(m)}>
                        <Icon name="edit" style={{ width: 14, height: 14 }} /> Edit
                      </button>
                      <button className="btn btn-danger btn-sm" onClick={() => del(m)}>
                        <Icon name="trash" style={{ width: 14, height: 14 }} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editing && (
        <Modal title={editing.id ? "Edit profile" : "New profile"} onClose={() => setEditing(null)}>
          <form onSubmit={submit}>
            <div className="form-row">
              <div className="field">
                <label>Name</label>
                <input
                  value={editing.name || ""}
                  onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                  required
                />
              </div>
              <div className="field">
                <label>Group</label>
                <select
                  value={editing.group || "contributor"}
                  onChange={(e) => setEditing({ ...editing, group: e.target.value as TeamGroup })}
                >
                  {groups.map((g) => (
                    <option key={g.value} value={g.value}>{g.label}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="field">
              <label>Role</label>
              <input
                value={editing.role || ""}
                onChange={(e) => setEditing({ ...editing, role: e.target.value })}
                placeholder="Co-founder · Curation"
              />
            </div>
            <div className="field">
              <label>Bio</label>
              <textarea
                value={editing.bio || ""}
                onChange={(e) => setEditing({ ...editing, bio: e.target.value })}
              />
            </div>
            <div className="form-row">
              <div className="field">
                <label>Initials (shown if no photo)</label>
                <input
                  value={editing.initials || ""}
                  onChange={(e) => setEditing({ ...editing, initials: e.target.value })}
                  placeholder="CF"
                  maxLength={3}
                />
              </div>
              <div className="field">
                <label>Photo URL (optional)</label>
                <input
                  value={editing.photo || ""}
                  onChange={(e) => setEditing({ ...editing, photo: e.target.value })}
                  placeholder="https://…/photo.jpg"
                />
              </div>
            </div>
            <div className="field">
              <label>Links</label>
              <textarea
                value={linksText}
                onChange={(e) => setLinksText(e.target.value)}
                placeholder={"Email | mailto:you@example.com\nGitHub | https://github.com/you"}
                style={{ minHeight: 90 }}
              />
              <span className="hint">One per line as <code>Label | URL</code>.</span>
            </div>
            <div className="field">
              <label>Order</label>
              <input
                type="number"
                value={editing.order ?? 99}
                onChange={(e) => setEditing({ ...editing, order: Number(e.target.value) })}
              />
            </div>
            <div className="form-actions">
              <button className="btn btn-primary btn-sm" disabled={busy}>
                {busy ? "Saving…" : "Save profile"}
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setEditing(null)}>
                Cancel
              </button>
            </div>
          </form>
        </Modal>
      )}

      {toast && <Toast message={toast.msg} isError={toast.err} />}
    </>
  );
}
