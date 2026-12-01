"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { SCRUB } from "@/lib/motion";

/**
 * Visual for "Web design and development" — Figma "p6img" (801 × 656.24).
 * Fills the Services visual frame; every layer is positioned in % of that box
 * so the composition scales with the column while keeping the design's geometry.
 * The laptop screen is the landing spot of the ScrollJourney.
 */
export function ShowcaseCard() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // Faint background screen captures drift slowly while scrolling.
        gsap.utils.toArray<HTMLElement>("[data-anim=drift]").forEach((el, i) => {
          gsap.fromTo(
            el,
            { yPercent: i ? -4 : 4 },
            {
              yPercent: i ? 4 : -4,
              ease: "none",
              scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: SCRUB },
            },
          );
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="absolute inset-0 overflow-hidden bg-white">
      {/* Deep blue gradient backdrop */}
      <Image
        src="/images/showcase-bg.svg"
        alt=""
        width={801}
        height={736.203}
        className="absolute top-[-6.72%] left-0 h-[112.18%] w-full max-w-none"
      />

      {/* Background screen capture 1 (rotated, 7% opacity) */}
      <div data-anim="drift" className="absolute top-[-54.62%] left-[-29.09%] flex h-[245.95%] w-[115.54%] items-center justify-center">
        <div className="relative h-[95.6%] w-[51.25%] flex-none rotate-[-17.9deg] overflow-hidden opacity-7">
          <Image
            src="/images/showcase-screencapture.png"
            alt=""
            width={1857}
            height={4096}
            sizes="600px"
            className="absolute top-[9.69%] left-[-23.74%] h-full w-[147.5%] max-w-none"
          />
        </div>
      </div>

      {/* Background screen capture 2 (rotated, 7% opacity) */}
      <div data-anim="drift" className="absolute top-[-77.1%] left-[32.19%] flex h-[204.99%] w-[99.57%] items-center justify-center">
        <div className="relative h-[94.86%] w-[53.42%] flex-none rotate-[-17.9deg] overflow-hidden opacity-7">
          <Image
            src="/images/showcase-screencapture.png"
            alt=""
            width={1857}
            height={4096}
            sizes="600px"
            className="absolute top-[4%] left-[-9.74%] h-full w-[135.79%] max-w-none"
          />
        </div>
      </div>

      {/* Laptop frame */}
      <div className="absolute top-[16.18%] left-[calc(50%+0.69px)] h-[66.6%] w-[83.65%] -translate-x-1/2 overflow-hidden">
        <Image
          src="/images/showcase-laptop.png"
          alt="synrgy work shown on a laptop"
          width={2478}
          height={1558}
          sizes="(min-width: 1024px) 700px, 90vw"
          className="absolute top-0 left-[-0.02%] h-full w-[103.74%] max-w-none"
        />
      </div>

      {/* Site on the laptop screen — the ScrollJourney's landing spot. A plain <img>
          so the journey can swap in whichever hero card it carried down. */}
      <div data-journey="end" className="absolute top-[19.54%] left-[19.45%] h-[47.48%] w-[61.62%] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          data-journey-img
          src="/images/work-quantums.png"
          alt="Website designed by synrgy"
          className="block size-full object-cover object-top"
        />
      </div>
    </div>
  );
}
