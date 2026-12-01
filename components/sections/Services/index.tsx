"use client";

import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import { GradientSweepText } from "@/components/animations/gradient-sweep-text";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { DURATION, EASE } from "@/lib/motion";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ArrowUpRightIcon, LayersIcon, MonitorIcon, SparkIcon, SwatchIcon } from "@/components/ui/icons";
import { BrandVisual } from "./BrandVisual";
import { ShowcaseCard } from "./ShowcaseCard";
import { SocialVisual } from "./SocialVisual";

type Service = {
  title: string;
  description: string;
  href: string;
  icon: ReactNode;
  visual: ReactNode;
};

const SERVICES: Service[] = [
  {
    title: "Web design and development",
    description:
      "Fast, accessible marketing sites and web apps, designed around your brand and built to convert, from first wireframe to launch, hosting and support.",
    href: "#work",
    icon: <MonitorIcon className="size-6" />,
    visual: <ShowcaseCard />,
  },
  {
    title: "Social media management and content design",
    description:
      "Scroll-stopping posts, campaigns and event creatives, planned and published for you so your channels stay active and on-brand.",
    href: "#contact",
    icon: <SparkIcon className="size-6" />,
    visual: <SocialVisual />,
  },
  {
    title: "Branding and identity",
    description:
      "Logos, colour, type and reusable components that keep every touchpoint consistent as your team and product grow.",
    href: "#contact",
    icon: <SwatchIcon className="size-6" />,
    visual: <BrandVisual />,
  },
];

const INACTIVE_OPACITY = 0.16;
/** Items become active as their top crosses this line (× viewport height from the top). */
const ACTIVATION_LINE = 0.55;

/**
 * "What we can do for you" — sticky feature list. On desktop the heading and the
 * visual stay pinned while the list scrolls; whichever item crosses the middle of
 * the viewport becomes active and the visual swaps to match. Clicking an item
 * scrolls to it. On small screens the visual sits above the list and items are tapped.
 *
 * The visual frame's first layer (ShowcaseCard) is the ScrollJourney's landing spot:
 * `[data-journey=column]` is the static column it measures from, `[data-journey=visual]`
 * the sticky frame.
 */
export function Services() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const desktop = useRef(false);

  // Scroll-driven activation (desktop). No fade-in on scroll: the list is readable the
  // moment it appears; the heading's colour sweep is the section's one entrance cue.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        desktop.current = true;
        // The active item is whichever one sits across the activation line. Read live
        // from the layout on every scroll, because the sticky landing hold (below)
        // shifts the items by a scroll distance that precomputed trigger positions miss.
        const items = gsap.utils.toArray<HTMLElement>("[data-service-item]");
        const update = () => {
          const line = window.innerHeight * ACTIVATION_LINE;
          let next = 0;
          items.forEach((item, i) => {
            if (item.getBoundingClientRect().top <= line) next = i;
          });
          setActive(next);
        };
        ScrollTrigger.create({ trigger: root.current, start: "top bottom", end: "bottom top", onUpdate: update, onRefresh: update });
        return () => {
          desktop.current = false;
        };
      });
    },
    { scope: root },
  );

  // Item emphasis + visual crossfade whenever the active item changes.
  useGSAP(
    () => {
      const motion = window.matchMedia(MOTION_OK).matches;
      // Reduced motion keeps a short opacity fade (comprehension), drops the scale.
      gsap.to("[data-service-body]", {
        opacity: (i: number) => (i === active ? 1 : INACTIVE_OPACITY),
        duration: motion ? DURATION.swap : DURATION.fade,
        ease: EASE.out,
        overwrite: "auto",
      });
      gsap.utils.toArray<HTMLElement>("[data-service-visual]").forEach((layer, i) => {
        const on = i === active;
        gsap.to(layer, {
          autoAlpha: on ? 1 : 0,
          scale: on || !motion ? 1 : 0.98,
          duration: motion ? DURATION.swap : DURATION.fade,
          ease: EASE.out,
          overwrite: "auto",
          zIndex: on ? 2 : 1,
        });
      });
    },
    { scope: root, dependencies: [active] },
  );

  const select = (i: number) => {
    if (!desktop.current) {
      setActive(i);
      return;
    }
    // Desktop: scroll the item to the activation line; ScrollTrigger does the rest.
    const item = root.current?.querySelectorAll<HTMLElement>("[data-service-item]")[i];
    if (!item) return;
    const r = item.getBoundingClientRect();
    const target = window.scrollY + r.top + r.height / 2 - window.innerHeight * ACTIVATION_LINE;
    const smooth = window.matchMedia(MOTION_OK).matches;
    window.scrollTo({ top: target, behavior: smooth ? "smooth" : "auto" });
  };

  return (
    <section ref={root} id="services" className="px-4 pt-16 pb-24 lg:pt-28 lg:pb-[150px]">
      {/* Landing hold (desktop): the whole grid is sticky at exactly the point where the
          scroll-journey card lands (the visual's sticky top minus its 12px margin), and the
          spacer after it gives it 35vh to stay there — so the section rests while the card
          settles, then scrolls on. Pure CSS, so the sticky heading and visual inside keep working. */}
      <div>
      <div className="mx-auto grid max-w-[1444px] gap-10 motion-safe:lg:sticky motion-safe:lg:top-[calc(max(88px,50vh-328px)-12px)] lg:grid-cols-[568px_minmax(0,801px)] lg:gap-[75px]">
        {/* Left: sticky heading + list */}
        <div className="lg:pl-9">
          <div className="z-10 bg-background pb-6 lg:sticky lg:top-0 lg:pt-[49px]">
            <Eyebrow icon={<LayersIcon />}>Services</Eyebrow>
            <h2
              className="mt-6 text-[36px] leading-[1.1] font-medium tracking-[-1px] text-navy sm:text-[48.224px] sm:tracking-[-1.269px]"
            >
              What we can do
              <br />
              <GradientSweepText>for you</GradientSweepText>
            </h2>
          </div>

          <ul className="lg:pb-[30vh]" aria-label="Services">
            {SERVICES.map((service, i) => {
              const isActive = i === active;
              return (
                <li key={service.title} data-service-item className="border-t-[1.5px] border-divider">
                  <div
                    data-service-body
                    style={{ opacity: isActive ? 1 : INACTIVE_OPACITY }}
                    className="flex items-end gap-6 pt-12 pb-12 lg:pt-16 lg:pb-16"
                  >
                    <button
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => select(i)}
                      className="group min-w-0 flex-1 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
                    >
                      <span className="flex items-center gap-[11px]">
                        <span className="shrink-0 text-heading">{service.icon}</span>
                        <span className="text-[19px] leading-[26.6px] font-semibold text-heading">{service.title}</span>
                      </span>
                      <span className="mt-[15px] block max-w-[460px] text-[15.5px] leading-[22.63px] text-body">
                        {service.description}
                      </span>
                    </button>
                    <Link
                      href={service.href}
                      aria-label={`Open ${service.title}`}
                      tabIndex={isActive ? 0 : -1}
                      className="press grid size-11 shrink-0 place-items-center rounded-full border border-divider bg-[#f6f7f8] text-heading hover:bg-navy hover:text-cream focus-visible:bg-navy focus-visible:text-cream active:bg-navy-hover active:text-cream"
                    >
                      <ArrowUpRightIcon />
                    </Link>
                  </div>
                </li>
              );
            })}
            <li aria-hidden className="border-t-[1.5px] border-divider" />
          </ul>
        </div>

        {/* Right: sticky visual (first on mobile) */}
        <div data-journey="column" className="-order-1 lg:order-none">
          <div
            data-journey="visual"
            className="@container relative aspect-[801/656.24] w-full overflow-hidden rounded-[20px] sm:rounded-[36px] lg:sticky lg:top-[max(88px,calc(50vh-328px))] lg:mt-3"
          >
            {SERVICES.map((service, i) => (
              <div
                key={service.title}
                data-service-visual
                aria-hidden={i !== active}
                className="absolute inset-0"
                style={i === 0 ? undefined : { opacity: 0, visibility: "hidden" }}
              >
                {service.visual}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div aria-hidden className="hidden h-[35vh] motion-safe:lg:block" />
      </div>
    </section>
  );
}
