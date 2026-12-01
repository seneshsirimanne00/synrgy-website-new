"use client";

import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { GradientSweepText } from "@/components/animations/gradient-sweep-text";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { SCRUB } from "@/lib/motion";
import { mailto, SITE } from "@/lib/site";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MailIcon, SendIcon } from "@/components/ui/icons";

/**
 * Closing call to action: one big card in the hero's red gradient, a centred headline,
 * and two badge buttons for the two ways to reach us (email, WhatsApp).
 *
 * Two tilted cards fade off the bottom corners, following the hero's rule:
 * graphic design on the LEFT, websites on the RIGHT. They rise and straighten a
 * touch as the card scrolls in (scroll-linked, so they settle as the CTA centres).
 */
export function Contact() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (min-width: 1024px)`, () => {
        const trigger = { trigger: root.current, start: "top bottom", end: "center center", scrub: SCRUB };
        gsap.fromTo("[data-cta-card=left]", { y: 80, rotation: -14 }, { y: 0, rotation: -9, ease: "none", scrollTrigger: trigger });
        gsap.fromTo("[data-cta-card=right]", { y: 80, rotation: 18 }, { y: 0, rotation: 12, ease: "none", scrollTrigger: trigger });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="contact" aria-labelledby="contact-heading" className="bg-[#F7F7F5] px-2 pt-24 pb-3 sm:px-3 lg:pt-[120px]">
      <div className="hero-gradient relative isolate overflow-clip rounded-[28px] px-6 pt-24 pb-28 text-center text-white sm:rounded-[40px] lg:min-h-[760px] lg:px-10 lg:pt-[150px] lg:pb-[260px]">
        <div aria-hidden className="scanlines pointer-events-none absolute inset-0 -z-10" />
        {/* Soft light from the top, as in the reference. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[60%] bg-[radial-gradient(60%_70%_at_50%_0%,rgb(255_255_255/0.28),transparent_70%)]"
        />

        {/* Left: graphic design */}
        <TiltCard side="left" className="left-[3%] w-[min(30vw,420px)]">
          <div className="relative aspect-square">
            <Image src="/images/graphics/post2.png" alt="" fill sizes="420px" className="object-cover" />
          </div>
        </TiltCard>

        {/* Right: website design */}
        <TiltCard side="right" className="right-[3%] w-[min(34vw,500px)]">
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image
              src="/images/work-dennis-trading.png"
              alt=""
              width={1441}
              height={848}
              sizes="500px"
              className="absolute inset-0 size-full object-cover object-top"
            />
          </div>
        </TiltCard>

        <div className="relative mx-auto max-w-[860px]">
          <Eyebrow icon={<SendIcon />} tone="onBrand">
            Get in touch
          </Eyebrow>
          <h2
            id="contact-heading"
            className="mt-6 text-[40px] leading-[1.08] font-medium tracking-[-1.2px] sm:text-[60px] sm:tracking-[-2px] lg:text-[84px] lg:tracking-[-3px]"
          >
            Your next website
            <br />
            <GradientSweepText>starts here</GradientSweepText>
          </h2>
          <p className="mx-auto mt-6 max-w-[560px] text-[17px] leading-[27px] text-white/90 sm:text-[19px] sm:leading-[30px]">
            Let&apos;s make a website together. Tell us what you&apos;re building and we&apos;ll come back with a plan
            and a quote, from Starter to Pro packages.
          </p>

          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Badge
              href={mailto()}
              icon={<MailIcon className="size-5" />}
              iconClass="bg-navy text-cream"
              kicker="Email us"
              title="Start a project"
            />
            <Badge
              href={SITE.whatsapp}
              external
              icon={<WhatsAppIcon />}
              iconClass="bg-[#25D366] text-white"
              kicker={SITE.phoneDisplay}
              title="Chat on WhatsApp"
            />
          </div>
          <p className="mt-5 text-[14px] text-white/75">Based in {SITE.location}. Working with clients worldwide.</p>
        </div>
      </div>
    </section>
  );
}

/** A tilted, frosted card that fades into the gradient at the bottom (desktop only). */
function TiltCard({ side, className, children }: { side: "left" | "right"; className: string; children: ReactNode }) {
  return (
    <div
      aria-hidden
      data-cta-card={side}
      className={`pointer-events-none absolute bottom-[-6%] -z-10 hidden rounded-[22px] bg-white/85 p-3 shadow-[0_24px_60px_rgb(11_27_48/0.25)] lg:block ${className}`}
      style={{
        transform: `rotate(${side === "left" ? -9 : 12}deg)`,
        maskImage: "linear-gradient(to bottom, black 35%, transparent 92%)",
        WebkitMaskImage: "linear-gradient(to bottom, black 35%, transparent 92%)",
      }}
    >
      <div className="overflow-hidden rounded-[14px]">{children}</div>
    </div>
  );
}

/** App-store-style badge: coloured icon tile, small kicker, bold title. */
function Badge({
  href,
  external = false,
  icon,
  iconClass,
  kicker,
  title,
}: {
  href: string;
  external?: boolean;
  icon: ReactNode;
  iconClass: string;
  kicker: string;
  title: string;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="press flex min-w-[250px] items-center gap-3 rounded-full bg-white py-2 pr-7 pl-2 text-left text-heading shadow-[0_8px_24px_rgb(11_27_48/0.18)] hover:bg-[#F7F7F5] focus-visible:bg-[#F7F7F5] active:bg-[#ECEBE6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
    >
      <span className={`grid size-11 shrink-0 place-items-center rounded-full ${iconClass}`}>{icon}</span>
      <span className="flex flex-col leading-tight">
        <span className="text-[12px] font-medium text-body">{kicker}</span>
        <span className="text-[20px] font-semibold tracking-[-0.3px]">{title}</span>
      </span>
    </a>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
      <path d="M12 2.5a9.5 9.5 0 0 0-8.2 14.3L2.5 21.5l4.8-1.3A9.5 9.5 0 1 0 12 2.5Zm0 17.2a7.7 7.7 0 0 1-3.9-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A7.7 7.7 0 1 1 12 19.7Zm4.2-5.7c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.3 6.3 0 0 1-3.1-2.7c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.7-1.7c-.2-.4-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6a2.5 2.5 0 0 0 1.7-1.2 2 2 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3Z" />
    </svg>
  );
}
