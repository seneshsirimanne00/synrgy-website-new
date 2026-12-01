"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { SCRUB } from "@/lib/motion";
import { mailto, SITE } from "@/lib/site";
import { ArrowUpIcon } from "@/components/ui/icons";

type FooterLink = { label: string; href: string; external?: boolean };

/** Static on purpose: the page is prerendered, and a live `new Date()` would be frozen at build time anyway. */
const COPYRIGHT_YEAR = 2026;

const COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: "Services",
    links: [
      { label: "Web design & development", href: "#services" },
      { label: "Social media & content", href: "#services" },
      { label: "Branding & identity", href: "#services" },
    ],
  },
  {
    title: "Studio",
    links: [
      { label: "Our work", href: "#work" },
      { label: "Testimonials", href: "#testimonials" },
      { label: "Contact", href: "#contact" },
    ],
  },
];

// TODO(content): no legal pages exist yet; point these at them once they do.
const LEGAL: FooterLink[] = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms & Conditions", href: "#" },
];

const CONTACT: FooterLink[] = [
  { label: "Email us", href: mailto() },
  { label: "WhatsApp", href: SITE.whatsapp, external: true },
];

/** The logo used as a mask, so it can be filled with any colour or gradient. */
const LOGO_MASK = {
  maskImage: "url(/images/synrgy-logo.svg)",
  WebkitMaskImage: "url(/images/synrgy-logo.svg)",
  maskSize: "100% 100%",
  WebkitMaskSize: "100% 100%",
  maskRepeat: "no-repeat",
  WebkitMaskRepeat: "no-repeat",
} as const;

/**
 * Site footer: a white rounded panel (logo, link columns, legal row) over a band
 * where a giant synrgy wordmark is cut out of the brand gradient and rises into
 * place as the footer scrolls in.
 */
export function SiteFooter() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-anim=wordmark]",
          { yPercent: 18 },
          {
            yPercent: 0,
            ease: "none",
            scrollTrigger: { trigger: "[data-anim=band]", start: "top bottom", end: "bottom bottom", scrub: SCRUB },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <footer ref={root} className="bg-[#F7F7F5] px-2 pb-2 sm:px-3 sm:pb-3">
      <div className="overflow-clip rounded-[28px] bg-white sm:rounded-[40px]">
        {/* Top panel */}
        <div className="grid gap-12 px-6 pt-10 pb-8 sm:px-12 sm:pt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
          <div className="flex flex-col justify-between gap-10">
            <Link href="/" aria-label="synrgy home" className="block w-[180px] sm:w-[240px]">
              <span aria-hidden className="block aspect-[152/36] w-full bg-navy" style={LOGO_MASK} />
            </Link>
            <p className="max-w-[380px] text-[16px] leading-[26px] text-body">
              A UX-focused web design and development studio based in {SITE.location}. {SITE.tagline}
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
            {COLUMNS.map((col) => (
              <LinkList key={col.title} title={col.title} links={col.links} strong />
            ))}
            <LinkList title="Legal" links={LEGAL} />
            <LinkList title="Get in touch" links={CONTACT} />
          </nav>
        </div>

        <div className="flex flex-col gap-3 border-t border-divider px-6 py-6 text-[13px] text-body sm:flex-row sm:items-center sm:justify-between sm:px-12">
          <p>© {COPYRIGHT_YEAR} synrgy. All rights reserved.</p>
          <a href="#top" className="inline-flex items-center gap-1.5 font-medium text-heading hover:text-navy-hover">
            Back to top
            <ArrowUpIcon className="size-3.5" />
          </a>
        </div>

        {/* Wordmark band */}
        <div data-anim="band" aria-hidden className="hero-gradient relative h-[34vw] max-h-[520px] min-h-[140px] overflow-clip">
          {/* Darken the band so the wordmark (same gradient, full strength) reads as lit from inside. */}
          <div className="absolute inset-0 bg-[rgb(11_27_48/0.55)]" />
          <div className="scanlines absolute inset-0" />

          {/* Accent bars (from the design's "brand bar" motif) */}
          <span className="absolute top-[12%] right-[2.5%] h-[8%] w-[11%] bg-[var(--brand-red-bottom)]" />
          <span className="absolute top-[26%] right-[7.5%] h-[8%] w-[6%] bg-[var(--brand-red-bottom)]" />

          <div
            data-anim="wordmark"
            className="hero-gradient absolute inset-x-[3%] bottom-[-9%] aspect-[152/36] brightness-125 saturate-[1.1]"
            style={LOGO_MASK}
          />
        </div>
      </div>
    </footer>
  );
}

function LinkList({ title, links, strong = false }: { title: string; links: FooterLink[]; strong?: boolean }) {
  return (
    <div>
      <p className="text-[14px] font-medium text-navy">{title}</p>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={
                strong
                  ? "text-[16px] font-medium text-heading transition-colors hover:text-navy-hover"
                  : "text-[14px] text-body transition-colors hover:text-heading"
              }
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
