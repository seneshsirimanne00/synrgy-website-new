import type { ReactNode, SVGProps } from "react";
import { cn } from "@/lib/utils";

/**
 * The site's icon set — one style, taken from the "In numbers" section:
 * thin 1.6 strokes on a 24px grid, round caps and joins, no fills, currentColor.
 * Size with `className` (size-4 in eyebrows and buttons, size-6 next to titles).
 * Add new icons here rather than drawing them inline in a section.
 */
function Icon({ children, className, ...props }: SVGProps<SVGSVGElement> & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cn("size-4 shrink-0", className)}
      {...props}
    >
      {children}
    </svg>
  );
}

type P = { className?: string };

/* Section eyebrows */
export const ChartIcon = ({ className }: P) => (
  <Icon className={className}>
    <path d="M3 21h18M6 21v-7M10.5 21V8M15 21v-9M19.5 21V4" />
  </Icon>
);
export const GridIcon = ({ className }: P) => (
  <Icon className={className}>
    <rect x="3.5" y="3.5" width="7" height="7" rx="1.8" />
    <rect x="13.5" y="3.5" width="7" height="7" rx="1.8" />
    <rect x="3.5" y="13.5" width="7" height="7" rx="1.8" />
    <rect x="13.5" y="13.5" width="7" height="7" rx="1.8" />
  </Icon>
);
export const LayersIcon = ({ className }: P) => (
  <Icon className={className}>
    <path d="m12 3 9 5-9 5-9-5 9-5Z" />
    <path d="m3 13 9 5 9-5" />
  </Icon>
);
export const QuoteIcon = ({ className }: P) => (
  <Icon className={className}>
    <path d="M10 7H6.5A2.5 2.5 0 0 0 4 9.5V12h6V7ZM20 7h-3.5A2.5 2.5 0 0 0 14 9.5V12h6V7Z" />
    <path d="M10 12c0 3-1.5 4.5-4 5M20 12c0 3-1.5 4.5-4 5" />
  </Icon>
);
export const SendIcon = ({ className }: P) => (
  <Icon className={className}>
    <path d="M21 3 10 14M21 3l-7 18-4-7-7-4 18-7Z" />
  </Icon>
);

/* Services */
export const MonitorIcon = ({ className }: P) => (
  <Icon className={className}>
    <rect x="3" y="4" width="18" height="12" rx="2" />
    <path d="M8 20h8M12 16v4" />
  </Icon>
);
export const SparkIcon = ({ className }: P) => (
  <Icon className={className}>
    <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" />
    <path d="M19 16v4M17 18h4" />
  </Icon>
);
export const SwatchIcon = ({ className }: P) => (
  <Icon className={className}>
    <circle cx="8" cy="8" r="4" />
    <circle cx="16" cy="8" r="4" />
    <circle cx="12" cy="15" r="4" />
  </Icon>
);

/* Actions */
export const ArrowUpRightIcon = ({ className }: P) => (
  <Icon className={className}>
    <path d="M7 17 17 7M8 7h9v9" />
  </Icon>
);
export const ArrowUpIcon = ({ className }: P) => (
  <Icon className={className}>
    <path d="M12 20V4M5 11l7-7 7 7" />
  </Icon>
);
export const ChevronRightIcon = ({ className }: P) => (
  <Icon className={className}>
    <path d="m9 5 7 7-7 7" />
  </Icon>
);
export const MailIcon = ({ className }: P) => (
  <Icon className={className}>
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="m4 7 8 6 8-6" />
  </Icon>
);
