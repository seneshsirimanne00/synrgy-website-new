import Image from "next/image";

const SWATCHES = [
  { name: "Navy", className: "bg-navy" },
  { name: "Cream", className: "bg-cream" },
  { name: "Crimson", className: "bg-[var(--brand-red-top)]" },
  { name: "Coral", className: "bg-[var(--brand-red-bottom)]" },
  { name: "Ink", className: "bg-ticker" },
];

/**
 * Visual for "Branding and identity": a brand style tile on navy.
 * Sized in container-query units (cqw) of the visual frame.
 */
export function BrandVisual() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-navy">
      <div aria-hidden className="scanlines absolute inset-0 opacity-60" />

      <div className="absolute top-1/2 left-1/2 w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-[2.4cqw] bg-white p-[3.6cqw] shadow-[0_2cqw_6cqw_rgba(0,0,0,0.3)]">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[1.4cqw] font-medium tracking-[0.1cqw] text-body uppercase">Brand system</p>
          <p className="font-mono text-[1.4cqw] font-medium text-body">v2.0</p>
        </div>

        {/* Logo lockup */}
        <div className="mt-[2.4cqw] flex items-center justify-center rounded-[1.6cqw] bg-navy py-[3.4cqw]">
          <Image src="/images/synrgy-logo.svg" alt="synrgy logo" width={152} height={36} className="h-auto w-[28%]" />
        </div>

        {/* Palette */}
        <div className="mt-[2.4cqw] grid grid-cols-5 gap-[1.4cqw]">
          {SWATCHES.map((s) => (
            <div key={s.name} className="flex flex-col gap-[0.8cqw]">
              <span className={`aspect-square rounded-[1.2cqw] ring-1 ring-black/5 ${s.className}`} />
              <span className="text-[1.3cqw] text-body">{s.name}</span>
            </div>
          ))}
        </div>

        {/* Type */}
        <div className="mt-[2.4cqw] grid grid-cols-2 gap-[1.4cqw] border-t border-divider pt-[2.4cqw]">
          <div>
            <p className="text-[4.4cqw] leading-none font-medium tracking-[-0.15cqw] text-heading">Aa</p>
            <p className="mt-[0.8cqw] text-[1.3cqw] text-body">Inter — headings &amp; body</p>
          </div>
          <div>
            <p className="font-mono text-[4.4cqw] leading-none font-medium text-heading">Aa</p>
            <p className="mt-[0.8cqw] text-[1.3cqw] text-body">Geist Mono — labels</p>
          </div>
        </div>
      </div>
    </div>
  );
}
