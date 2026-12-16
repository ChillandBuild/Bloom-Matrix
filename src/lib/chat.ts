import { z } from "zod";

/**
 * Website chat assistant: shared logic for the /api/chat route and the
 * ChatWidget. Answers come from Anril (anrilaitech.com): the character set up
 * in Anril's Agents → Characters, linked to the Bloom Matrix document
 * collection. The secret acs_live_ key stays on our server; the browser only
 * ever talks to /api/chat.
 */

export const MAX_MESSAGE_CHARS = 1000;

/** A random id per browser, made by the widget. Anril keeps one memory per id. */
export const VISITOR_ID_RE = /^bm-[a-z0-9]{16,40}$/;

export const chatRequestSchema = z.object({
  visitorId: z.string().regex(VISITOR_ID_RE, "Invalid visitor id."),
  message: z
    .string()
    .trim()
    .min(1, "Please type a message.")
    .max(MAX_MESSAGE_CHARS, `Please keep your message under ${MAX_MESSAGE_CHARS} characters.`),
});

export type ChatRequest = z.infer<typeof chatRequestSchema>;

/** What /api/chat sends back to the widget. */
export interface ChatReply {
  bubbles: string[];
  /** Up to 2 follow-up questions the visitor can tap. */
  chips: string[];
  /** The assistant is handing off: show the "talk to the team" links. */
  contact: boolean;
}

/** Button id we ask Anril to use when a person should take over. */
export const CONTACT_BUTTON_ID = "contact";

/** reply_format sent with every message: short bubbles, 2 chips, one hand-off button. */
export const REPLY_FORMAT = {
  buttons: [
    {
      id: CONTACT_BUTTON_ID,
      when: "the visitor asks for a quote, pricing, a call or meeting, or wants to talk to a person",
      handoff: true,
    },
  ],
};

const strings = (value: unknown): string[] =>
  Array.isArray(value)
    ? value.filter((v): v is string => typeof v === "string" && v.trim().length > 0).map((v) => v.trim())
    : [];

/** Anril's /chat answer (text, bubbles, chips, button, tag) → what the widget shows. */
export function toChatReply(data: unknown): ChatReply {
  const d = (data && typeof data === "object" ? data : {}) as Record<string, unknown>;
  let bubbles = strings(d.bubbles);
  if (bubbles.length === 0 && typeof d.text === "string" && d.text.trim()) {
    bubbles = d.text.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  }
  return {
    bubbles,
    chips: strings(d.chips).slice(0, 2),
    contact: d.button === CONTACT_BUTTON_ID || d.tag === "handoff",
  };
}

/**
 * Sliding-window counter. In memory, so on Vercel it is per function instance
 * and resets on a cold start: a brake on one noisy visitor, not a hard cap.
 */
export function createRateLimiter(limit: number, windowMs: number) {
  const hits = new Map<string, number[]>();
  return function allow(key: string, now = Date.now()): boolean {
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    if (recent.length >= limit) {
      hits.set(key, recent);
      return false;
    }
    recent.push(now);
    hits.set(key, recent);
    if (hits.size > 5000) {
      for (const [k, ts] of hits) if (ts.every((t) => now - t >= windowMs)) hits.delete(k);
    }
    return true;
  };
}

export type TextPart = { type: "text"; value: string } | { type: "link"; value: string };

const URL_RE = /https?:\/\/[^\s<>"')\]]+/g;

/** Splits a reply into plain text and http(s) links, so links render without innerHTML. */
export function linkify(text: string): TextPart[] {
  const parts: TextPart[] = [];
  let last = 0;
  for (const match of text.matchAll(URL_RE)) {
    let url = match[0];
    const trailing = url.match(/[.,!?;:]+$/);
    if (trailing) url = url.slice(0, -trailing[0].length);
    const start = match.index ?? 0;
    if (start > last) parts.push({ type: "text", value: text.slice(last, start) });
    parts.push({ type: "link", value: url });
    last = start + url.length;
  }
  if (last < text.length) parts.push({ type: "text", value: text.slice(last) });
  return parts;
}
