"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/** Put this attribute on anything the floating buttons must never sit on top of
 *  (e.g. the contact form's submit button). */
export const FLOAT_AVOID_ATTR = "data-whatsapp-float-avoid";

/** True while any element marked with FLOAT_AVOID_ATTR is on screen. */
export function useFloatAvoid(): boolean {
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
