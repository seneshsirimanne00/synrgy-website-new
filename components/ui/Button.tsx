import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  variant?: "solid" | "outline";
  /**
   * What the button sits on, so the hover colour still pops:
   * "light" pages snap to the brand crimson; on the red "brand" surfaces
   * (hero, header) crimson would vanish, so it snaps to deep ink instead.
   */
  surface?: "light" | "brand";
  className?: string;
  /** Open in a new tab (for links to other sites). */
  external?: boolean;
  children: ReactNode;
};

// Motion (colour snap timing + 0.97 press) comes from `.press` in globals.css.
const base =
  "press inline-flex items-center justify-center rounded-full text-[15px] font-medium leading-[18px] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream";

function variantClasses(variant: ButtonProps["variant"], surface: ButtonProps["surface"]) {
  switch (variant) {
    case "outline":
      return "border-[1.5px] border-navy text-navy hover:bg-navy hover:text-cream focus-visible:bg-navy focus-visible:text-cream active:bg-navy-hover active:text-cream";
    case "solid":
    default:
      return surface === "brand"
        ? "bg-navy text-cream hover:bg-heading focus-visible:bg-heading active:bg-navy-hover"
        : "bg-navy text-cream hover:bg-[var(--brand-red-top)] focus-visible:bg-[var(--brand-red-top)] active:bg-[var(--brand-red-bottom)]";
  }
}

export function Button({
  href,
  variant = "solid",
  surface = "light",
  className = "",
  external = false,
  children,
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={cn(base, variantClasses(variant, surface), className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </Link>
  );
}
