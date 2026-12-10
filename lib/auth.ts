// Simple signed-cookie session for the admin panel.
// No third-party auth library — a compact HMAC token is enough for one admin.
import "server-only";

import crypto from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "hin_session";
const MAX_AGE = 60 * 60 * 8; // 8 hours

function secret(): string {
  return process.env.AUTH_SECRET || "dev-only-insecure-secret-change-me";
}

function sign(payload: string): string {
  return crypto.createHmac("sha256", secret()).update(payload).digest("base64url");
}

function makeToken(user: string): string {
  const exp = Date.now() + MAX_AGE * 1000;
  const payload = Buffer.from(JSON.stringify({ user, exp })).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

function verifyToken(token: string | undefined): { user: string } | null {
  if (!token || !token.includes(".")) return null;
  const [payload, sig] = token.split(".");
  if (sign(payload) !== sig) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (!data.exp || data.exp < Date.now()) return null;
    return { user: data.user };
  } catch {
    return null;
  }
}

export function checkCredentials(username: string, password: string): boolean {
  const u = process.env.ADMIN_USERNAME || "admin";
  const p = process.env.ADMIN_PASSWORD || "change-me-please";
  // constant-time-ish compare
  const a = Buffer.from(`${username}:${password}`);
  const b = Buffer.from(`${u}:${p}`);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export async function createSession(username: string): Promise<void> {
  const jar = await cookies();
  jar.set(COOKIE, makeToken(username), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function destroySession(): Promise<void> {
  const jar = await cookies();
  jar.delete(COOKIE);
}

export async function getSession(): Promise<{ user: string } | null> {
  const jar = await cookies();
  return verifyToken(jar.get(COOKIE)?.value);
}
