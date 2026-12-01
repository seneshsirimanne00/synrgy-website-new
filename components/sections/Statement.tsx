"use client";

import { useRef, useState } from "react";
import { GradientSweepText } from "@/components/animations/gradient-sweep-text";
import { ScrollTextReveal } from "@/components/animations/scroll-text-reveal";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";

// synrgy's tagline, from the previous site.
const LEAD = "Expert designers and developers, crafting\nwith speed and quality. Together, we";
const PAYOFF = "achieve more than the sum.";

/** Where the reveal's fill finishes, as % of the section's `cover` range (ScrollTextReveal's `end`). */
const FILL_END = 45;

/**
 * Statement: one large line that writes itself as you scroll (ScrollTextReveal:
 * letters fill from 20% to full opacity between cover 20% and 45% of this
 * section), and whose closing words then arrive as a colour streak
 * (GradientSweepText), started the moment the fill completes. The sweep plays
 * once; the fill keeps tracking the scroll in both directions.
 *
 * No `overflow: hidden/auto/scroll` on this section or its ancestors, or the
 * reveal's view timeline would attach to it and freeze.
 */
export function Statement() {
  const root = useRef<HTMLElement>(null);
  const [payoff, setPayoff] = useState(false);

  useGSAP(
    () => {
      const section = root.current!;
      // Same `cover` maths as the reveal: progress 0 when the section's top meets the
      // viewport bottom, so FILL_END% is that point plus FILL_END% of (viewport + section).
      ScrollTrigger.create({
        trigger: section,
        start: () => `top bottom-=${((window.innerHeight + section.offsetHeight) * FILL_END) / 100}`,
        once: true,
        invalidateOnRefresh: true,
        onEnter: () => setPayoff(true),
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="px-4 pt-[102px] pb-[98px] xl:pt-[259px] xl:pb-[251px]">
      <h2 className="mx-auto w-full max-w-[1060px] text-center text-[32px] leading-[1.15] font-medium tracking-[-0.8px] text-navy sm:text-[44px] sm:tracking-[-1.2px] xl:text-[56px] xl:tracking-[-1.6px]">
        {/* rise={false}: the letter-by-letter fill is this sentence's one reveal; a rise on top would double it. */}
        <ScrollTextReveal as="span" text={LEAD} end={FILL_END} rise={false} className="block" />
        <span className="block">
          <GradientSweepText trigger="manual" play={payoff}>
            {PAYOFF}
          </GradientSweepText>
        </span>
      </h2>
    </section>
  );
}
