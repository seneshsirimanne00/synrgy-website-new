<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Agent Guide

**Always start here:** [`components/ARCHITECTURE.md`](./components/ARCHITECTURE.md) —
folder layout, how sections are composed into pages, design tokens, and the
GSAP animation conventions.

## Stack

- Next.js (App Router, TypeScript, `create-next-app@latest`), React, Tailwind CSS v4
- GSAP + `@gsap/react` for animation — import only from `@/lib/gsap`
- No CMS: content lives in the section components as typed constants

## Conventions

- Brand colours are CSS variables in `app/globals.css`, exposed as Tailwind
  utilities (`bg-navy`, `text-cream`, …). Never hard-code hex values in components.
- Use **switch-case** for variant routing inside components.
- Every animation is gated behind `gsap.matchMedia()` with `MOTION_OK`
  (prefers-reduced-motion) and scoped with `useGSAP({ scope })`.
- Static assets go in `public/images/` with descriptive names.
