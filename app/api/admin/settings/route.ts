import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { defaultDatabase } from "@/lib/defaults";
import { saveSettings } from "@/lib/store";
import type { Settings } from "@/lib/types";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const settings: Settings = { ...defaultDatabase.settings, ...body };
  const saved = await saveSettings(settings);
  return NextResponse.json({ ok: true, settings: saved });
}
