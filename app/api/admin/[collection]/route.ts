import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { deleteItem, newId, upsertItem } from "@/lib/store";

const KEYS = ["semesters", "resources", "assignments", "team"] as const;
type Key = (typeof KEYS)[number];

const PREFIX: Record<Key, string> = {
  semesters: "sem",
  resources: "res",
  assignments: "asg",
  team: "team",
};

function isKey(k: string): k is Key {
  return (KEYS as readonly string[]).includes(k);
}

export async function POST(
  req: Request,
  { params }: { params: Promise<{ collection: string }> },
) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { collection } = await params;
  if (!isKey(collection)) {
    return NextResponse.json({ error: "Unknown collection" }, { status: 404 });
  }

  const body = await req.json().catch(() => ({}));
  const now = new Date().toISOString();

  const item = {
    ...body,
    id: body.id || newId(PREFIX[collection]),
    createdAt: body.createdAt || now,
    updatedAt: now,
  };

  await upsertItem(collection, item);
  return NextResponse.json({ ok: true, item });
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ collection: string }> },
) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { collection } = await params;
  if (!isKey(collection)) {
    return NextResponse.json({ error: "Unknown collection" }, { status: 404 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  await deleteItem(collection, id);
  return NextResponse.json({ ok: true });
}
