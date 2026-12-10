"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";
import { Modal, Toast, EmptyState } from "@/components/admin/Modal";
import { useAdminData } from "@/components/admin/useAdminData";
import type { Semester, Status } from "@/lib/types";

const blank = (): Partial<Semester> => ({
  title: "",
  slug: "",
  year: 1,
  term: 1,
  status: "soon",
  collection: "Collection A",
  description: "",
  order: 99,
});

export function SemestersManager() {
  const { db, loading, save, remove } = useAdminData();
  const [editing, setEditing] = useState<Partial<Semester> | null>(null);
  const [toast, setToast] = useState<{ msg: string; err?: boolean } | null>(null);
  const [busy, setBusy] = useState(false);

  function flash(msg: string, err = false) {
    setToast({ msg, err });
    setTimeout(() => setToast(null), 2500);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setBusy(true);
    try {
      const slug =
        editing.slug?.trim() ||
        (editing.title || "")
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "");
      await save("semesters", { ...editing, slug, order: Number(editing.order) || 99 });
      setEditing(null);
      flash("Semester saved");
    } catch (err) {
      flash((err as Error).message, true);
    } finally {
      setBusy(false);
    }
  }

  async function del(s: Semester) {
    if (!confirm(`Delete "${s.title}"? Its resources will also be removed.`)) return;
    try {
      await remove("semesters", s.id);
      flash("Semester deleted");
    } catch (err) {
      flash((err as Error).message, true);
    }
  }

  return (
    <>
      <div className="admin-head">
        <div>
          <h1>Semesters</h1>
          <p>Add a new semester and control whether it is live or coming soon.</p>
        </div>
        <button className="btn btn-primary btn-sm" onClick={() => setEditing(blank())}>
          <Icon name="plus" style={{ width: 15, height: 15 }} /> New semester
        </button>
      </div>

      {loading ? (
        <p className="muted">Loading…</p>
      ) : !db || db.semesters.length === 0 ? (
        <EmptyState text="No semesters yet. Add the first one." />
      ) : (
        <div className="glass table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Title</th>
                <th>Slug</th>
                <th>Year / Term</th>
                <th>Collection</th>
                <th>Status</th>
                <th style={{ textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {db.semesters.map((s) => (
                <tr key={s.id}>
                  <td><strong>{s.title}</strong></td>
                  <td><span className="mono">/materials/{s.slug}</span></td>
                  <td>{s.year} / {s.term}</td>
                  <td>{s.collection}</td>
                  <td>
                    <span className={`status-pill ${s.status}`}>{s.status}</span>
                  </td>
                  <td>
                    <div className="row-actions">
                      <button className="btn btn-ghost btn-sm" onClick={() => setEditing(s)}>
                        <Icon name="edit" style={{ width: 14, height: 14 }} /> Edit
                      </button>
                      <button className="btn btn-danger btn-sm" onClick={() => del(s)}>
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
        <Modal title={editing.id ? "Edit semester" : "New semester"} onClose={() => setEditing(null)}>
          <form onSubmit={submit}>
            <div className="field">
              <label>Title</label>
              <input
                value={editing.title || ""}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                placeholder="1st Year · 1st Semester"
                required
              />
            </div>
            <div className="field">
              <label>Slug</label>
              <input
                value={editing.slug || ""}
                onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                placeholder="1st-year-1st-semester"
              />
              <span className="hint">URL: /materials/&lt;slug&gt; — leave blank to auto-generate.</span>
            </div>
            <div className="form-row">
              <div className="field">
                <label>Year</label>
                <input
                  type="number"
                  min={1}
                  value={editing.year ?? 1}
                  onChange={(e) => setEditing({ ...editing, year: Number(e.target.value) })}
                />
              </div>
              <div className="field">
                <label>Term</label>
                <input
                  type="number"
                  min={1}
                  value={editing.term ?? 1}
                  onChange={(e) => setEditing({ ...editing, term: Number(e.target.value) })}
                />
              </div>
            </div>
            <div className="form-row">
              <div className="field">
                <label>Status</label>
                <select
                  value={editing.status || "soon"}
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
            <div className="field">
              <label>Collection</label>
              <input
                value={editing.collection || ""}
                onChange={(e) => setEditing({ ...editing, collection: e.target.value })}
                placeholder="Collection A"
              />
            </div>
            <div className="field">
              <label>Description</label>
              <textarea
                value={editing.description || ""}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
              />
            </div>
            <div className="form-actions">
              <button className="btn btn-primary btn-sm" disabled={busy}>
                {busy ? "Saving…" : "Save semester"}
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
