"use client";

/**
 * Single place where GSAP plugins are registered. Always import gsap,
 * ScrollTrigger and useGSAP from here (not from "gsap" directly) so plugins
 * are registered exactly once and tree-shaking stays predictable.
 */
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, CustomEase, useGSAP);

/**
 * Motion tokens. Use these names as GSAP `ease` values.
 * - "ui-out":    strong ease-out for things entering/exiting
 * - "ui-in-out": strong ease-in-out for things moving across the screen
 */
CustomEase.create("ui-out", "0.23, 1, 0.32, 1");
CustomEase.create("ui-in-out", "0.77, 0, 0.175, 1");

/** Media query used to gate every non-essential animation. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

export { gsap, ScrollTrigger, useGSAP };
