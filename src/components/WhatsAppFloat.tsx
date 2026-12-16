"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "@/components/WhatsAppButton";
import { WHATSAPP_URL } from "@/lib/site";

/** Put this attribute on anything the floating icon must never sit on top of
 *  (e.g. the contact form's submit button). */
export const FLOAT_AVOID_ATTR = "data-whatsapp-float-avoid";

/**
 * True while any element marked with FLOAT_AVOID_ATTR is on screen. Floating
 * corner buttons (this icon, the chat launcher) use it to step aside on phones.
 */
export function useFloatCovering(): boolean {
  const pathname = usePathname();
  const [isCovering, setIsCovering] = useState(false);

  useEffect(() => {
    const targets = document.querySelectorAll(`[${FLOAT_AVOID_ATTR}]`);
    if (targets.length === 0) return;

    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setIsCovering(visible.size > 0);
    });
    targets.forEach((target) => observer.observe(target));
    return () => {
      observer.disconnect();
      setIsCovering(false);
    };
  }, [pathname]);

  return isCovering;
}

/**
 * Floating WhatsApp icon pinned to the bottom-right of every page.
 *
 * On phones a full-width button scrolls underneath it, so the icon steps out
 * of the way while any element marked with FLOAT_AVOID_ATTR is on screen. From
 * md up nothing reaches the corner, so it always stays visible there.
 */
export default function WhatsAppFloat() {
  const isCovering = useFloatCovering();

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Bloom Matrix on WhatsApp"
      title="Chat on WhatsApp"
      className={`fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-[0_6px_20px_rgba(20,20,20,0.25)] hover:scale-105 transition-[transform,opacity] duration-200 ${
        isCovering ? "max-md:opacity-0 max-md:pointer-events-none" : ""
      }`}
    >
      <WhatsAppIcon size={30} />
    </a>
  );
}
