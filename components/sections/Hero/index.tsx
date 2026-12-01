"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { GradientSweepText } from "@/components/animations/gradient-sweep-text";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Button } from "@/components/ui/Button";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { onReveal } from "@/lib/intro";
import { DURATION, EASE, STAGGER } from "@/lib/motion";
import { STATS } from "@/lib/site";
import { NewsTicker } from "./NewsTicker";
import { OrbitCards } from "./OrbitCards";

const TICKER = [
  ...STATS.map((s) => `${s.value} ${s.label}`),
  "Web design & development",
  "Social media & content design",
  "Branding & identity",
];

/**
 * Hero (Figma "Security hero"), with synrgy's pitch from the previous site. Decorative rings and floating work cards live
 * on a fixed 1710px-wide canvas centred in the hero, so their positions match
 * the design exactly at 1710px and stay anchored to the centre on other widths.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  // The headline payoff sweeps in only once its line has landed (one motion at a time).
  const [sweep, setSweep] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // Reading order: nav → headline → payoff sweep → copy → CTAs → supporting visuals.
        // Paused until the page loader reveals the page (its `from` states apply now, so
        // nothing flashes in its final position under the loader).
        const tl = gsap.timeline({ paused: true, defaults: { ease: EASE.out } });
        tl.from("[data-anim=nav]", { y: -16, autoAlpha: 0, duration: 0.6 })
          .from("[data-anim=headline] > span", { yPercent: 40, autoAlpha: 0, duration: DURATION.move, stagger: STAGGER.loose }, "<0.1")
          // Second line has mostly landed: start the colour sweep on "stuff with us".
          .call(() => setSweep(true), undefined, "-=0.45")
          .from("[data-anim=copy]", { y: 24, autoAlpha: 0, duration: DURATION.enter }, "<-0.15")
          .from("[data-anim=cta] > *", { y: 16, autoAlpha: 0, duration: 0.6, stagger: STAGGER.tight }, "-=0.55")
          .from("[data-anim=ring]", { scale: 0.9, autoAlpha: 0, duration: 1.2 }, "-=0.6")
          .from("[data-anim=orbit]", { y: 60, autoAlpha: 0, duration: 1, stagger: 0.1 }, "<0.1");
        return onReveal(() => tl.play());
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="top"
      className="hero-gradient relative isolate overflow-hidden rounded-b-[37px] pb-[110px] lg:h-[953px] lg:pb-0"
    >
      {/* Decorative canvas (desktop only) */}
      <div aria-hidden className="pointer-events-none absolute top-0 left-1/2 hidden h-full w-[1710px] -translate-x-1/2 lg:block">
        <Image data-anim="ring" src="/images/ring-right.svg" alt="" width={727} height={727} className="absolute top-[537px] left-[1261px]" />
        <Image data-anim="ring" src="/images/ring-left.svg" alt="" width={727} height={727} className="absolute top-[564px] left-[-353px]" />

        {/* Work cards turning on two off-screen wheels */}
        <OrbitCards />

        {/* Where the scroll-journey card takes off: the right wheel's front slot. */}
        <div data-journey="start" className="absolute top-[645px] left-[1141px] h-[246px] w-[389.681px]" />
      </div>

      {/* Scanline texture over the top 650px */}
      <div aria-hidden className="scanlines pointer-events-none absolute inset-x-0 top-0 z-10 h-[650px]" />

      <SiteHeader />

      <div className="relative z-10 mx-auto flex max-w-[849px] flex-col items-center gap-4 px-4 pt-[160px] text-center lg:pt-[215px]">
        <h1
          data-anim="headline"
          className="text-[44px] leading-[1.2] font-medium tracking-[-1.5px] text-cream sm:text-[64px] sm:tracking-[-2.25px] lg:text-[84px] lg:tracking-[-3px]"
        >
          <span className="block">
            <span className="text-sheen">Build amazing</span> <span className="text-navy">web</span>
          </span>
          <span className="block">
            <GradientSweepText trigger="manual" play={sweep}>
              stuff with us
            </GradientSweepText>
          </span>
        </h1>
        <p
          data-anim="copy"
          className="max-w-[643px] text-[18px] leading-[28px] font-medium tracking-[-0.4px] text-cream sm:text-[24px] sm:leading-[38px]"
        >
          Where custom website development meets lightning-fast delivery. Expert designers and developers
          crafting with speed and quality.
        </p>
        <div data-anim="cta" className="flex gap-3">
          <Button href="#contact" surface="brand" className="h-[49px] w-[130px]">
            Get started
          </Button>
          <Button href="#work" variant="outline" surface="brand" className="h-[49px] w-[130px]">
            Our work
          </Button>
        </div>
      </div>

      <NewsTicker items={TICKER} />
    </section>
  );
}
