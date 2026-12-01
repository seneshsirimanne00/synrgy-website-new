"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { EASE } from "@/lib/motion";

type CountUpProps = {
  /** Final value. */
  to: number;
  prefix?: string;
  suffix?: string;
  /** Seconds. */
  duration?: number;
  /** Seconds after the trigger (for staggering several counters). */
  delay?: number;
  className?: string;
};

/**
 * Counts from 0 up to `to` the first time it scrolls into view, then stays put.
 *
 * - The final value is server-rendered, so without JS (or under reduced motion) the
 *   number is simply there. It's reset to 0 on the client only when it starts off-screen.
 * - Tabular figures keep the width steady while the digits change, so nothing jitters.
 * - Strong ease-out: races through the low numbers, settles softly on the real one.
 * - Screen readers get the final value via aria-label, not the ticking digits.
 */
export function CountUp({ to, prefix = "", suffix = "", duration = 1.6, delay = 0, className }: CountUpProps) {
  const el = useRef<HTMLSpanElement>(null);
  const label = `${prefix}${to}${suffix}`;

  useGSAP(() => {
    const node = el.current!;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const r = node.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) return; // already visible: don't count in front of the reader
      const state = { v: 0 };
      const write = () => (node.textContent = `${prefix}${Math.round(state.v)}${suffix}`);
      write();
      gsap.to(state, {
        v: to,
        duration,
        delay,
        ease: EASE.out,
        onUpdate: write,
        scrollTrigger: { trigger: node, start: "top 85%", once: true },
      });
      return () => {
        node.textContent = label;
      };
    });
  });

  return (
    <span ref={el} aria-label={label} className={`tabular-nums ${className ?? ""}`}>
      {label}
    </span>
  );
}
