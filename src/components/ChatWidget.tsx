"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import LogoMark from "@/components/brand/LogoMark";
import { useFloatAvoid } from "@/hooks/useFloatAvoid";
import { MAX_MESSAGE_CHARS, linkify, type ChatReply } from "@/lib/chat";
import { ANRIL_WEBSITE_URL, CONTACT_EMAIL, PHONE_E164, WHATSAPP_URL } from "@/lib/site";

/**
 * Website chat assistant. Sits above the WhatsApp float; on phones the panel
 * opens full screen. Replies come from /api/chat (Anril, answering from the
 * Bloom Matrix documents). The chat survives page changes and reloads in this
 * tab (sessionStorage); the visitor id lives in localStorage so Anril's memory
 * of the visitor carries over to later visits.
 *
 * Until Anril is configured (`live` false) the widget runs in team mode: no
 * call to /api/chat; each question is handed to the team on WhatsApp or email,
 * prefilled with what the visitor typed.
 */

interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
  chips?: string[];
  contact?: boolean;
  error?: boolean;
  /** Team mode: the visitor's question, prefilled into the WhatsApp/email links. */
  question?: string;
}

const MESSAGES_KEY = "bm-chat-messages-v1";
const VISITOR_KEY = "bm-chat-visitor";
/**
 * Set once the "Ask us anything" pop-up has shown (or the chat was opened) in
 * this tab, so the pop-up appears at most once per tab.
 */
const TEASER_KEY = "bm-chat-teaser-shown";
const TEASER_DELAY_MS = 3000;
/** Resizing is desktop-only: on phones the panel is full screen. */
const SIZE_KEY = "bm-chat-size-v1";
const MIN_SIZE = { w: 340, h: 440 };
const MAX_SIZE = { w: 720, h: 900 };
/** Room kept free around the panel (it sits 1.25rem from the bottom-right corner). */
const VIEWPORT_GAP = 40;
const KEY_STEP = 24;

interface Size {
  w: number;
  h: number;
}

function clampSize(w: number, h: number): Size {
  const maxW = Math.min(MAX_SIZE.w, window.innerWidth - VIEWPORT_GAP);
  const maxH = Math.min(MAX_SIZE.h, window.innerHeight - VIEWPORT_GAP);
  return {
    w: Math.round(Math.max(MIN_SIZE.w, Math.min(w, maxW))),
    h: Math.round(Math.max(MIN_SIZE.h, Math.min(h, maxH))),
  };
}

function loadSize(): Size | null {
  try {
    const saved = JSON.parse(localStorage.getItem(SIZE_KEY) ?? "null");
    if (saved && Number.isFinite(saved.w) && Number.isFinite(saved.h)) return { w: saved.w, h: saved.h };
  } catch {
    /* ignore a corrupt entry */
  }
  return null;
}
const STARTERS = ["What services do you offer?", "How does a project with you start?", "What is Anril?"];
const WELCOME_LIVE: Message = {
  id: "welcome",
  role: "assistant",
  text: "Hi! I'm the Bloom Matrix assistant. Ask me anything about our services, how we work, or Anril.",
  chips: STARTERS,
};
const WELCOME_TEAM: Message = {
  id: "welcome",
  role: "assistant",
  text: "Hi! Ask us anything about our services, how we work, or Anril, and we'll pass your question straight to the Bloom Matrix team.",
  chips: STARTERS,
};
const TEAM_REPLY =
  "Thanks for your question! Send it to our team on WhatsApp or by email, and they'll answer you directly. Your message is already filled in.";

const whatsappWith = (question: string) =>
  `https://wa.me/${PHONE_E164.replace(/\D/g, "")}?text=${encodeURIComponent(`Hi Bloom Matrix, ${question}`)}`;
const emailWith = (question: string) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Question from bloommatrix.in")}&body=${encodeURIComponent(question)}`;

const newId = () => Math.random().toString(36).slice(2, 10);

function visitorId(): string {
  let id = localStorage.getItem(VISITOR_KEY);
  if (!id || !/^bm-[a-z0-9]{16,40}$/.test(id)) {
    const raw =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID().replace(/-/g, "")
        : Array.from({ length: 32 }, () => Math.floor(Math.random() * 36).toString(36)).join("");
    id = `bm-${raw}`;
    localStorage.setItem(VISITOR_KEY, id);
  }
  return id;
}

function loadMessages(key: string, welcome: Message): Message[] {
  try {
    const saved = JSON.parse(sessionStorage.getItem(key) ?? "null");
    if (Array.isArray(saved) && saved.length > 0) return saved as Message[];
  } catch {
    /* ignore a corrupt entry */
  }
  return [welcome];
}

function RichText({ text }: { text: string }) {
  return (
    <>
      {linkify(text).map((part, i) =>
        part.type === "link" ? (
          <a
            key={i}
            href={part.value}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-[#C5A059] underline-offset-2 break-all"
          >
            {part.value}
          </a>
        ) : (
          <span key={i}>{part.value}</span>
        )
      )}
    </>
  );
}

function ChatIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.2 3.6c-.5.4-1.3.1-1.3-.6V16.9A2.5 2.5 0 0 1 4 14.6V5.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="8.5" cy="9.75" r="1.1" fill="currentColor" />
      <circle cx="12" cy="9.75" r="1.1" fill="#C5A059" />
      <circle cx="15.5" cy="9.75" r="1.1" fill="currentColor" />
    </svg>
  );
}

export default function ChatWidget({ live }: { live: boolean }) {
  const WELCOME = live ? WELCOME_LIVE : WELCOME_TEAM;
  // Separate keys so a team-mode chat is not replayed once AI answers go live.
  const storageKey = live ? MESSAGES_KEY : `${MESSAGES_KEY}-team`;
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[] | null>(null);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const isCovering = useFloatAvoid();
  const [size, setSize] = useState<Size | null>(null);
  const [resizing, setResizing] = useState(false);

  const launcherRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [teaser, setTeaser] = useState(false);

  const openChat = () => {
    sessionStorage.setItem(TEASER_KEY, "1");
    setTeaser(false);
    setMessages((current) => current ?? loadMessages(storageKey, WELCOME));
    setSize((current) => current ?? loadSize());
    setOpen(true);
  };

  // 3 seconds after the visitor lands, a small "Ask us anything" pop-up appears
  // beside the launcher (once per tab). The chat itself only opens on a click.
  useEffect(() => {
    if (sessionStorage.getItem(TEASER_KEY)) return;
    // Counted from when the page started loading (performance.now()), not from
    // when React finished hydrating, so it lands at 3 s even on a slow load.
    const timer = window.setTimeout(
      () => {
        // The visitor may have opened the chat themselves meanwhile.
        if (sessionStorage.getItem(TEASER_KEY)) return;
        sessionStorage.setItem(TEASER_KEY, "1");
        setTeaser(true);
      },
      Math.max(0, TEASER_DELAY_MS - performance.now())
    );
    return () => window.clearTimeout(timer);
  }, []);

  /** Remember the panel size for later visits; null resets to the default. */
  const commitSize = (next: Size | null) => {
    setSize(next);
    if (next) localStorage.setItem(SIZE_KEY, JSON.stringify(next));
    else localStorage.removeItem(SIZE_KEY);
  };

  /**
   * Drag from the top/left edges or the top-left corner (the handle's data-edge):
   * the panel is anchored bottom-right, so it grows up and to the left.
   */
  const startResize = (e: React.PointerEvent<HTMLElement>) => {
    const panel = panelRef.current;
    if (e.button !== 0 || !panel) return;
    e.preventDefault();
    const handle = e.currentTarget;
    const edge = handle.dataset.edge;
    const rect = panel.getBoundingClientRect();
    const start = { x: e.clientX, y: e.clientY, w: rect.width, h: rect.height };
    let latest: Size | null = null;
    handle.setPointerCapture(e.pointerId);
    setResizing(true);

    const onMove = (ev: PointerEvent) => {
      const w = edge === "top" ? start.w : start.w + (start.x - ev.clientX);
      const h = edge === "left" ? start.h : start.h + (start.y - ev.clientY);
      latest = clampSize(w, h);
      setSize(latest);
    };
    const onEnd = () => {
      handle.removeEventListener("pointermove", onMove);
      handle.removeEventListener("pointerup", onEnd);
      handle.removeEventListener("pointercancel", onEnd);
      setResizing(false);
      if (latest) commitSize(latest);
    };
    handle.addEventListener("pointermove", onMove);
    handle.addEventListener("pointerup", onEnd);
    handle.addEventListener("pointercancel", onEnd);
  };

  const resizeByKey = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const step: Record<string, [number, number]> = {
      ArrowLeft: [KEY_STEP, 0],
      ArrowRight: [-KEY_STEP, 0],
      ArrowUp: [0, KEY_STEP],
      ArrowDown: [0, -KEY_STEP],
    };
    const delta = step[e.key];
    const panel = panelRef.current;
    if (!delta || !panel) return;
    e.preventDefault();
    const rect = panel.getBoundingClientRect();
    commitSize(clampSize(rect.width + delta[0], rect.height + delta[1]));
  };

  const closeChat = useCallback(() => {
    setOpen(false);
    launcherRef.current?.focus();
  }, []);

  // Keep the chat across page changes and reloads in this tab.
  useEffect(() => {
    if (messages) sessionStorage.setItem(storageKey, JSON.stringify(messages.slice(-60)));
  }, [messages, storageKey]);

  // Newest message in view.
  useEffect(() => {
    const list = listRef.current;
    if (open && list) list.scrollTo({ top: list.scrollHeight, behavior: "smooth" });
  }, [messages, sending, open]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeChat();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, closeChat]);

  const send = async (raw: string) => {
    const text = raw.trim();
    if (!text || sending) return;
    setInput("");
    setSending(true);
    // Chips belong to the turn they came with: clear them once the visitor moves on.
    setMessages((current) => [
      ...(current ?? [WELCOME]).map((m) => ({ ...m, chips: undefined })),
      { id: newId(), role: "user", text },
    ]);

    let reply: Message[];
    if (!live) {
      // Team mode: a short pause so the hand-off reads as a reply, not a glitch.
      await new Promise((resolve) => setTimeout(resolve, 600));
      setMessages((current) => [
        ...(current ?? []),
        { id: newId(), role: "assistant", text: TEAM_REPLY, contact: true, question: text },
      ]);
      setSending(false);
      inputRef.current?.focus();
      return;
    }
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ visitorId: visitorId(), message: text }),
      });
      const data = (await res.json().catch(() => ({}))) as Partial<ChatReply> & { error?: string };
      if (!res.ok || !data.bubbles?.length) {
        throw new Error(data.error || "Sorry, something went wrong. Please try again.");
      }
      const bubbles = data.bubbles;
      reply = bubbles.map((bubble, i) => ({
        id: newId(),
        role: "assistant" as const,
        text: bubble,
        ...(i === bubbles.length - 1 ? { chips: data.chips ?? [], contact: Boolean(data.contact) } : {}),
      }));
    } catch (err) {
      reply = [
        {
          id: newId(),
          role: "assistant",
          error: true,
          text: err instanceof Error && err.message ? err.message : "Sorry, something went wrong.",
        },
      ];
    }
    setMessages((current) => [...(current ?? []), ...reply]);
    setSending(false);
    inputRef.current?.focus();
  };

  const clearChat = () => {
    setMessages([WELCOME]);
    setInput("");
    inputRef.current?.focus();
  };

  const shown = messages ?? [WELCOME];
  const last = shown[shown.length - 1];

  return (
    <>
      {!open && teaser && (
        <div
          className={`fixed bottom-[6.25rem] right-[5.5rem] z-50 flex items-center motion-safe:animate-[bm-teaser-in_260ms_ease-out] transition-opacity duration-200 ${
            isCovering ? "max-md:opacity-0 max-md:pointer-events-none" : ""
          }`}
        >
          <button
            type="button"
            onClick={openChat}
            className="bm-liquid-glass flex items-center gap-2.5 rounded-full pl-4 pr-9 py-2.5 text-[14px] font-medium text-ink hover:scale-[1.03] active:scale-[0.98] transition-transform duration-200"
          >
            <span
              className="inline-block w-2 h-2 rounded-full bg-oxblood motion-safe:animate-[bm-dot-pulse_2.4s_ease-in-out_infinite]"
              aria-hidden="true"
            />
            Ask us anything
          </button>
          <button
            type="button"
            onClick={() => setTeaser(false)}
            aria-label="Dismiss"
            className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center text-ink/45 hover:text-ink hover:bg-ink/[0.06]"
          >
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      )}

      {!open && (
        <button
          ref={launcherRef}
          type="button"
          onClick={openChat}
          aria-label="Chat with the Bloom Matrix assistant"
          title="Ask us anything"
          className={`fixed bottom-[5.75rem] right-5 z-50 w-14 h-14 rounded-full bg-ink text-cream flex items-center justify-center shadow-[0_6px_20px_rgba(20,20,20,0.25)] ring-1 ring-[#C5A059]/40 hover:scale-105 transition-[transform,opacity] duration-200 ${
            isCovering ? "max-md:opacity-0 max-md:pointer-events-none" : ""
          }`}
        >
          <ChatIcon />
        </button>
      )}

      {open && (
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="false"
          aria-label="Bloom Matrix assistant"
          style={
            size
              ? ({ "--bm-chat-w": `${size.w}px`, "--bm-chat-h": `${size.h}px` } as React.CSSProperties)
              : undefined
          }
          className={`fixed z-[60] inset-0 md:inset-auto md:bottom-5 md:right-5 md:w-[min(var(--bm-chat-w,390px),calc(100vw-2.5rem))] md:h-[min(var(--bm-chat-h,620px),calc(100dvh-2.5rem))] flex flex-col bg-cream md:rounded-2xl md:border md:border-ink/10 shadow-[0_24px_60px_rgba(20,20,20,0.28)] overflow-hidden motion-safe:animate-[bm-chat-in_180ms_ease-out] ${
            resizing ? "select-none" : ""
          }`}
        >
          {/* Resize handles (desktop): drag the top or left edge, or the top-left corner. */}
          <div
            aria-hidden="true"
            data-edge="top"
            onPointerDown={startResize}
            className="hidden md:block absolute top-0 left-4 right-0 h-1.5 z-10 cursor-ns-resize touch-none"
          />
          <div
            aria-hidden="true"
            data-edge="left"
            onPointerDown={startResize}
            className="hidden md:block absolute top-4 bottom-0 left-0 w-1.5 z-10 cursor-ew-resize touch-none"
          />
          <button
            type="button"
            aria-label="Resize chat: drag, or use the arrow keys. Double-click to reset."
            title="Drag to resize · double-click to reset"
            data-edge="corner"
            onPointerDown={startResize}
            onKeyDown={resizeByKey}
            onDoubleClick={() => commitSize(null)}
            className="hidden md:flex absolute top-1 left-1 z-20 w-5 h-5 items-start justify-start p-[3px] cursor-nwse-resize touch-none text-cream/45 hover:text-[#C5A059] focus-visible:text-[#C5A059] rounded-tl-xl"
          >
            <svg width="9" height="9" viewBox="0 0 9 9" fill="none" aria-hidden="true">
              <path d="M1 8L8 1M1 4.5L4.5 1" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
          </button>

          {/* Header */}
          <div className="flex items-center gap-3 bg-ink text-cream px-4 py-3.5">
            <LogoMark size={34} tone="silver" />
            <div className="min-w-0 flex-1">
              <p className="font-bm-serif text-[17px] leading-tight">Bloom Matrix Assistant</p>
              <p className="text-[12px] text-cream/60 flex items-center gap-1.5">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C5A059]" aria-hidden="true" />
                {live ? "Ask about our work" : "Answered by our team"}
              </p>
            </div>
            <button
              type="button"
              onClick={clearChat}
              className="text-[12px] text-cream/60 hover:text-cream px-2 py-1 rounded-md"
            >
              New chat
            </button>
            <button
              type="button"
              onClick={closeChat}
              aria-label="Close chat"
              className="w-9 h-9 -mr-1 rounded-full flex items-center justify-center text-cream/80 hover:text-cream hover:bg-white/10"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <div
            ref={listRef}
            className="flex-1 overflow-y-auto overscroll-contain px-4 py-5 space-y-3"
            aria-live="polite"
          >
            {shown.map((m) => (
              <div key={m.id} className={m.role === "user" ? "flex justify-end" : "flex flex-col items-start"}>
                <div
                  className={`max-w-[85%] whitespace-pre-wrap break-words text-[14.5px] leading-relaxed px-3.5 py-2.5 rounded-2xl ${
                    m.role === "user"
                      ? "bg-ink text-cream rounded-br-md"
                      : m.error
                        ? "bg-white text-oxblood border border-oxblood/20 rounded-bl-md"
                        : "bg-white text-ink border border-ink/[0.08] rounded-bl-md"
                  }`}
                >
                  <RichText text={m.text} />
                </div>

                {m.contact && m.question && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    <a
                      href={whatsappWith(m.question)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[13px] font-medium bg-ink text-cream px-3.5 py-2 rounded-full hover:brightness-110"
                    >
                      Send on WhatsApp
                    </a>
                    <a
                      href={emailWith(m.question)}
                      className="text-[13px] font-medium border border-ink/15 text-ink px-3.5 py-2 rounded-full hover:bg-white"
                    >
                      Email us
                    </a>
                  </div>
                )}

                {m.contact && !m.question && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    <Link
                      href="/contact"
                      onClick={() => setOpen(false)}
                      className="text-[13px] font-medium bg-platinum text-ink px-3.5 py-2 rounded-full hover:brightness-95"
                    >
                      Talk to the team
                    </Link>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[13px] font-medium border border-ink/15 text-ink px-3.5 py-2 rounded-full hover:bg-white"
                    >
                      WhatsApp us
                    </a>
                  </div>
                )}

                {m === last && !sending && m.chips && m.chips.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {m.chips.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => send(chip)}
                        className="text-left text-[13px] text-ink border border-[#C5A059]/50 bg-cream hover:bg-white px-3 py-1.5 rounded-full transition-colors"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {sending && (
              <div className="flex" aria-label="Assistant is typing">
                <div className="bg-white border border-ink/[0.08] rounded-2xl rounded-bl-md px-4 py-3.5 flex gap-1.5">
                  {[0, 150, 300].map((delay) => (
                    <span
                      key={delay}
                      className="w-1.5 h-1.5 rounded-full bg-ink/40 motion-safe:animate-bounce"
                      style={{ animationDelay: `${delay}ms` }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="border-t border-ink/10 bg-cream px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
          >
            <div className="flex items-end gap-2 bg-white border border-ink/10 rounded-2xl pl-3.5 pr-1.5 py-1.5 focus-within:border-oxblood focus-within:shadow-[0_0_0_3px_rgba(122,35,49,0.15)] transition-shadow">
              <label htmlFor="bm-chat-input" className="sr-only">
                Your message
              </label>
              <textarea
                id="bm-chat-input"
                ref={inputRef}
                rows={1}
                value={input}
                maxLength={MAX_MESSAGE_CHARS}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                    e.preventDefault();
                    send(input);
                  }
                }}
                placeholder="Ask about our services…"
                className="flex-1 resize-none bg-transparent text-[16px] md:text-[14.5px] leading-6 py-1.5 max-h-28 outline-none placeholder:text-ink/40 focus:shadow-none! [field-sizing:content]"
              />
              <button
                type="submit"
                disabled={!input.trim() || sending}
                aria-label="Send message"
                className="shrink-0 w-9 h-9 rounded-full bg-ink text-cream flex items-center justify-center disabled:opacity-30 transition-opacity"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M5 12h13M13 6l6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
            <p className="mt-2 text-center text-[11px] text-ink/45">
              {live ? (
                <>
                  AI answers can be wrong.{" "}
                  <a
                    href={ANRIL_WEBSITE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 hover:text-ink/70"
                  >
                    Powered by Anril
                  </a>
                </>
              ) : (
                "Your question goes to the Bloom Matrix team."
              )}
            </p>
          </form>
        </div>
      )}
    </>
  );
}
