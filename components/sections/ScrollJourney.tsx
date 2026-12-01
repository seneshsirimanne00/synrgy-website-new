"use client";

import { useRef } from "react";
import { CARD_FRAME, orbitControl } from "@/components/sections/Hero/OrbitCards";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { EASE, SCRUB } from "@/lib/motion";

/**
 * Scroll journey: as soon as the user scrolls, the hero wheels stop turning on
 * their own and turn with the scroll instead. Whichever card is in the right
 * wheel's front slot at that moment carries on out of the wheel and lands on
 * the laptop screen in "What we can do for you".
 *
 * - Take-off: `[data-journey=start]` (the right wheel's front slot in the hero).
 * - Landing:  `[data-journey=end]` (the laptop screen in ShowcaseCard).
 *
 * The hero card can't leave the hero itself (the hero clips its overflow), so a
 * copy of it — same image, crop, radius and shadow, at the same spot — takes
 * over the instant scrolling starts. Both boxes share the 390×246 aspect ratio,
 * so the flight is a pure translate + scale.
 *
 * Desktop only; with reduced motion or on small screens nothing here runs and
 * the static images stay where they are.
 */

/** Wheel slots turned over the whole journey. One turn means the detached
 * card's old slot reaches the hidden exit exactly as the copy lands. */
const SCROLL_TURNS = 1;

/** Seconds without scroll movement before the wheels go back to turning on their own. */
const IDLE = 2;
/** Share of the journey over which the copy fades out when it can't hand back to its card. */
const HANDOFF = 0.06;

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function ScrollJourney() {
  const card = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const screen = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(`${MOTION_OK} and (min-width: 1024px)`, () => {
      const el = card.current!;
      const img = image.current!;
      const stage = el.offsetParent as HTMLElement | null;
      const start = document.querySelector<HTMLElement>("[data-journey=start]");
      const end = document.querySelector<HTMLElement>("[data-journey=end]");
      const endImg = end?.querySelector<HTMLImageElement>("[data-journey-img]");
      const column = document.querySelector<HTMLElement>("[data-journey=column]");
      const visual = document.querySelector<HTMLElement>("[data-journey=visual]");
      if (!stage || !start || !end || !endImg || !column || !visual) return;

      // Boxes in the stage's coordinate space (independent of scroll position).
      const box = (target: HTMLElement) => {
        const r = target.getBoundingClientRect();
        const s = stage.getBoundingClientRect();
        return { x: r.left - s.left, y: r.top - s.top, w: r.width, h: r.height };
      };
      const stickyTop = () => parseFloat(getComputedStyle(visual).top) || 0;
      const visualMargin = () => parseFloat(getComputedStyle(visual).marginTop) || 0;
      let from = box(start);
      // Aim at the laptop screen's *live* position each frame: it scrolls with the page,
      // then pins (sticky visual + landing hold), so the copy always meets it exactly.
      let to = box(end);

      gsap.set(end, { autoAlpha: 0 });
      gsap.set(el, { autoAlpha: 0 });

      let flying = false;
      let landed = false;

      // Stopped mid-scroll: after IDLE seconds the wheels turn on their own again.
      // Any further scroll movement takes control straight back (hold below).
      const idle = gsap.delayedCall(IDLE, () => {
        if (flying) orbitControl.release({ turnNow: true });
      }).pause();

      const render = (p: number) => {
        to = box(end);
        if (p > 0 && !flying) {
          flying = true;
          orbitControl.hold();
          const front = orbitControl.detachFront();
          if (front) {
            for (const target of [img, endImg]) {
              target.src = front.src;
              target.style.objectPosition = front.objectPosition;
              // Laptop-mockup cards show only the screen: carry the same crop over.
              Object.assign(target.style, {
                position: front.crop ? "absolute" : "",
                maxWidth: front.crop ? "none" : "",
                width: front.crop?.width ?? "",
                height: front.crop?.height ?? "",
                left: front.crop?.left ?? "",
                top: front.crop?.top ?? "",
              });
            }
          }
        } else if (p === 0 && flying) {
          flying = false;
          idle.pause();
          gsap.set(el, { autoAlpha: 0 });
          orbitControl.reattach();
          orbitControl.release();
        }

        if (p > 0) {
          // Called on every scroll-driven update, so the idle countdown starts
          // only once the (smoothed) movement has actually stopped.
          orbitControl.hold();
          idle.restart(true);
          // If the wheels moved on and the original card rejoined them, there is
          // no card waiting in the front slot: fade the copy out as it gets back.
          const opacity = orbitControl.isDetached() ? 1 : Math.min(p / HANDOFF, 1);
          gsap.set(el, { autoAlpha: p >= 1 ? 0 : opacity });
        }

        // Landed: hand over to the real laptop screen, which pins with the sticky
        // visual (the copy is positioned in page space and would scroll away).
        if (p >= 1 !== landed) {
          landed = p >= 1;
          gsap.set(end, { autoAlpha: landed ? 1 : 0 });
        }

        orbitControl.setScrollPhase(p * SCROLL_TURNS);

        // Scroll-linked, so the mapping is linear; the scrub lag supplies the smoothing.
        // Takes off looking exactly like the hero card (frosted frame, rounded image, shadow)
        // and dissolves the frame on the way down, landing flush in the laptop screen.
        const k = 1 - p;
        gsap.set(el, {
          x: lerp(from.x, to.x, p),
          y: lerp(from.y, to.y, p),
          width: from.w,
          height: from.h,
          scaleX: lerp(1, to.w / from.w, p),
          scaleY: lerp(1, to.h / from.h, p),
          padding: CARD_FRAME.pad * k,
          borderRadius: CARD_FRAME.radius * k,
          backgroundColor: `rgb(255 255 255 / ${(0.85 * k).toFixed(3)})`,
          boxShadow: `0 18px 40px rgb(11 27 48 / ${(0.22 * k).toFixed(3)})`,
        });
        if (screen.current) screen.current.style.borderRadius = `${(CARD_FRAME.innerRadius * k).toFixed(2)}px`;
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          // Ends exactly when the visual frame pins, so the copy meets the screen there.
          endTrigger: column,
          end: () => `top ${stickyTop() - visualMargin()}px`,
          scrub: SCRUB,
          // Never rest mid-flight: once scrolling stops inside the journey, finish it
          // in the direction of travel — down to the Services section, or back to the hero.
          snap: {
            snapTo: [0, 1],
            directional: true,
            delay: 0.08,
            duration: { min: 0.35, max: 0.8 },
            ease: EASE.inOut,
          },
          invalidateOnRefresh: true,
          onRefreshInit: () => {
            from = box(start);
          },
          onRefresh: () => render(tl.progress()),
        },
        onUpdate: () => render(tl.progress()),
      });
      tl.to({}, { duration: 1, ease: "none" });

      return () => {
        idle.kill();
        orbitControl.reattach();
        orbitControl.setScrollPhase(0);
        orbitControl.release();
      };
    });
  });

  return (
    <div
      ref={card}
      aria-hidden
      className="pointer-events-none invisible absolute top-0 left-0 z-30 hidden origin-top-left will-change-transform lg:block"
    >
      {/* Inner "screen": the rounded image area inside the frosted frame. */}
      <div ref={screen} className="relative size-full overflow-hidden">
        {/* Plain <img>: its source is swapped at runtime to the (already loaded)
            optimised URL of whichever hero card takes off, so it shows instantly. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={image} src="/images/work-quantums.png" alt="" className="block size-full object-cover object-top" />
      </div>
    </div>
  );
}
