// ------------------------------------------------------------------
// Data store
//
// Uses MongoDB when MONGODB_URI is set. If it is not, it falls back to
// ./data/db.json so the site and admin panel work immediately for local
// preview. The fallback is NOT multi-user safe and NOT for production.
// ------------------------------------------------------------------
import "server-only";

import fs from "node:fs";
import path from "node:path";
import { MongoClient, type Collection, type Db } from "mongodb";

import { defaultDatabase } from "./defaults";
import type {
  Assignment,
  Database,
  Resource,
  Semester,
  Settings,
  TeamMember,
} from "./types";

type CollectionKey = "semesters" | "resources" | "assignments" | "team";

const URI = process.env.MONGODB_URI || "";
const DB_NAME = process.env.MONGODB_DB || "hereisthenote";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "db.json");

export function usingMongo(): boolean {
  return Boolean(URI);
}

/* ------------------------------ Mongo ------------------------------ */

let clientPromise: Promise<MongoClient> | null = null;

function getClient(): Promise<MongoClient> {
  if (!clientPromise) {
    clientPromise = new MongoClient(URI, { serverSelectionTimeoutMS: 5000 }).connect();
  }
  return clientPromise;
}

async function getDb(): Promise<Db> {
  const client = await getClient();
  return client.db(DB_NAME);
}

async function mongoCollection<T extends { id: string }>(
  key: CollectionKey,
): Promise<Collection<T>> {
  const db = await getDb();
  return db.collection<T>(key);
}

/* --------------------------- JSON file ---------------------------- */

function readJson(): Database {
  try {
    if (!fs.existsSync(DB_FILE)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
      fs.writeFileSync(DB_FILE, JSON.stringify(defaultDatabase, null, 2), "utf8");
      return structuredClone(defaultDatabase);
    }
    const raw = fs.readFileSync(DB_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<Database>;
    return {
      ...structuredClone(defaultDatabase),
      ...parsed,
      settings: { ...defaultDatabase.settings, ...(parsed.settings || {}) },
    };
  } catch {
    return structuredClone(defaultDatabase);
  }
}

function writeJson(db: Database): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), "utf8");
}

/* ------------------------------ Read ------------------------------ */

async function readList<T extends { id: string }>(
  key: CollectionKey,
  sortKey = "order",
): Promise<T[]> {
  if (usingMongo()) {
    const col = await mongoCollection<T>(key);
    const docs = (await col.find({}).toArray()) as T[];
    return docs.sort((a: any, b: any) =>
      (a[sortKey] ?? 0) - (b[sortKey] ?? 0),
    );
  }
  const db = readJson();
  const list = (db[key] as unknown as T[]).slice();
  return list.sort((a: any, b: any) => (a[sortKey] ?? 0) - (b[sortKey] ?? 0));
}

async function readSettings(): Promise<Settings> {
  if (usingMongo()) {
    const db = await getDb();
    const doc = (await db.collection("settings").findOne({ _id: "settings" as any })) as any;
    const { _id, ...rest } = doc || {};
    return { ...defaultDatabase.settings, ...(rest || {}) };
  }
  return readJson().settings;
}

export async function getDatabase(): Promise<Database> {
  const [semesters, resources, assignments, team, settings] = await Promise.all([
    readList<Semester>("semesters"),
    readList<Resource>("resources"),
    readList<Assignment>("assignments"),
    readList<TeamMember>("team"),
    readSettings(),
  ]);
  return { semesters, resources, assignments, team, settings };
}

/* ----------------------------- Write ------------------------------ */

type ListKey = CollectionKey;

export async function upsertItem<T extends { id: string }>(
  key: ListKey,
  item: T,
): Promise<T> {
  if (usingMongo()) {
    const col = await mongoCollection<any>(key);
    await col.updateOne({ id: item.id }, { $set: item }, { upsert: true });
    return item;
  }
  const db = readJson();
  const list = db[key] as unknown as T[];
  const idx = list.findIndex((x) => x.id === item.id);
  if (idx >= 0) list[idx] = item;
  else list.push(item);
  writeJson(db);
  return item;
}

export async function deleteItem(key: ListKey, id: string): Promise<void> {
  if (usingMongo()) {
    const col = await mongoCollection<any>(key);
    await col.deleteOne({ id });
  } else {
    const db = readJson();
    (db[key] as any[]) = (db[key] as any[]).filter((x) => x.id !== id);
    writeJson(db);
  }
  // Cascade: remove resources of a deleted semester.
  if (key === "semesters") {
    const resources = await readList<Resource>("resources");
    const orphans = resources.filter((r) => r.semesterId === id);
    for (const r of orphans) await deleteItem("resources", r.id);
  }
}

export async function saveSettings(settings: Settings): Promise<Settings> {
  const next = { ...settings, updatedAt: new Date().toISOString() };
  if (usingMongo()) {
    const db = await getDb();
    await db
      .collection("settings")
      .updateOne({ _id: "settings" as any }, { $set: next }, { upsert: true });
  } else {
    const db = readJson();
    db.settings = next;
    writeJson(db);
  }
  return next;
}

/* ---------------------------- Helpers ----------------------------- */

export function newId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now().toString(36)}-${rand}`;
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}
