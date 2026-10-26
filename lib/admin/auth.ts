import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

// Simple password gate for /admin. If your CRM already has authentication,
// replace isAdmin() with your own session check: every action calls it.
const COOKIE = "suntrail_admin";
const MAX_AGE = 60 * 60 * 8; // 8 hours

const sign = (value: string) =>
  createHmac("sha256", process.env.ADMIN_SESSION_SECRET ?? "")
    .update(value)
    .digest("hex");

const safeEqual = (a: string, b: string) =>
  timingSafeEqual(
    createHash("sha256").update(a).digest(),
    createHash("sha256").update(b).digest(),
  );

export function passwordMatches(input: string) {
  const password = process.env.ADMIN_PASSWORD;
  return !!password && safeEqual(input, password);
}

export async function startSession() {
  const expires = String(Date.now() + MAX_AGE * 1000);
  (await cookies()).set(COOKIE, `${expires}.${sign(expires)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: MAX_AGE,
  });
}

export async function endSession() {
  (await cookies()).delete({ name: COOKIE, path: "/admin" });
}

export async function isAdmin() {
  if (!process.env.ADMIN_SESSION_SECRET) return false;
  const value = (await cookies()).get(COOKIE)?.value;
  const [expires, signature] = value?.split(".") ?? [];
  if (!expires || !signature) return false;
  return safeEqual(signature, sign(expires)) && Number(expires) > Date.now();
}
