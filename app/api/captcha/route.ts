import { NextResponse } from "next/server";
import { createHmac } from "crypto";

export const dynamic = "force-static";

if (process.env.NODE_ENV === "production" && !process.env.CAPTCHA_SECRET) {
  throw new Error("CAPTCHA_SECRET environment variable is required in production");
}
// Dev fallback: a stable constant so /api/captcha and /api/contact always agree
// even if they happen to be loaded as separate module instances.
// In production, set CAPTCHA_SECRET to a strong random value.
const SECRET = process.env.CAPTCHA_SECRET ?? "huadun-dev-only-not-secret";
const TTL_MS = 10 * 60 * 1000; // tokens expire after 10 minutes

function makeToken(a: number, b: number, ts: number): string {
  return createHmac("sha256", SECRET)
    .update(`${a}:${b}:${a + b}:${ts}`)
    .digest("hex");
}

export function GET() {
  const a = Math.floor(Math.random() * 10) + 1;
  const b = Math.floor(Math.random() * 10) + 1;
  const ts = Date.now();
  const token = makeToken(a, b, ts);
  return NextResponse.json({ a, b, ts, token });
}

export function verifyCaptcha(
  a: number, b: number, answer: number, ts: number, token: string
): boolean {
  if (Date.now() - ts > TTL_MS) return false; // expired
  const expected = makeToken(a, b, ts);
  return expected === token && answer === a + b;
}
