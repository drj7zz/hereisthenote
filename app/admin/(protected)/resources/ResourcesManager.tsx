"use client";

import { useMemo, useState } from "react";
import { Icon } from "@/components/Icon";
import { Modal, Toast, EmptyState } from "@/components/admin/Modal";
import { useAdminData } from "@/components/admin/useAdminData";
import type { Resource, ResourceType, Status } from "@/lib/types";

const types: ResourceType[] = ["notes", "pdf", "lab", "past-paper", "syllabus", "other"];

export function ResourcesManager() {
  const { db, loading, save, remove } = useAdminData();
  const [editing, setEditing] = useState<Partial<Resource> | null>(null);
  const [filter, setFilter] = useState<string>("all");
  const [toast, setToast] = useState<{ msg: string; err?: boolean } | null>(null);
  const [busy, setBusy] = useState(false);

  const semesters = db?.semesters ?? [];

  const blank = (): Partial<Resource> => ({
    semesterId: semesters[0]?.id || "",
    code: "",
    title: "",
    description: "",
    type: "notes",
    url: "",
    status: "live",
    order: 99,
  });

  const rows = useMemo(() => {
    const list = db?.resources ?? [];
    return filter === "all" ? list : list.filter((r) => r.semesterId === filter);
  }, [db, filter]);

  const semName = (id: string) => semesters.find((s) => s.id === id)?.title || "—";

  function flash(msg: string, err = false) {
    setToast({ msg, err });
    setTimeout(() => setToast(null), 2500);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    if (!editing.semesterId) return flash("Pick a semester first", true);
    setBusy(true);
    try {
      await save("resources", { ...editing, order: Number(editing.order) || 99 });
      setEditing(null);
      flash("Resource saved");
    } catch (err) {
      flash((err as Error).message, true);
    } finally {
      setBusy(false);
    }
  }

  async function del(r: Resource) {
    if (!confirm(`Delete "${r.title}"?`)) return;
    try {
      await remove("resources", r.id);
      flash("Resource deleted");
    } catch (err) {
      flash((err as Error).message, true);
    }
  }

  return (
    <>
      <div className="admin-head">
        <div>
          <h1>Resources</h1>
          <p>Subject notes, PDFs and links — grouped by semester.</p>
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            style={{ maxWidth: 220 }}
            aria-label="Filter by semester"
          >
            <option value="all">All semesters</option>
            {semesters.map((s) => (
              <option key={s.id} value={s.id}>{s.title}</option>
            ))}
          </select>
          <button
            className="btn btn-primary btn-sm"
            onClick={() => setEditing(blank())}
            disabled={semesters.length === 0}
          >
            <Icon name="plus" style={{ width: 15, height: 15 }} /> New resource
          </button>
        </div>
      </div>

      {semesters.length === 0 && (
        <div className="notice glass" style={{ marginTop: 0 }}>
          <span className="notice-icon" aria-hidden="true">!</span>
          <p>Create a semester first, then add resources to it.</p>
        </div>
      )}

      {loading ? (
        <p className="muted">Loading…</p>
      ) : rows.length === 0 ? (
        <EmptyState text="No resources here yet." />
      ) : (
        <div className="glass table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Title</th>
                <th>Code</th>
                <th>Semester</th>
                <th>Type</th>
                <th>Status</th>
                <th>Link</th>
                <th style={{ textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td><strong>{r.title}</strong></td>
                  <td><span className="code">{r.code}</span></td>
                  <td>{semName(r.semesterId)}</td>
                  <td>{r.type}</td>
                  <td><span className={`status-pill ${r.status}`}>{r.status}</span></td>
                  <td>
                    {r.url && r.url !== "#" ? (
                      <a href={r.url} target="_blank" rel="noopener noreferrer" className="link-arrow">
                        <Icon name="external" style={{ width: 14, height: 14 }} />
                      </a>
                    ) : (
                      <span className="meta">placeholder</span>
                    )}
                  </td>
                  <td>
                    <div className="row-actions">
                      <button className="btn btn-ghost btn-sm" onClick={() => setEditing(r)}>
                        <Icon name="edit" style={{ width: 14, height: 14 }} /> Edit
                      </button>
                      <button className="btn btn-danger btn-sm" onClick={() => del(r)}>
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
        <Modal title={editing.id ? "Edit resource" : "New resource"} onClose={() => setEditing(null)}>
          <form onSubmit={submit}>
            <div className="field">
              <label>Semester</label>
              <select
                value={editing.semesterId || ""}
                onChange={(e) => setEditing({ ...editing, semesterId: e.target.value })}
                required
              >
                <option value="" disabled>Select semester</option>
                {semesters.map((s) => (
                  <option key={s.id} value={s.id}>{s.title}</option>
                ))}
              </select>
            </div>
            <div className="form-row">
              <div className="field">
                <label>Code</label>
                <input
                  value={editing.code || ""}
                  onChange={(e) => setEditing({ ...editing, code: e.target.value })}
                  placeholder="BIT101"
                />
              </div>
              <div className="field">
                <label>Type</label>
                <select
                  value={editing.type || "notes"}
                  onChange={(e) => setEditing({ ...editing, type: e.target.value as ResourceType })}
                >
                  {types.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="field">
              <label>Title</label>
              <input
                value={editing.title || ""}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                required
              />
            </div>
            <div className="field">
              <label>Description</label>
              <textarea
                value={editing.description || ""}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
              />
            </div>
            <div className="field">
              <label>Link (URL)</label>
              <input
                value={editing.url || ""}
                onChange={(e) => setEditing({ ...editing, url: e.target.value })}
                placeholder="https://drive.google.com/…"
              />
              <span className="hint">A single clean link. Use # while it is a placeholder.</span>
            </div>
            <div className="form-row">
              <div className="field">
                <label>Status</label>
                <select
                  value={editing.status || "live"}
                  onChange={(e) => setEditing({ ...editing, status: e.target.value as Status })}
                >
                  <option value="live">Live</option>
                  <option value="soon">Coming soon</option>
                </select>
              </div>
              <div className="field">
                <label>Order</label>
                <input
                  type="number"
                  value={editing.order ?? 99}
                  onChange={(e) => setEditing({ ...editing, order: Number(e.target.value) })}
                />
              </div>
            </div>
            <div className="form-actions">
              <button className="btn btn-primary btn-sm" disabled={busy}>
                {busy ? "Saving…" : "Save resource"}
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
