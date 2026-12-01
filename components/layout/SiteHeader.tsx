import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
];

/** Transparent header that sits on top of the hero (Figma "Navigation"). */
export function SiteHeader() {
  return (
    <header data-anim="nav" className="absolute inset-x-0 top-6 z-20 px-4">
      <nav className="mx-auto flex h-12 max-w-[1200px] items-center justify-between">
        <Link href="/" aria-label="synrgy home" className="ml-[7px] block">
          <Image src="/images/synrgy-logo.svg" alt="synrgy" width={152} height={36} priority />
        </Link>
        <div className="flex items-center gap-[23px]">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="hidden text-[14px] leading-5 text-cream transition-opacity duration-200 hover:opacity-75 sm:inline"
            >
              {link.label}
            </Link>
          ))}
          <Button href="#contact" surface="brand" className="h-[47px] w-[150px]">
            Contact us
          </Button>
        </div>
      </nav>
    </header>
  );
}
