"use client";

import { WhatsAppIcon } from "@/components/WhatsAppButton";
import { FLOAT_AVOID_ATTR, useFloatAvoid } from "@/hooks/useFloatAvoid";
import { WHATSAPP_URL } from "@/lib/site";

export { FLOAT_AVOID_ATTR };

/**
 * Floating WhatsApp icon pinned to the bottom-right of every page.
 *
 * On phones a full-width button scrolls underneath it, so the icon steps out
 * of the way while any element marked with FLOAT_AVOID_ATTR is on screen. From
 * md up nothing reaches the corner, so it always stays visible there.
 */
export default function WhatsAppFloat() {
  const isCovering = useFloatAvoid();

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
