// Optional: seed MongoDB with the default data.
// Usage:  node scripts/seed.mjs
// Requires MONGODB_URI (read from .env.local or the environment).
import fs from "node:fs";
import path from "node:path";

function loadEnv() {
  for (const file of [".env.local", ".env"]) {
    const p = path.join(process.cwd(), file);
    if (!fs.existsSync(p)) continue;
    const text = fs.readFileSync(p, "utf8");
    for (const line of text.split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/i);
      if (m && !process.env[m[1]]) {
        process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
      }
    }
  }
}

loadEnv();

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || "hereisthenote";

if (!uri) {
  console.error("MONGODB_URI is not set. Add it to .env.local first.");
  process.exit(1);
}

const { MongoClient } = await import("mongodb");
const { defaultDatabase } = await import("../lib/defaults.ts");

const client = await new MongoClient(uri).connect();
const db = client.db(dbName);

for (const key of ["semesters", "resources", "assignments", "team"]) {
  const col = db.collection(key);
  for (const doc of defaultDatabase[key]) {
    await col.updateOne({ id: doc.id }, { $set: doc }, { upsert: true });
  }
  console.log(`seeded ${key}: ${defaultDatabase[key].length}`);
}

await db
  .collection("settings")
  .updateOne({ _id: "settings" }, { $set: defaultDatabase.settings }, { upsert: true });
console.log("seeded settings");

await client.close();
console.log("done.");
