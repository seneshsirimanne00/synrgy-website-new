/**
 * Motion tokens — the one place the site's motion language is defined, so every
 * animation reads as if one designer made it. Calibrated on the hero intro.
 *
 * Rules of thumb (Emil Kowalski / Apple fluid-interface guidance):
 * - Things arriving or leaving use EASE.out; things travelling across the screen
 *   use EASE.inOut; scroll-linked motion is linear and smoothed by SCRUB.
 * - Each element moves once, for one reason. No generic fade-ins on scroll.
 * - Reduced motion keeps short opacity fades, drops movement.
 *
 * GSAP eases are registered under these names in lib/gsap.ts; CSS gets the same
 * curves as `--ease-out` / `--ease-in-out` (Tailwind `ease-out` / `ease-in-out`).
 */

export const EASE = {
  /** Strong ease-out: starts fast, long soft settle. Entrances, exits, state changes. */
  out: "ui-out",
  /** Strong ease-in-out: on-screen movement (wheel turns, snaps). */
  inOut: "ui-in-out",
} as const;

/** The same curves as CSS timing functions (for CSS transitions / WAAPI). */
export const EASE_CSS = {
  out: "cubic-bezier(0.23, 1, 0.32, 1)",
  inOut: "cubic-bezier(0.77, 0, 0.175, 1)",
} as const;

/** Seconds. */
export const DURATION = {
  /** Press feedback, hover. */
  press: 0.16,
  /** Swapping state in place (active item, visual crossfade). */
  swap: 0.4,
  /** Reduced-motion stand-in: a short fade. */
  fade: 0.2,
  /** Text and small elements arriving (hero copy, CTAs). */
  enter: 0.8,
  /** Large elements arriving or travelling (headline lines, cards, wheel turn). */
  move: 0.9,
} as const;

/** Seconds between siblings in a group entrance. */
export const STAGGER = { tight: 0.08, loose: 0.12 } as const;

/** GSAP `scrub` smoothing for every scroll-linked animation (seconds of catch-up). */
export const SCRUB = 0.4;
