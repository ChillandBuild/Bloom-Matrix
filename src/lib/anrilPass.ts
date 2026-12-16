import { createHash, createHmac, randomUUID } from "node:crypto";

/**
 * Signed "chat pass" for the Anril Agents website widget.
 *
 * The widget only talks to a visitor whose id our server has signed with the
 * secret key (acs_live_…). Anril checks it the same way
 * (anril-AI backend/app/companion/keys.py):
 *
 *   signing_key = sha256_hex(secret_key)
 *   signature   = hmac_sha256_hex(signing_key, `${exp}.${user_id}`)
 *
 * The key never leaves the server; the browser only gets the id, the expiry
 * and the signature.
 */

/** Keep passes short-lived: a copied pass only works until it expires. Anril refuses more than 30 days. */
export const PASS_LIFETIME_SECONDS = 60 * 60;

/** Anonymous visitor ids we hand out. Fits Anril's user-id rule (letters, digits, _ . @ : -). */
export const VISITOR_ID_RE = /^visitor-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

export function newVisitorId(): string {
  return `visitor-${randomUUID()}`;
}

export function signVisitor(secretKey: string, userId: string, exp: number): string {
  const signingKey = createHash("sha256").update(secretKey).digest("hex");
  return createHmac("sha256", signingKey).update(`${exp}.${userId}`).digest("hex");
}

export type ChatPass = { userId: string; exp: number; signature: string };

export function makePass(secretKey: string, userId: string, nowSeconds: number): ChatPass {
  const exp = nowSeconds + PASS_LIFETIME_SECONDS;
  return { userId, exp, signature: signVisitor(secretKey, userId, exp) };
}
