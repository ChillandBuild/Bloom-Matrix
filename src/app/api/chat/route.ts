import { NextResponse } from "next/server";
import { REPLY_FORMAT, chatRequestSchema, createRateLimiter, toChatReply } from "@/lib/chat";
import { CONTACT_EMAIL } from "@/lib/site";

/**
 * Website chat → Anril's server-to-server /chat. Anril answers from the
 * Bloom Matrix documents linked to the character in Agents → Characters.
 *
 * Env (Vercel): ANRIL_COMPANION_KEY (acs_live_..., from Agents → Keys; server
 * only, never NEXT_PUBLIC), ANRIL_COMPANION_ID (the character's id, from
 * Agents → Install), optional ANRIL_API_BASE. Without both, the layout does
 * not render the widget and this route answers 503.
 *
 * Every message is a paid AI call on our Anril plan and Anril has no daily cap
 * for client keys, so we brake per IP here. Anril also limits each visitor to
 * 20 messages a minute.
 */

export const maxDuration = 60;

const API_BASE = (process.env.ANRIL_API_BASE || "https://api.anrilaitech.com").replace(/\/+$/, "");
const FALLBACK = `Sorry, I can't answer right now. Please email ${CONTACT_EMAIL} or message us on WhatsApp.`;

const perMinute = createRateLimiter(8, 60_000);
const perDay = createRateLimiter(60, 24 * 3600_000);

function clientIp(request: Request): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

export async function POST(request: Request) {
  const key = process.env.ANRIL_COMPANION_KEY;
  const companionId = process.env.ANRIL_COMPANION_ID;
  if (!key || !companionId) {
    return NextResponse.json({ error: FALLBACK }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const parsed = chatRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid request." }, { status: 400 });
  }

  const ip = clientIp(request);
  if (!perMinute(ip) || !perDay(ip)) {
    return NextResponse.json(
      { error: "You've sent a lot of messages. Please try again later, or message us on WhatsApp." },
      { status: 429 }
    );
  }

  try {
    const res = await fetch(`${API_BASE}/api/v1/companion/chat`, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        companion_id: companionId,
        user_id: parsed.data.visitorId,
        message: parsed.data.message,
        timezone: "Asia/Kolkata",
        reply_format: REPLY_FORMAT,
      }),
      signal: AbortSignal.timeout(45_000),
      cache: "no-store",
    });
    const data: unknown = await res.json().catch(() => null);

    if (!res.ok) {
      const code = (data as { code?: string } | null)?.code ?? "unknown";
      console.error(`Anril chat failed: ${res.status} ${code}`);
      const error =
        res.status === 429 ? "Too many messages. Please wait a minute and try again." : FALLBACK;
      return NextResponse.json({ error }, { status: res.status === 429 ? 429 : 502 });
    }

    const reply = toChatReply(data);
    if (reply.bubbles.length === 0) {
      return NextResponse.json({ error: FALLBACK }, { status: 502 });
    }
    return NextResponse.json(reply, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("Anril chat error:", err instanceof Error ? err.name : "unknown");
    return NextResponse.json({ error: FALLBACK }, { status: 502 });
  }
}
