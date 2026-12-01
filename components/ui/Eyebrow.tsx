import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export { ChartIcon, GridIcon } from "./icons";

/**
 * Section eyebrow, as in "In numbers": a small outlined pill with a line icon.
 * `tone="onBrand"` for the red gradient surfaces (contact card).
 */
export function Eyebrow({
  icon,
  children,
  tone = "light",
  className,
}: {
  icon: ReactNode;
  children: ReactNode;
  tone?: "light" | "onBrand";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[14px] font-medium",
        tone === "onBrand" ? "border-white/35 bg-white/10 text-white" : "border-divider bg-white text-navy",
        className,
      )}
    >
      {icon}
      {children}
    </p>
  );
}
