"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import { Toast } from "@/components/admin/Modal";
import { useAdminData } from "@/components/admin/useAdminData";
import type { PolicyBlock, Settings } from "@/lib/types";

export function SettingsManager() {
  const { db, loading, saveSettings } = useAdminData();
  const [form, setForm] = useState<Settings | null>(null);
  const [toast, setToast] = useState<{ msg: string; err?: boolean } | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (db && !form) setForm(db.settings);
  }, [db, form]);

  function set<K extends keyof Settings>(key: K, value: Settings[K]) {
    setForm((f) => (f ? { ...f, [key]: value } : f));
  }

  function setPolicy(i: number, patch: Partial<PolicyBlock>) {
    setForm((f) => {
      if (!f) return f;
      const policies = f.policies.map((p, idx) => (idx === i ? { ...p, ...patch } : p));
      return { ...f, policies };
    });
  }

  function addPolicy() {
    setForm((f) => (f ? { ...f, policies: [...f.policies, { title: "New policy", body: "" }] } : f));
  }

  function removePolicy(i: number) {
    setForm((f) => (f ? { ...f, policies: f.policies.filter((_, idx) => idx !== i) } : f));
  }

  function flash(msg: string, err = false) {
    setToast({ msg, err });
    setTimeout(() => setToast(null), 2600);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form) return;
    setBusy(true);
    try {
      await saveSettings(form as unknown as Record<string, unknown>);
      flash("Settings saved");
    } catch (err) {
      flash((err as Error).message, true);
    } finally {
      setBusy(false);
    }
  }

  if (loading || !form) return <p className="muted">Loading…</p>;

  return (
    <>
      <div className="admin-head">
        <div>
          <h1>Site settings</h1>
          <p>Site identity, hero copy, contact details and policy text.</p>
        </div>
        <button className="btn btn-primary btn-sm" onClick={submit} disabled={busy}>
          {busy ? "Saving…" : "Save changes"}
        </button>
      </div>

      <form onSubmit={submit} className="grid" style={{ gap: 22 }}>
        <div className="glass" style={{ padding: 24 }}>
          <h3 style={{ marginBottom: 16 }}>Identity &amp; contact</h3>
          <div className="form-row">
            <div className="field">
              <label>Site name</label>
              <input value={form.siteName} onChange={(e) => set("siteName", e.target.value)} />
            </div>
            <div className="field">
              <label>College</label>
              <input value={form.college} onChange={(e) => set("college", e.target.value)} />
            </div>
          </div>
          <div className="form-row">
            <div className="field">
              <label>Location</label>
              <input value={form.location} onChange={(e) => set("location", e.target.value)} />
            </div>
            <div className="field">
              <label>Programme</label>
              <input value={form.programme} onChange={(e) => set("programme", e.target.value)} />
            </div>
          </div>
          <div className="form-row">
            <div className="field">
              <label>Email</label>
              <input value={form.email} onChange={(e) => set("email", e.target.value)} />
            </div>
            <div className="field">
              <label>Contribution form URL</label>
              <input
                value={form.contributionFormUrl}
                onChange={(e) => set("contributionFormUrl", e.target.value)}
                placeholder="https://forms.gle/…"
              />
            </div>
          </div>
        </div>

        <div className="glass" style={{ padding: 24 }}>
          <h3 style={{ marginBottom: 16 }}>Homepage</h3>
          <div className="form-row">
            <div className="field">
              <label>Hero headline</label>
              <input value={form.heroHeadline} onChange={(e) => set("heroHeadline", e.target.value)} />
            </div>
            <div className="field">
              <label>Hero accent (gradient line)</label>
              <input value={form.heroAccent} onChange={(e) => set("heroAccent", e.target.value)} />
            </div>
          </div>
          <div className="field">
            <label>Hero sub-text</label>
            <textarea value={form.heroSub} onChange={(e) => set("heroSub", e.target.value)} />
          </div>
          <div className="field">
            <label>Notice banner</label>
            <textarea value={form.notice} onChange={(e) => set("notice", e.target.value)} />
          </div>
          <div className="form-row">
            <div className="field">
              <label>Public site URL</label>
              <input value={form.siteUrl} onChange={(e) => set("siteUrl", e.target.value)} />
            </div>
            <div className="field">
              <label>OG image URL</label>
              <input value={form.ogImage} onChange={(e) => set("ogImage", e.target.value)} />
            </div>
          </div>
        </div>

        <div className="glass" style={{ padding: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h3>Policy &amp; agreements</h3>
            <button type="button" className="btn btn-ghost btn-sm" onClick={addPolicy}>
              <Icon name="plus" style={{ width: 14, height: 14 }} /> Add block
            </button>
          </div>
          <div className="grid" style={{ gap: 16, marginTop: 16 }}>
            {form.policies.map((p, i) => (
              <div key={i} className="glass" style={{ padding: 18, borderRadius: 14 }}>
                <div className="field">
                  <label>Title</label>
                  <input value={p.title} onChange={(e) => setPolicy(i, { title: e.target.value })} />
                </div>
                <div className="field">
                  <label>Body</label>
                  <textarea value={p.body} onChange={(e) => setPolicy(i, { body: e.target.value })} />
                </div>
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => removePolicy(i)}
                >
                  <Icon name="trash" style={{ width: 14, height: 14 }} /> Remove block
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="form-actions">
          <button className="btn btn-primary" disabled={busy}>
            {busy ? "Saving…" : "Save changes"}
          </button>
        </div>
      </form>

      {toast && <Toast message={toast.msg} isError={toast.err} />}
    </>
  );
}
