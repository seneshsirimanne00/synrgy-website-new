"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { DURATION, EASE } from "@/lib/motion";

type NewsTickerProps = { items: string[] };

/**
 * Infinite marquee (Figma "Security news ticker"). The item list is rendered
 * twice and the track is moved by -50% so the loop is seamless. Pauses on hover;
 * static when the user prefers reduced motion.
 */
export function NewsTicker({ items }: NewsTickerProps) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tween = gsap.to(track.current, { xPercent: -50, duration: 45, ease: "none", repeat: -1 });
        const el = root.current!;
        const pause = () => gsap.to(tween, { timeScale: 0, duration: DURATION.swap, ease: EASE.out });
        const play = () => gsap.to(tween, { timeScale: 1, duration: DURATION.swap, ease: EASE.out });
        el.addEventListener("mouseenter", pause);
        el.addEventListener("mouseleave", play);
        // No work while it's off-screen.
        ScrollTrigger.create({ trigger: el, start: "top bottom", end: "bottom top", onToggle: (s) => tween.paused(!s.isActive) });
        return () => {
          el.removeEventListener("mouseenter", pause);
          el.removeEventListener("mouseleave", play);
        };
      });
    },
    { scope: root },
  );

  const sequence = (copy: number) =>
    items.map((item, i) => (
      <span key={`${copy}-${i}`} className="flex shrink-0 items-center" aria-hidden={copy > 0 || undefined}>
        <span className="tracking-[0.6px]">{item}</span>
        <span className="pr-[61px] pl-[42px]" aria-hidden>
          •
        </span>
      </span>
    ));

  return (
    <div ref={root} className="absolute inset-x-0 bottom-0 z-10 h-[35px] overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-ticker-rule opacity-25" />
      <div
        ref={track}
        className="flex w-max pt-[7px] pl-1 font-mono text-[14px] font-medium leading-5 whitespace-nowrap text-ticker uppercase"
      >
        {sequence(0)}
        {sequence(1)}
      </div>
    </div>
  );
}
