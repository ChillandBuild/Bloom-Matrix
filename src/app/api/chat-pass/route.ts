import { NextResponse, type NextRequest } from "next/server";
import { VISITOR_ID_RE, makePass, newVisitorId } from "@/lib/anrilPass";

/**
 * Hands the chat widget (src/components/AnrilChat.tsx) a signed pass for this
 * visitor. The visitor id lives in an httpOnly cookie so a returning visitor
 * keeps the same Anril memory, and the page can never ask us to sign an id of
 * its own choosing.
 *
 * Needs two Vercel env vars, both from Anril → Agents:
 *   ANRIL_COMPANION_KEY  secret key (acs_live_…), Keys tab. Server only.
 *   ANRIL_COMPANION_ID   the character's id, Install tab.
 * Without them this answers 503 and the chat bubble simply doesn't appear.
 */
export const dynamic = "force-dynamic";

const VISITOR_COOKIE = "bm_chat_visitor";
const VISITOR_COOKIE_MAX_AGE = 180 * 24 * 60 * 60;

export function GET(request: NextRequest) {
  const secretKey = process.env.ANRIL_COMPANION_KEY;
  const companionId = process.env.ANRIL_COMPANION_ID;
  if (!secretKey || !companionId) {
    return NextResponse.json(
      { error: "chat not configured" },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  const existing = request.cookies.get(VISITOR_COOKIE)?.value;
  const userId = existing && VISITOR_ID_RE.test(existing) ? existing : newVisitorId();
  const pass = makePass(secretKey, userId, Math.floor(Date.now() / 1000));

  const response = NextResponse.json(
    { companionId, ...pass },
    { headers: { "Cache-Control": "no-store" } },
  );
  if (userId !== existing) {
    response.cookies.set(VISITOR_COOKIE, userId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: VISITOR_COOKIE_MAX_AGE,
    });
  }
  return response;
}
