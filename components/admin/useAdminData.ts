"use client";

import { useCallback, useEffect, useState } from "react";
import type { Database } from "@/lib/types";

type Collection = "semesters" | "resources" | "assignments" | "team";

export function useAdminData() {
  const [db, setDb] = useState<Database | null>(null);
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin", { cache: "no-store" });
      if (res.status === 401) {
        window.location.href = "/admin/login";
        return;
      }
      const data = await res.json();
      setDb(data);
    } catch (e) {
      setError("Could not load data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const save = useCallback(
    async (collection: Collection, item: Record<string, unknown>) => {
      const res = await fetch(`/api/admin/${collection}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item),
      });
      if (!res.ok) throw new Error((await res.json()).error || "Save failed");
      await load();
    },
    [load],
  );

  const remove = useCallback(
    async (collection: Collection, id: string) => {
      const res = await fetch(`/api/admin/${collection}?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error((await res.json()).error || "Delete failed");
      await load();
    },
    [load],
  );

  const saveSettings = useCallback(async (settings: Record<string, unknown>) => {
    const res = await fetch("/api/admin/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    if (!res.ok) throw new Error((await res.json()).error || "Save failed");
    await load();
  }, [load]);

  return { db, loading, error, reload: load, save, remove, saveSettings };
}
