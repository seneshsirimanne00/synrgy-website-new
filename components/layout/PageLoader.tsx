"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { LOADER_SEEN_KEY, markRevealed } from "@/lib/intro";
import { DURATION, EASE } from "@/lib/motion";

/*
 * Page loader — a pixel wipe, white to red.
 *
 * A white screen with the synrgy logo covers the page while it loads. When it's
 * ready, the white breaks into a grid of square tiles and a ragged wavefront sweeps
 * down the screen: each tile flashes blush, then coral, then clears, revealing the
 * red hero underneath. The hero intro starts as the wave passes the headline.
 *
 * - Drawn on one <canvas> (a few hundred rects a frame) — no DOM per tile.
 * - Plays once per browser session; repeat loads skip it (see the inline script in
 *   app/layout.tsx, which hides it before first paint).
 * - Reduced motion: a short fade instead of the wipe.
 * - Failsafe: a CSS animation hides the overlay after a few seconds if JS never runs.
 */

/** Target tile size in CSS px (columns are fitted to the viewport width). */
const TILE = 72;
/** Seconds for the wavefront to cross the screen, top → bottom. */
const SWEEP = 0.75;
/** Random offset per tile (s) — gives the front its ragged, pixelated edge. */
const JITTER = 0.28;
/** Seconds each tile spends on its two in-between colours before clearing. */
const TILE_TIME = 0.14;
/** Show the loader at least this long (s), so it reads as intent, not a flicker. */
const MIN_SHOW = 0.45;
/** Never wait longer than this for the page (s). */
const MAX_WAIT = 2.5;
/** When the hero intro starts, as a fraction of the sweep (the wave reaches the headline). */
const HANDOFF = 0.3;

const WHITE = "#ffffff";
// In-between tiles: a step from the white page toward the brand red.
const MID_A = "#f6c9cc";
const MID_B = "#ec7d86";

export function PageLoader() {
  const overlay = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const logo = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const el = overlay.current!;
    // Skipped this session: CSS already hides it (the inline script flagged <html> before paint).
    if (document.documentElement.dataset.loaderSeen === "1") {
      markRevealed();
      return;
    }
    // JS is running: take over from the CSS failsafe.
    el.style.animation = "none";

    const started = performance.now();
    let frame = 0;
    let cancelled = false;

    const pageReady = new Promise<void>((resolve) => {
      const fonts = document.fonts?.ready ?? Promise.resolve();
      const loaded =
        document.readyState === "complete"
          ? Promise.resolve()
          : new Promise<void>((r) => window.addEventListener("load", () => r(), { once: true }));
      Promise.all([fonts, loaded]).then(() => resolve());
      setTimeout(resolve, MAX_WAIT * 1000);
    });

    const finish = () => {
      try {
        sessionStorage.setItem(LOADER_SEEN_KEY, "1");
      } catch {}
      setGone(true);
    };

    const reveal = () => {
      if (cancelled) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        markRevealed();
        gsap.to(el, { autoAlpha: 0, duration: DURATION.fade, ease: "none", onComplete: finish });
        return;
      }

      // Logo leaves first, quickly, so the wipe reads as the page arriving.
      gsap.to(logo.current, { autoAlpha: 0, y: -8, duration: 0.2, ease: EASE.out });

      const cv = canvas.current!;
      const ctx = cv.getContext("2d")!;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      ctx.scale(dpr, dpr);

      const cols = Math.max(8, Math.round(w / TILE));
      const size = w / cols;
      const rows = Math.ceil(h / size);
      const ease = gsap.parseEase(EASE.inOut);
      // Each tile's start time: its row's place in the sweep (eased) + its own jitter.
      const starts: number[] = [];
      for (let r = 0; r < rows; r++) {
        const rowT = ease(rows > 1 ? r / (rows - 1) : 0) * SWEEP;
        for (let c = 0; c < cols; c++) starts.push(rowT + (Math.random() - 0.5) * JITTER);
      }
      const total = SWEEP + JITTER / 2 + TILE_TIME;

      // Paint the canvas white and drop the overlay's own background, so from here
      // on only the canvas tiles cover the page.
      ctx.fillStyle = WHITE;
      ctx.fillRect(0, 0, w, h);
      el.style.background = "transparent";

      let handedOff = false;
      const t0 = performance.now();
      const draw = (now: number) => {
        const t = (now - t0) / 1000;
        if (!handedOff && t >= SWEEP * HANDOFF) {
          handedOff = true;
          markRevealed();
        }
        ctx.clearRect(0, 0, w, h);
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const u = (t - starts[r * cols + c]) / TILE_TIME;
            if (u >= 1) continue; // cleared
            ctx.fillStyle = u < 0 ? WHITE : u < 0.5 ? MID_A : MID_B;
            // +0.5px overlap hides hairline seams between tiles.
            ctx.fillRect(c * size, r * size, size + 0.5, size + 0.5);
          }
        }
        if (t < total) frame = requestAnimationFrame(draw);
        else finish();
      };
      frame = requestAnimationFrame(draw);
    };

    pageReady.then(() => {
      const wait = Math.max(0, MIN_SHOW * 1000 - (performance.now() - started));
      setTimeout(reveal, wait);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      markRevealed();
    };
  }, []);

  if (gone) return null;

  return (
    <div
      ref={overlay}
      data-page-loader
      aria-hidden
      className="page-loader fixed inset-0 z-[200] grid place-items-center bg-white"
    >
      <canvas ref={canvas} className="absolute inset-0 size-full" />
      <div ref={logo} className="relative w-[148px] sm:w-[180px]">
        <span
          className="block aspect-[152/36] w-full bg-navy"
          style={{
            maskImage: "url(/images/synrgy-logo.svg)",
            WebkitMaskImage: "url(/images/synrgy-logo.svg)",
            maskSize: "100% 100%",
            WebkitMaskSize: "100% 100%",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
          }}
        />
      </div>
    </div>
  );
}
