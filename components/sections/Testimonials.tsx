import { ExpandingCards, type ExpandingCard } from "@/components/animations/expanding-cards";
import { GradientSweepText } from "@/components/animations/gradient-sweep-text";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { QuoteIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

/** A glassy diagonal gradient behind a card. `tone` is the text colour that reads on it. */
type Glass = { from: string; to: string; tone: "light" | "dark" };

const GLASS = {
  signalRed: { from: "#FF3B30", to: "#262D57", tone: "light" },
  velvetSunset: { from: "#940A3C", to: "#DCAAA4", tone: "light" },
  mintHorizon: { from: "#50E8D1", to: "#A89FC8", tone: "dark" },
  /** The site's own hero red, into the orange glow. */
  synrgyEmber: { from: "#CF1637", to: "#FF972F", tone: "light" },
} satisfies Record<string, Glass>;

type Testimonial = {
  name: string;
  role: string;
  /** Excerpt of the full testimonial on senesh.dev, kept to the original wording. */
  quote: string;
  glass: Glass;
};

// Real testimonials from senesh.dev, excerpted to fit the cards.
const TESTIMONIALS: Testimonial[] = [
  {
    name: "Nadun Nissanka",
    role: "UX Design Engineer @ Mid Funnel",
    quote: "“His ability to solve complex UI layouts and address challenging UX problems was exceptional.”",
    glass: GLASS.signalRed,
  },
  {
    name: "Vibudha Ramanayake",
    role: "Lead UI/UX Engineer @ Softlogic",
    quote: "“His proficiency in front-end development … allows him to bridge the gap between design and development seamlessly.”",
    glass: GLASS.velvetSunset,
  },
  {
    name: "Eranga Manoj",
    role: "Software Engineer @ SAP",
    quote: "“I knew he had an eye for UX … delivering high quality work that impressed all the stakeholders.”",
    glass: GLASS.mintHorizon,
  },
  // TODO(content): placeholder — replace with a real, approved testimonial before launch.
  {
    name: "Client name",
    role: "Role @ Company",
    quote: "“Placeholder testimonial: a short, specific result from a client in one or two lines.”",
    glass: GLASS.synrgyEmber,
  },
];

/** Fine film grain, so the gradient reads as a material rather than flat colour. */
const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

function GlassBackground({ glass }: { glass: Glass }) {
  return (
    <div className="relative" style={{ background: `linear-gradient(135deg, ${glass.from} 0%, ${glass.to} 100%)` }}>
      {/* Sheen: light catching the top of the glass. */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(255_255_255/0.1)_0%,rgb(255_255_255/0)_40%)]" />
      {/* Soft glare in the top-left corner, where the gradient is brightest. */}
      <div className="absolute inset-0 bg-[radial-gradient(55%_45%_at_12%_0%,rgb(255_255_255/0.12),transparent_70%)]" />
      {/* Grain. */}
      <div className="absolute inset-0 opacity-[0.18] mix-blend-overlay" style={{ backgroundImage: GRAIN }} />
      {/* Bright inner edge, like the rim of a glass pane. */}
      <div className="absolute inset-0 rounded-[inherit] shadow-[inset_0_1px_0_rgb(255_255_255/0.35),inset_0_0_0_1px_rgb(255_255_255/0.12)]" />
    </div>
  );
}

const items: ExpandingCard[] = TESTIMONIALS.map((t) => {
  const dark = t.glass.tone === "dark";
  return {
    label: t.name,
    media: <GlassBackground glass={t.glass} />,
    content: (
      <figure className={cn("max-w-[560px]", dark ? "text-heading" : "text-white")}>
        <blockquote className="text-[24px] leading-[1.2] font-medium tracking-[-0.4px] lg:text-[30px] lg:tracking-[-0.6px]">
          {t.quote}
        </blockquote>
        <figcaption className={cn("mt-5 text-[15px]", dark ? "text-heading/75" : "text-white/80")}>
          {t.name}, {t.role}
        </figcaption>
      </figure>
    ),
  };
});

/** Testimonials: a row of slim cards; the one you point at (or focus) expands to show its quote. */
export function Testimonials() {
  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="px-4 py-24 lg:py-[150px]">
      <div className="mx-auto max-w-[1444px] lg:px-9">
        <Eyebrow icon={<QuoteIcon />}>Testimonials</Eyebrow>
        <h2
          id="testimonials-heading"
          className="mt-6 text-[36px] leading-[1.1] font-medium tracking-[-1px] text-navy sm:text-[48.224px] sm:tracking-[-1.269px]"
        >
          Kind words from
          <br />
          <GradientSweepText>people we&apos;ve worked with</GradientSweepText>
        </h2>
        {/* Glass gradients carry their own contrast, so no dark overlay. Motion: the
            component's defaults (650ms drawer-curve morph, slide-in quotes). */}
        <ExpandingCards
          items={items}
          background="var(--brand-navy)"
          overlay={false}
          className="mt-12 lg:mt-16"
        />
      </div>
    </section>
  );
}
