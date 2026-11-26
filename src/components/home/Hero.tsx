"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, type Variants } from "framer-motion";
import LogoMark from "@/components/brand/LogoMark";
import BrandHeadline, { type HeadlineSegment } from "@/components/brand/BrandHeadline";
import { useSpinningFlower } from "@/hooks/useSpinningFlower";
import { useCoarsePointer } from "@/hooks/useCoarsePointer";
import WhatsAppButton from "@/components/WhatsAppButton";

const EASE = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const TITLE: HeadlineSegment[] = [
  { text: "We build products that " },
  { text: "think", emphasis: true },
  { text: "." },
];

/** Degrees of rotation per pixel scrolled, for the touch fallback. */
const SCROLL_SPIN_RATE = 0.08;

/**
 * The matrix half of the name, finally made visible: a fine cream dot grid
 * across the block. It sits under every other layer in the block.
 */
const DOT_MATRIX = {
  backgroundImage: "radial-gradient(circle, rgba(242,239,233,0.16) 1.2px, transparent 1.2px)",
  backgroundSize: "22px 22px",
} as const;

/**
 * Sizes for the spinning logo. All three marks are untiled — the block behind
 * them is Ink, which already gives silver the dark ground it needs.
 *
 * These are visual sizes, not raw numbers. The old organic flower drew across
 * 92 of its 120-unit box; these petals draw across 108, so an untiled mark
 * needs 0.852x the old number to look the same size. The ghost is matched
 * exactly; the two foreground marks are then taken down a further ~10%.
 * Old values were 820 (ghost), 420 (main), 160 (mobile).
 */
const GHOST_SIZE = 699; // 820 * 0.852 — matches the old ghost
const MAIN_SIZE = 322; // 420 * 0.852, less ~10%
const MOBILE_SIZE = 123; // 160 * 0.852, less ~10%

/** The three-step "how it works" strip shown right under the headline. */
const STEPS = [
  "Tell us what you need.",
  "We design and build it, with AI inside.",
  "We launch it and keep improving it.",
];

/** Capability keywords, drawn from the documented technology expertise. */
const CAPABILITIES = "Generative AI · LLM Agents · Voice AI · Multi-tenant SaaS";

export default function Hero() {
  const { angle, bind } = useSpinningFlower();

  // Touch devices have no pointer to fling the flower with, so rotation is
  // driven by scroll position instead.
  const isCoarsePointer = useCoarsePointer();
  const [scrollAngle, setScrollAngle] = useState(0);

  useEffect(() => {
    if (!isCoarsePointer) return;

    const onScroll = () => setScrollAngle(window.scrollY * SCROLL_SPIN_RATE);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isCoarsePointer]);

  return (
    <section
      className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden bg-cream"
      onPointerMove={bind.onPointerMove}
    >
      {/* Desktop: a full-height block on the right with the flower straddling
          its edge — half on blue, half on paper — and the headline over it. */}
      <div
        /* Width is --hero-block-home (globals.css): 42%, widened on large
           screens so the whole header menu sits on the block. */
        data-hero-dark-block
        className="absolute right-0 top-0 bottom-0 w-[var(--hero-block-home)] bg-ink hidden md:block"
        style={DOT_MATRIX}
        aria-hidden
      />

      {/* A far larger ghost of the same mark bleeds off the right edge and
          turns at a third of the speed, so the block reads as depth rather
          than a flat void. Untiled — it lives entirely on the Ink block, which
          already supplies the dark ground silver needs. */}
      <LogoMark
        size={GHOST_SIZE}
        tone="silver"
        rotation={(isCoarsePointer ? scrollAngle : angle) * 0.35}
        className="absolute right-[-18%] top-1/2 -translate-y-1/2 hidden md:block pointer-events-none opacity-[0.09] z-0"
      />

      {/* Untiled and centred on the cream/Ink seam, so only the half over the
          block carries full contrast — the half over paper reads as a ghost of
          itself. The drop shadow is what keeps that half from vanishing. */}
      <LogoMark
        size={MAIN_SIZE}
        tone="silver"
        rotation={isCoarsePointer ? scrollAngle : angle}
        className="absolute left-[calc(100%-var(--hero-block-home))] top-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:block pointer-events-none z-0 drop-shadow-[0_8px_28px_rgba(20,20,20,0.16)]"
      />

      {/* Editorial meta plate: the wordmark set vertically up the right edge
          with the company's origin below it, the way a magazine plates a page. */}
      <span
        className="absolute right-7 top-1/2 -translate-y-1/2 hidden md:block z-10 font-inter text-[11px] font-bold uppercase tracking-[0.42em] text-cream/40 [writing-mode:vertical-rl] rotate-180 select-none"
        aria-hidden
      >
        Bloom Matrix
      </span>
      <div className="absolute bottom-8 left-[60%] right-16 hidden md:block z-10 border-t border-cream/20 pt-3">
        <p className="font-inter text-[10px] uppercase tracking-[0.16em] text-cream/70 leading-relaxed">
          {CAPABILITIES}
        </p>
        <p className="font-inter text-[10px] uppercase tracking-[0.18em] text-cream/40 mt-1.5">
          Coimbatore, India · 2026
        </p>
      </div>

      {/* Mobile: the same two elements restated as a band beneath the copy, so
          the block never covers the headline on a narrow screen. */}
      <div
        className="absolute inset-x-0 bottom-0 h-[38vh] bg-ink flex items-center justify-center md:hidden"
        style={DOT_MATRIX}
        aria-hidden
      >
        <LogoMark size={MOBILE_SIZE} tone="silver" rotation={scrollAngle} />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 w-full max-w-3xl md:max-w-[min(48rem,calc(92%-var(--hero-block-home)))] mx-auto md:mx-0 md:ml-[8%] px-container-margin flex flex-col items-start pb-[40vh] md:pb-0"
      >
        <motion.span
          variants={item}
          className="font-inter text-xs uppercase tracking-[0.14em] text-oxblood font-bold mb-5"
        >
          AI-first software &amp; app development
        </motion.span>

        <motion.div variants={item}>
          <BrandHeadline
            as="h1"
            segments={TITLE}
            className="text-5xl md:text-7xl leading-[1.03] text-ink mb-6"
          />
        </motion.div>

        <motion.p
          variants={item}
          className="font-inter text-lg text-ink/65 max-w-md mb-8 leading-relaxed"
        >
          An AI company that builds custom software, apps and AI products to your exact
          requirements.
        </motion.p>

        <motion.div
          variants={item}
          className="flex flex-col items-start gap-5 mb-9 w-full max-w-lg"
        >
          <ol className="grid sm:grid-cols-3 gap-3 sm:gap-4 w-full">
            {STEPS.map((step, index) => (
              <li key={step} className="flex sm:flex-col gap-2 sm:gap-1.5 border-t border-ink/15 pt-2.5">
                <span className="font-inter text-xs font-bold tracking-[0.14em] text-oxblood">
                  {index + 1}.
                </span>
                <span className="font-inter text-sm text-ink/80 leading-snug">{step}</span>
              </li>
            ))}
          </ol>
          <WhatsAppButton />
        </motion.div>

        <motion.div
          variants={item}
          className="flex flex-col sm:flex-row gap-4 items-start sm:items-center"
        >
          <Link
            href="/contact"
            className="bg-oxblood text-cream px-8 py-4 rounded-[2px] font-semibold hover:opacity-90 transition-all"
          >
            Start a project
          </Link>
          <Link
            href="/products"
            className="text-ink font-semibold border-b-2 border-platinum pb-0.5 hover:border-oxblood transition-colors"
          >
            Explore products
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
