import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

import { isRole, profiles, type Account } from "./account";

const sessionCookie = "soldiers_session";
const duration = 8 * 60 * 60;

export function sameValue(first: string, second: string) {
  const digest = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(digest(first), digest(second));
}

function sign(payload: string, secret: string) {
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

export function getSessionSecret() {
  const secret = process.env.SOLDIERS_SESSION_SECRET;
  return secret && secret.length >= 32 ? secret : undefined;
}

export async function openSession(secret: string, account: Account) {
  const expiresAt = Math.floor(Date.now() / 1000) + duration;
  const payload = [expiresAt, account.role, randomBytes(18).toString("base64url")].join(".");
  const jar = await cookies();
  jar.set(sessionCookie, [payload, sign(payload, secret)].join("."), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: duration,
    path: "/",
  });
}

export async function getAccount(): Promise<Account | null> {
  const secret = getSessionSecret();
  const token = (await cookies()).get(sessionCookie)?.value;
  if (!secret || !token) return null;

  const [expiresAt, role, nonce, signature, extra] = token.split(".");
  if (extra !== undefined || !nonce || !signature || !isRole(role)) return null;
  if (!(Number(expiresAt) > Math.floor(Date.now() / 1000))) return null;
  if (!sameValue(signature, sign([expiresAt, role, nonce].join("."), secret))) return null;

  return profiles[role];
}

export async function closeSession() {
  (await cookies()).delete(sessionCookie);
}
