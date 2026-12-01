import { CountUp } from "@/components/animations/count-up";
import { GradientSweepText } from "@/components/animations/gradient-sweep-text";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ArrowUpIcon, ChartIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

type Stat = {
  value: number;
  suffix: string;
  /** What the number means, in one line. */
  label: string;
  /** Show the ↑ growth arrow. */
  growth?: boolean;
};

// Numbers from senesh.dev (2026) and the previous synrgy site.
const PROJECTS: Stat = {
  value: 15,
  suffix: "+",
  label: "Websites and brands launched, for clients from Colombo to Germany and beyond",
  growth: true,
};
const DESIGN_YEARS: Stat = { value: 9, suffix: "+", label: "Years of graphic design: posters, social and brand work" };
const INDUSTRY_YEARS: Stat = { value: 3, suffix: "+", label: "Years building production UI for UK and US products" };
const HACKATHONS: Stat = { value: 6, suffix: "", label: "Hackathons, shipping working products under pressure" };

/** Seconds between the counters starting, in reading order. */
const STAGGER = 0.12;

/**
 * "In numbers": a pill grid like a stats board. Stat pills count up once on first view
 * (staggered in reading order); line pills are quiet decoration that frames them; the
 * gradient pill carries the headline number.
 */
export function Stats() {
  return (
    <section aria-labelledby="stats-heading" className="px-4 pb-24 lg:pb-[150px]">
      <div className="mx-auto max-w-[1444px] lg:px-9">
        <div className="text-center">
          <Eyebrow icon={<ChartIcon />}>In numbers</Eyebrow>
          <h2
            id="stats-heading"
            className="mt-6 text-[36px] leading-[1.1] font-medium tracking-[-1px] text-navy sm:text-[48.224px] sm:tracking-[-1.269px]"
          >
            The work behind
            <br />
            <GradientSweepText>the studio</GradientSweepText>
          </h2>
        </div>

        <div className="mt-14 flex flex-col gap-4 lg:mt-20 lg:gap-3">
          {/* Row 1 */}
          <div className="grid gap-4 lg:grid-cols-[0.75fr_1fr_1fr] lg:gap-3">
            <DecorPill pattern="cross" />
            <StatPill stat={DESIGN_YEARS} index={0} />
            <StatPill stat={INDUSTRY_YEARS} index={1} />
          </div>
          {/* Row 2 */}
          <div className="grid gap-4 lg:grid-cols-[1fr_0.55fr_1.15fr] lg:gap-3">
            <StatPill stat={HACKATHONS} index={2} />
            <DecorPill pattern="plus" />
            <StatPill stat={PROJECTS} index={3} highlight />
          </div>
        </div>
      </div>
    </section>
  );
}

function StatPill({ stat, index, highlight = false }: { stat: Stat; index: number; highlight?: boolean }) {
  return (
    <div
      className={cn(
        "flex min-h-[180px] flex-col items-start justify-center gap-4 rounded-[48px] px-10 py-8 sm:flex-row sm:items-center sm:gap-7 lg:min-h-[230px] lg:rounded-full lg:px-14",
        highlight
          ? "hero-gradient text-white"
          : "border border-divider bg-[linear-gradient(90deg,#F7F7F5_0%,#ffffff_100%)] text-navy",
      )}
    >
      <p className="flex shrink-0 items-center gap-2 text-[56px] leading-none font-medium tracking-[-2px] lg:text-[76px] lg:tracking-[-3px]">
        {stat.growth && <ArrowUpIcon className="size-10 lg:size-12" />}
        <CountUp to={stat.value} suffix={stat.suffix} delay={index * STAGGER} />
      </p>
      <p className={cn("max-w-[260px] text-[16px] leading-[24px]", highlight ? "text-white/85" : "text-body")}>
        {stat.label}
      </p>
    </div>
  );
}

/** Quiet line-art pills that frame the stats (desktop only). */
function DecorPill({ pattern }: { pattern: "cross" | "plus" }) {
  return (
    <div
      aria-hidden
      className="hidden min-h-[230px] place-items-center rounded-full border border-divider lg:grid"
    >
      {pattern === "cross" ? (
        <svg viewBox="0 0 300 80" className="h-[72px] w-auto text-[var(--brand-red-bottom)] opacity-60" fill="none" stroke="currentColor" strokeWidth="1.5">
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${i * 110 + 10} 0)`}>
              <path d="M0 0 30 30M80 0 50 30M0 80 30 50M80 80 50 50" />
            </g>
          ))}
        </svg>
      ) : (
        <svg viewBox="0 0 120 120" className="h-[110px] w-auto text-[var(--brand-red-bottom)] opacity-60" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M60 0v50M60 70v50M0 60h50M70 60h50" />
        </svg>
      )}
    </div>
  );
}
