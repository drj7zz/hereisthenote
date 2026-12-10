"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";
import { Modal, Toast, EmptyState } from "@/components/admin/Modal";
import { useAdminData } from "@/components/admin/useAdminData";
import type { Assignment } from "@/lib/types";

export function AssignmentsManager() {
  const { db, loading, save, remove } = useAdminData();
  const [editing, setEditing] = useState<Partial<Assignment> | null>(null);
  const [toast, setToast] = useState<{ msg: string; err?: boolean } | null>(null);
  const [busy, setBusy] = useState(false);

  const blank = (): Partial<Assignment> => ({
    title: "",
    description: "",
    author: "",
    subject: "",
    url: "",
    year: new Date().getFullYear(),
    verified: true,
    order: 99,
  });

  function flash(msg: string, err = false) {
    setToast({ msg, err });
    setTimeout(() => setToast(null), 2500);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setBusy(true);
    try {
      await save("assignments", {
        ...editing,
        year: Number(editing.year) || new Date().getFullYear(),
        order: Number(editing.order) || 99,
      });
      setEditing(null);
      flash("Assignment saved");
    } catch (err) {
      flash((err as Error).message, true);
    } finally {
      setBusy(false);
    }
  }

  async function del(a: Assignment) {
    if (!confirm(`Delete "${a.title}"?`)) return;
    try {
      await remove("assignments", a.id);
      flash("Assignment deleted");
    } catch (err) {
      flash((err as Error).message, true);
    }
  }

  return (
    <>
      <div className="admin-head">
        <div>
          <h1>Assignments</h1>
          <p>Student work — written and published by verified students.</p>
        </div>
        <button className="btn btn-primary btn-sm" onClick={() => setEditing(blank())}>
          <Icon name="plus" style={{ width: 15, height: 15 }} /> New assignment
        </button>
      </div>

      {loading ? (
        <p className="muted">Loading…</p>
      ) : !db || db.assignments.length === 0 ? (
        <EmptyState text="No assignments yet." />
      ) : (
        <div className="glass table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Title</th>
                <th>Author</th>
                <th>Subject</th>
                <th>Year</th>
                <th>Verified</th>
                <th>Link</th>
                <th style={{ textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {db.assignments.map((a) => (
                <tr key={a.id}>
                  <td><strong>{a.title}</strong></td>
                  <td>{a.author}</td>
                  <td>{a.subject}</td>
                  <td>{a.year}</td>
                  <td>
                    {a.verified ? (
                      <span className="badge-verified">✓ Yes</span>
                    ) : (
                      <span className="status-pill soon">No</span>
                    )}
                  </td>
                  <td>
                    {a.url && a.url !== "#" ? (
                      <a href={a.url} target="_blank" rel="noopener noreferrer" className="link-arrow">
                        <Icon name="external" style={{ width: 14, height: 14 }} />
                      </a>
                    ) : (
                      <span className="meta">placeholder</span>
                    )}
                  </td>
                  <td>
                    <div className="row-actions">
                      <button className="btn btn-ghost btn-sm" onClick={() => setEditing(a)}>
                        <Icon name="edit" style={{ width: 14, height: 14 }} /> Edit
                      </button>
                      <button className="btn btn-danger btn-sm" onClick={() => del(a)}>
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
        <Modal title={editing.id ? "Edit assignment" : "New assignment"} onClose={() => setEditing(null)}>
          <form onSubmit={submit}>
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
            <div className="form-row">
              <div className="field">
                <label>Author (student)</label>
                <input
                  value={editing.author || ""}
                  onChange={(e) => setEditing({ ...editing, author: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Subject</label>
                <input
                  value={editing.subject || ""}
                  onChange={(e) => setEditing({ ...editing, subject: e.target.value })}
                />
              </div>
            </div>
            <div className="field">
              <label>Link (URL)</label>
              <input
                value={editing.url || ""}
                onChange={(e) => setEditing({ ...editing, url: e.target.value })}
                placeholder="https://…"
              />
            </div>
            <div className="form-row">
              <div className="field">
                <label>Year</label>
                <input
                  type="number"
                  value={editing.year ?? new Date().getFullYear()}
                  onChange={(e) => setEditing({ ...editing, year: Number(e.target.value) })}
                />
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
              <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <input
                  type="checkbox"
                  checked={Boolean(editing.verified)}
                  onChange={(e) => setEditing({ ...editing, verified: e.target.checked })}
                  style={{ width: "auto" }}
                />
                Verified student
              </label>
            </div>
            <div className="form-actions">
              <button className="btn btn-primary btn-sm" disabled={busy}>
                {busy ? "Saving…" : "Save assignment"}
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
