# Components Architecture

> **For any agent working in this repo:** read this before adding or changing
> sections, tokens or animations.

## Folder layout

```
app/
  layout.tsx          ← fonts (Inter, Geist Mono), metadata
  globals.css         ← design tokens + a few named CSS utilities (hero-gradient, scanlines, text-sheen)
  page.tsx            ← composes sections in order
components/
  layout/             ← site-wide chrome (SiteHeader, later SiteFooter)
  sections/<Name>/    ← one folder per page section; index.tsx is the entry
  ui/                 ← small reusable primitives (Button, …)
lib/
  gsap.ts             ← registers GSAP plugins once; exports gsap, ScrollTrigger, useGSAP, MOTION_OK
public/images/        ← static assets exported from Figma
```

## Pages are a list of sections

There is no CMS. A page is a server component that renders sections in order:

```tsx
// app/page.tsx
export default function HomePage() {
  return (
    <main>
      <Hero />
      <Services />
    </main>
  );
}
```

Section content (copy, image paths) lives as typed constants at the top of the
section's `index.tsx`. If a CMS is added later, those constants become props and
the section components stay the same.

## Variants: always switch-case

When a component has visual variants, route them with a `switch` (see
`components/ui/Button.tsx`). Don't use a `Record<string, Component>` map —
switch is easier to skim and gives exhaustiveness checking on union types.

## Design tokens

`app/globals.css` defines brand values as CSS variables in `:root` and maps them
to Tailwind colour utilities in `@theme inline`:

| Token | Utility | Use |
|---|---|---|
| `--brand-navy` | `bg-navy` / `text-navy` | buttons, accent word, headings |
| `--brand-cream` | `text-cream` | text on the red hero |
| `--text-heading` / `--text-body` / `--text-inactive` | `text-heading` / `text-body` / `text-inactive` | light-section copy |
| `--ticker-text` / `--ticker-rule` | `text-ticker` / `bg-ticker-rule` | news ticker |
| `--divider` | `border-divider` | list dividers |

Add new colours there first, then use the utility.

## Typography & icons (reference: the "In numbers" section)

- **Section eyebrow:** `<Eyebrow icon={…}>` from `components/ui/Eyebrow.tsx` — outlined pill,
  14px medium navy, line icon. `tone="onBrand"` on the red gradient surfaces.
- **Section heading:** 36px → 48.224px (sm), weight 500, leading 1.1, tight tracking, navy; the closing
  words wrapped in `GradientSweepText`.
- **Body:** Inter, 16–18px, `text-body`. No mono-uppercase labels — mono is only for the hero ticker
  and decorative mock-ups.
- **Icons:** only from `components/ui/icons.tsx` — 24px grid, 1.6 stroke, round caps/joins,
  `currentColor`. Add new icons there; don't draw SVGs inline in sections (brand glyphs like
  WhatsApp and illustration mock-ups excepted).

## Animation (GSAP)

**Motion language lives in `lib/motion.ts`** (`EASE`, `EASE_CSS`, `DURATION`, `STAGGER`, `SCRUB`)
and in `app/globals.css` (`--ease-out`, `--ease-in-out`, the `.press` class). Never hand-type a
curve, duration or scrub value: use a token. House rules:

- Arriving/leaving → `EASE.out`; travelling across the screen → `EASE.inOut`; scroll-linked →
  linear, smoothed by `SCRUB`.
- Each element moves once, for one reason. No generic fade-ins on scroll; section headings get
  their single entrance cue from the colour sweep (`GradientSweepText`).
- Pressable things use `.press` (scale 0.97 on pointer-down).
- Reduced motion: keep short opacity fades (`DURATION.fade`), drop movement.

- Animated components are client components (`"use client"`).
- Import from `@/lib/gsap`, never from `"gsap"` directly.
- Use `useGSAP(fn, { scope: rootRef })` so selectors are scoped and everything
  is reverted on unmount.
- Wrap non-essential motion in `gsap.matchMedia().add(MOTION_OK, …)` so users
  with reduced motion get the static layout.
- Target elements with `data-anim="…"` attributes rather than class names.
- Server-render the final (visible) state; animations use `gsap.from()` so the
  page is correct with JavaScript disabled.

## Adding a new section

1. Get the Figma node's design context and download its assets into `public/images/`.
2. Create `components/sections/<Name>/index.tsx` (plus sub-components as needed).
3. Map colours to tokens in `globals.css`; add new tokens if needed.
4. Add intro/scroll animation with `useGSAP` + `MOTION_OK`.
5. Render it in `app/page.tsx`.
6. Run `npm run build` and compare against the Figma screenshot at the design width (1710px).
