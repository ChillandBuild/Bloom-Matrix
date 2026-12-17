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

  const launcherRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const openChat = () => {
    setMessages((current) => current ?? loadMessages(storageKey, WELCOME));
    setOpen(true);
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
          role="dialog"
          aria-modal="false"
          aria-label="Bloom Matrix assistant"
          className="fixed z-[60] inset-0 md:inset-auto md:bottom-5 md:right-5 md:w-[390px] md:h-[min(620px,calc(100dvh-2.5rem))] flex flex-col bg-cream md:rounded-2xl md:border md:border-ink/10 shadow-[0_24px_60px_rgba(20,20,20,0.28)] overflow-hidden motion-safe:animate-[bm-chat-in_180ms_ease-out]"
        >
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
