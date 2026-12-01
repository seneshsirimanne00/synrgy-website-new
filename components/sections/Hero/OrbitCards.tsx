"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { EASE } from "@/lib/motion";

/*
 * Work cards that sit on two large off-screen wheels (one per side of the hero).
 * At rest the two visible slots match the Figma layout exactly.
 *
 * Slots along each arc: -1 (hidden, entering) → 0 (back) → 1 (front) → 2 (hidden, leaving),
 * then the card recycles to -1. A wheel's position is a single number, its *phase*
 * (slots turned). Card i sits at slot wrap(i - 1 + phase).
 *
 * The phase has two parts that add up:
 * - auto:   turns one slot every HOLD seconds while the page is at the top
 * - scroll: driven by the ScrollJourney so the wheels turn with the scroll
 *
 * `orbitControl` is how the ScrollJourney talks to the wheels (see bottom of file).
 */

type Point = { x: number; y: number };
type SlotValues = [number, number, number, number]; // values at slots -1, 0, 1, 2

type OrbitCard = {
  src: string;
  width: number;
  height: number;
  position?: string;
  /**
   * For laptop-mockup images: size/offset of the image (in % of the card) so only the
   * laptop's screen fills the card. Replaces object-cover.
   */
  crop?: { width: string; height: string; left: string; top: string };
};

type OrbitSide = {
  id: "left" | "right";
  /** Card box at scale 1 (the front slot's size in the design). */
  base: { w: number; h: number };
  /** Design centres of slot 0 and slot 1 on the 1710px canvas. */
  anchors: [Point, Point];
  scale: SlotValues;
  /** White wash over the card, used to push the back slot into the distance. */
  veil: SlotValues;
  /**
   * At least four cards; card i starts at slot i - 1. Slots beyond 2 are hidden
   * "waiting" positions, so extra cards just queue up off-stage.
   */
  cards: OrbitCard[];
};

// The senesh.dev project images are laptop mockups; this crop shows just the screen.
// (Screen ≈ 61.8% × 47% of the image, top-left at 19.6% / 19.4%.)
const LAPTOP_SCREEN = { width: "161.8%", height: "212.1%", left: "-31.7%", top: "-41.1%" };

/** LEFT wheel: graphic design work only (square posts). */
const GRAPHICS: OrbitCard[] = [1, 2, 3, 4, 5].map((n) => ({
  src: `/images/graphics/post${n}.png`,
  width: 383,
  height: 383,
}));

/** RIGHT wheel: website designs only. */
const WEBSITES = {
  synrgy: { src: "/images/showcase-screencapture.png", width: 1857, height: 4096, position: "top" },
  denrex: { src: "/images/work-dennis-trading.png", width: 1441, height: 848 },
  quantuma: { src: "/images/work-quantums.png", width: 1857, height: 4096, position: "top" },
  arca: { src: "/images/projects/arca.webp", width: 1162, height: 962, crop: LAPTOP_SCREEN },
  outboundcode: { src: "/images/projects/outboundcode.webp", width: 1162, height: 952, crop: LAPTOP_SCREEN },
} satisfies Record<string, OrbitCard>;

/**
 * Card frame (both wheels), matching the site's rounded "In numbers" language and the
 * contact section's tilted cards: a thin frosted white frame around a rounded image.
 * Values are at the front-slot size; the wheel scales them with the card.
 * The ScrollJourney copy uses the same values, then dissolves the frame as it lands.
 */
export const CARD_FRAME = {
  pad: 6,
  radius: 22,
  innerRadius: 16,
  background: "rgb(255 255 255 / 0.85)",
  shadow: "0 18px 40px rgb(11 27 48 / 0.22)",
} as const;

const SIDES: OrbitSide[] = [
  {
    id: "left",
    base: { w: 246, h: 246 },
    anchors: [
      { x: 44 + 131 / 2, y: 498 + 131 / 2 }, // "tickets out now tier 1"
      { x: 237 + 246 / 2, y: 645 + 246 / 2 }, // "tickets out now tier 2"
    ],
    scale: [0.4, 131 / 246, 1, 1],
    veil: [0, 0, 0, 0],
    // Graphic design only. Starts with post1 in the back slot and post2 in front.
    cards: [GRAPHICS[4], GRAPHICS[0], GRAPHICS[1], GRAPHICS[2], GRAPHICS[3]],

  },
  {
    id: "right",
    base: { w: 389.681, h: 246 },
    anchors: [
      { x: 1457 + 193 / 2, y: 498 + 114 / 2 }, // "Screenshot 2025-04-21" (Dennis Trading)
      { x: 1141 + 389.681 / 2, y: 645 + 246 / 2 }, // "Screenshot 2025-10-13" (Quantums)
    ],
    scale: [0.35, 193 / 389.681, 1, 1],
    veil: [0.73, 0.73, 0, 0],
    // Website designs only. Quantuma must start in the front slot: it's where the scroll journey takes off.
    cards: [WEBSITES.synrgy, WEBSITES.denrex, WEBSITES.quantuma, WEBSITES.arca, WEBSITES.outboundcode],

  },
];

const OPACITY: SlotValues = [0, 1, 1, 0];
/** How far the wheel's centre sits beyond the two anchors (px). Bigger = flatter arc. */
const WHEEL_OFFSET = 600;
/** Pause between automatic turns and the length of a turn (s). */
const HOLD = 2.6;
const TURN = 0.8;
/** Peak lean while a card is travelling (deg); zero at rest. */
const LEAN = 6;

type Wheel = { centre: Point; radius: number; start: number; step: number };

/** Circle through both anchors whose centre sits WHEEL_OFFSET px below them. */
function wheelFor([a, b]: [Point, Point]): Wheel {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy);
  let nx = -dy / len;
  let ny = dx / len;
  if (ny < 0) {
    nx = -nx;
    ny = -ny;
  }
  const centre = { x: (a.x + b.x) / 2 + nx * WHEEL_OFFSET, y: (a.y + b.y) / 2 + ny * WHEEL_OFFSET };
  const start = Math.atan2(a.y - centre.y, a.x - centre.x);
  let step = Math.atan2(b.y - centre.y, b.x - centre.x) - start;
  if (step > Math.PI) step -= 2 * Math.PI;
  if (step < -Math.PI) step += 2 * Math.PI;
  return { centre, radius: Math.hypot(a.x - centre.x, a.y - centre.y), start, step };
}

function atSlot(values: SlotValues, p: number) {
  if (p <= -1) return values[0];
  if (p >= 2) return values[3];
  const i = Math.floor(p);
  const t = p - i;
  return values[i + 1] + (values[i + 2] - values[i + 1]) * t;
}

/** Map any phase-derived position onto an n-slot cycle [-1, n - 1). */
const wrap = (p: number, n: number) => ((((p + 1) % n) + n) % n) - 1;

/** Card state at a slot position p ∈ [-1, n - 1); from 2 on the card is hidden (exit / waiting). */
function stateAt(side: OrbitSide, wheel: Wheel, p: number) {
  const q = Math.min(p, 2);
  const angle = wheel.start + q * wheel.step;
  const cx = wheel.centre.x + wheel.radius * Math.cos(angle);
  const cy = wheel.centre.y + wheel.radius * Math.sin(angle);
  const travel = q - Math.floor(q);
  return {
    x: cx - side.base.w / 2,
    y: cy - side.base.h / 2,
    scale: atSlot(side.scale, q),
    rotation: Math.sin(travel * Math.PI) * LEAN * Math.sign(wheel.step),
    opacity: atSlot(OPACITY, q),
    veil: atSlot(side.veil, q),
    zIndex: Math.round(q) + 2,
  };
}

const WHEELS = SIDES.map((side) => wheelFor(side.anchors));

const round = (n: number, digits = 2) => Number(n.toFixed(digits));

/** What the ScrollJourney needs to know about the card it takes over. */
export type DetachedCard = { src: string; objectPosition: string; crop: OrbitCard["crop"] | null };

/**
 * Bridge between the wheels and the ScrollJourney. Methods are no-ops until the
 * wheels are animating (desktop + motion allowed).
 */
export const orbitControl = {
  /** Stop the automatic turning and settle on the nearest slot. */
  hold: (): void => {},
  /** Resume automatic turning. `turnNow` turns one slot immediately (used after scroll idle). */
  release: ((() => {}) as (opts?: { turnNow?: boolean }) => void),
  /** True while the right wheel's front card is hidden because a copy took over. */
  isDetached: (): boolean => false,
  /** Extra slots turned by scrolling (0 at the top of the page). */
  setScrollPhase: ((() => {}) as (phase: number) => void),
  /** Hide the right wheel's front card and describe it so a copy can take over. */
  detachFront: (): DetachedCard | null => null,
  /** Show the detached card again. */
  reattach: (): void => {},
};

export function OrbitCards() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (min-width: 1024px)`, () => {
        const sides = SIDES.map((side, s) => ({
          side,
          wheel: WHEELS[s],
          els: gsap.utils.toArray<HTMLElement>(`[data-orbit=${side.id}] [data-orbit-card]`, root.current),
          // Looked up once, not on every frame.
          veils: gsap.utils.toArray<HTMLElement>(`[data-orbit=${side.id}] [data-veil]`, root.current),
          auto: { phase: 0 },
        }));
        let scrollPhase = 0;
        // The right-wheel card hidden while its copy flies (see ScrollJourney).
        let detached: { el: HTMLElement; inner: HTMLElement; autoPhase: number } | null = null;

        const render = () => {
          sides.forEach(({ side, wheel, els, veils, auto }) => {
            els.forEach((el, i) => {
              const pos = wrap(i - 1 + auto.phase + scrollPhase, els.length);
              // If the wheels turned on their own while its copy is away, let the detached
              // card rejoin once it reaches the hidden recycle stretch, so no gap comes round.
              if (detached?.el === el && pos >= 2 && auto.phase > detached.autoPhase + 0.001) {
                detached.inner.style.opacity = "1";
                detached = null;
              }
              const st = stateAt(side, wheel, pos);
              gsap.set(el, {
                x: st.x,
                y: st.y,
                scale: st.scale,
                rotation: st.rotation,
                opacity: st.opacity,
                zIndex: st.zIndex,
              });
              veils[i].style.opacity = String(st.veil);
            });
          });
        };

        const turn = () => {
          sides.forEach(({ auto }, s) => {
            gsap.to(auto, {
              phase: Math.round(auto.phase) + 1,
              duration: TURN,
              ease: EASE.inOut,
              delay: s * 0.08, // right wheel trails the left one slightly
              overwrite: true,
              onUpdate: render,
            });
          });
        };

        const loop = gsap.timeline({ repeat: -1 });
        loop.call(turn, [], HOLD).to({}, { duration: TURN + 0.08 });

        // Turn automatically only while the hero is on screen and the journey isn't holding.
        let inView = true;
        let held = false;
        const sync = () => (inView && !held ? loop.play() : loop.pause());
        ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => {
            inView = self.isActive;
            sync();
          },
        });

        orbitControl.hold = () => {
          if (held) return;
          held = true;
          sync();
          // Settle any half-finished automatic turn on the nearest slot.
          sides.forEach(({ auto }) => {
            gsap.to(auto, { phase: Math.round(auto.phase), duration: 0.3, ease: EASE.out, overwrite: true, onUpdate: render });
          });
        };
        orbitControl.release = (opts) => {
          if (!held) return;
          held = false;
          if (opts?.turnNow && inView) {
            turn();
            loop.restart(); // next automatic turn comes a full HOLD after this one
          }
          sync();
        };
        orbitControl.isDetached = () => detached !== null;
        orbitControl.setScrollPhase = (phase) => {
          scrollPhase = phase;
          render();
        };
        orbitControl.detachFront = () => {
          const right = sides.find((s) => s.side.id === "right")!;
          const settled = Math.round(right.auto.phase);
          const idx = right.els.findIndex((_, i) => wrap(i - 1 + settled, right.els.length) === 1);
          const el = right.els[idx];
          const img = el?.querySelector<HTMLImageElement>("img");
          const inner = el?.querySelector<HTMLElement>("[data-card-inner]");
          if (!el || !img || !inner) return null;
          detached = { el, inner, autoPhase: settled };
          inner.style.opacity = "0";
          return {
            src: img.currentSrc || img.src,
            objectPosition: img.style.objectPosition || "center",
            crop: img.dataset.crop ? (JSON.parse(img.dataset.crop) as OrbitCard["crop"]) : null,
          };
        };
        orbitControl.reattach = () => {
          if (detached) detached.inner.style.opacity = "1";
          detached = null;
        };

        return () => {
          orbitControl.hold = () => {};
          orbitControl.release = () => {};
          orbitControl.isDetached = () => false;
          orbitControl.setScrollPhase = () => {};
          orbitControl.detachFront = () => null;
          orbitControl.reattach();
          orbitControl.reattach = () => {};
        };
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="absolute inset-0">
      {SIDES.map((side, s) => (
        <div key={side.id} data-orbit={side.id} data-anim="orbit" className="absolute inset-0">
          {side.cards.map((card, i) => {
            // Server-render the resting layout so the design is correct before JS runs.
            const st = stateAt(side, WHEELS[s], i - 1);
            return (
              <div
                key={i}
                data-orbit-card
                className="absolute top-0 left-0 will-change-transform"
                style={{
                  width: side.base.w,
                  height: side.base.h,
                  opacity: st.opacity,
                  zIndex: st.zIndex,
                  // Rounded so the server and client strings match during hydration.
                  transform: `translate(${round(st.x)}px, ${round(st.y)}px) scale(${round(st.scale, 4)})`,
                }}
              >
                {/* Visual layer (image, radius, shadow). Separate from the positioned card so the
                    scroll journey can hide it without fighting the wheel's own opacity. */}
                <div
                  data-card-inner
                  className="absolute inset-0"
                  style={{
                    padding: CARD_FRAME.pad,
                    borderRadius: CARD_FRAME.radius,
                    background: CARD_FRAME.background,
                    boxShadow: CARD_FRAME.shadow,
                  }}
                >
                  <div className="relative size-full overflow-hidden" style={{ borderRadius: CARD_FRAME.innerRadius }}>
                  {card.crop ? (
                    <Image
                      src={card.src}
                      alt=""
                      width={card.width}
                      height={card.height}
                      sizes={`${Math.round(side.base.w * 1.7)}px`}
                      data-crop={JSON.stringify(card.crop)}
                      className="absolute max-w-none"
                      style={card.crop}
                    />
                  ) : (
                    <Image
                      src={card.src}
                      alt=""
                      fill
                      sizes={`${Math.round(side.base.w)}px`}
                      className="object-cover"
                      style={{ objectPosition: card.position ?? "center" }}
                    />
                  )}
                  </div>
                  {/* Wash that pushes the back slot into the distance. */}
                  <div data-veil className="absolute inset-0 rounded-[inherit] bg-white" style={{ opacity: st.veil }} />
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
