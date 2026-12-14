import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
const cookieName = "portfolio-owner";
const lifetime = 8 * 3600;
function secret() {
  return process.env.PORTFOLIO_ADMIN_KEY || "";
}
export function ownerConfigured() {
  return secret().length >= 32;
}
function equal(a: string, b: string) {
  const hash = (s: string) => createHash("sha256").update(s).digest();
  return timingSafeEqual(hash(a), hash(b));
}
function signature(expiry: string) {
  return createHmac("sha256", secret())
    .update("owner-session:" + expiry)
    .digest("hex");
}
export async function authenticate(key: string) {
  if (!ownerConfigured() || !equal(key, secret())) return false;
  const expiry = String(Math.floor(Date.now() / 1000) + lifetime);
  (await cookies()).set(cookieName, expiry + "." + signature(expiry), {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    maxAge: lifetime,
    path: "/admin",
  });
  return true;
}
export async function isOwner() {
  if (!ownerConfigured()) return false;
  const token = (await cookies()).get(cookieName)?.value || "";
  const [expiry, mac] = token.split(".");
  return (
    /^\d{10}$/.test(expiry) &&
    Number(expiry) > Date.now() / 1000 &&
    equal(signature(expiry), mac || "")
  );
}
export async function endSession() {
  (await cookies()).delete({ name: cookieName, path: "/admin" });
}
