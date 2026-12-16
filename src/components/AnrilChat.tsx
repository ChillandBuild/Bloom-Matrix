"use client";

import { useEffect, useRef } from "react";
import { useFloatCovering } from "@/components/WhatsAppFloat";

/**
 * Website chat box, answered by our Anril Agents character from the Bloom
 * Matrix knowledge collection.
 *
 * Anril's own loader draws the launcher and the chat (an iframe on
 * anrilaitech.com). We only fetch a signed visitor pass from
 * /api/chat-pass and hand it over. If the pass route isn't configured the
 * bubble never appears.
 *
 * The launcher sits bottom-left so it never overlaps the WhatsApp icon
 * (bottom-right), and steps aside on phones the same way that icon does.
 */
const WIDGET_SRC = "https://www.anrilaitech.com/companion-widget.js";
const LAUNCHER_HIDDEN = ["max-md:opacity-0", "max-md:pointer-events-none"];

type ChatPassResponse = { companionId: string; userId: string; exp: number; signature: string };

type AnrilCompanionApi = {
  init: (opts: Record<string, unknown>) => void;
  open: () => void;
  close: () => void;
  destroy: () => void;
};

declare global {
  interface Window {
    AnrilCompanion?: AnrilCompanionApi;
  }
}

let widgetScript: Promise<AnrilCompanionApi> | null = null;

function loadWidget(): Promise<AnrilCompanionApi> {
  if (window.AnrilCompanion) return Promise.resolve(window.AnrilCompanion);
  widgetScript ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = WIDGET_SRC;
    script.async = true;
    script.onload = () =>
      window.AnrilCompanion ? resolve(window.AnrilCompanion) : reject(new Error("no AnrilCompanion"));
    script.onerror = () => {
      widgetScript = null;
      script.remove();
      reject(new Error("widget failed to load"));
    };
    document.body.appendChild(script);
  });
  return widgetScript;
}

async function fetchPass(): Promise<ChatPassResponse | null> {
  const res = await fetch("/api/chat-pass", { cache: "no-store" });
  return res.ok ? ((await res.json()) as ChatPassResponse) : null;
}

export default function AnrilChat() {
  const launcherRef = useRef<HTMLElement | null>(null);
  const isCovering = useFloatCovering();
  const coveringRef = useRef(isCovering);

  useEffect(() => {
    let cancelled = false;
    let renewed = false;

    async function start(openNow: boolean) {
      try {
        const [pass, widget] = await Promise.all([fetchPass(), loadWidget()]);
        if (cancelled || !pass) return;
        widget.init({
          companionId: pass.companionId,
          userId: pass.userId,
          exp: pass.exp,
          signature: pass.signature,
          label: "Chat with Bloom Matrix",
          color: "#141414",
          position: "left",
          greeting: "Hi! Ask me anything about Bloom Matrix, our services or Anril.",
          open: openNow,
          // The pass lasts an hour. If the tab sat open longer, get a fresh one once and reopen.
          onOpenFailed: (status: number) => {
            if (status === 401 && !renewed && !cancelled) {
              renewed = true;
              void start(true);
            }
          },
        });
        // init() appends the panel, then the launcher button, to <body>.
        const launcher = document.body.lastElementChild as HTMLElement | null;
        if (!launcher) return;
        launcherRef.current = launcher;
        // The loader only draws its icon on the first toggle, so the closed
        // launcher would be a blank circle. Give it the same icon up front.
        if (!openNow && !launcher.innerHTML) launcher.innerHTML = "&#x1F4AC;";
        launcher.classList.add("transition-opacity", "duration-200");
        if (coveringRef.current) launcher.classList.add(...LAUNCHER_HIDDEN);
      } catch {
        // Widget or pass unavailable: leave the page as it is, WhatsApp still works.
      }
    }

    void start(false);
    return () => {
      cancelled = true;
      launcherRef.current = null;
      window.AnrilCompanion?.destroy();
    };
  }, []);

  useEffect(() => {
    coveringRef.current = isCovering;
    const launcher = launcherRef.current;
    if (!launcher) return;
    if (isCovering) launcher.classList.add(...LAUNCHER_HIDDEN);
    else launcher.classList.remove(...LAUNCHER_HIDDEN);
  }, [isCovering]);

  return null;
}
