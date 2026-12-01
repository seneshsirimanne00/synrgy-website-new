import Image from "next/image";

/**
 * Visual for "Social media management and content design": a social post on the
 * hero's brand gradient. Sized in container-query units (cqw) of the visual frame.
 */
export function SocialVisual() {
  return (
    <div className="hero-gradient absolute inset-0 overflow-hidden">
      <div aria-hidden className="scanlines absolute inset-0" />

      {/* Post */}
      <div className="absolute top-1/2 left-1/2 w-[46%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[2.4cqw] bg-white shadow-[0_2cqw_5cqw_rgba(11,27,48,0.25)]">
        <div className="flex items-center gap-[1.4cqw] px-[2cqw] py-[1.6cqw]">
          <span className="grid size-[4.2cqw] place-items-center rounded-full bg-navy font-mono text-[1.6cqw] font-medium text-cream">
            s
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-[1.6cqw] font-semibold text-heading">synrgy</span>
            <span className="text-[1.3cqw] text-body">Colombo, Sri Lanka</span>
          </span>
          <span aria-hidden className="ml-auto text-[2cqw] leading-none text-body">
            •••
          </span>
        </div>
        <div className="relative aspect-square">
          <Image src="/images/work-jungle-jam.png" alt="Jungle Jam event poster designed by synrgy" fill sizes="370px" className="object-cover" />
        </div>
        <div className="flex items-center gap-[1.8cqw] px-[2cqw] pt-[1.6cqw] text-heading">
          <HeartIcon />
          <CommentIcon />
          <ShareIcon />
        </div>
        <p className="px-[2cqw] pt-[1cqw] pb-[2cqw] text-[1.4cqw] text-body">
          <span className="font-semibold text-heading">synrgy</span> Tickets out now for The Jungle Jam
        </p>
      </div>

      {/* Floating stat */}
      <div className="absolute top-[16%] right-[9%] rounded-[1.6cqw] bg-white px-[2cqw] py-[1.4cqw] shadow-[0_1.5cqw_4cqw_rgba(11,27,48,0.2)]">
        <p className="text-[1.3cqw] text-body">Content design</p>
        <p className="text-[2.8cqw] leading-tight font-semibold text-heading">New post</p>
      </div>
    </div>
  );
}

const iconClass = "size-[2.8cqw]";

function HeartIcon() {
  return (
    <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M12 20s-7-4.35-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 10c0 5.65-7 10-7 10Z" strokeLinejoin="round" />
    </svg>
  );
}

function CommentIcon() {
  return (
    <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M20 12a8 8 0 0 1-11.6 7.14L4 20l.9-4.2A8 8 0 1 1 20 12Z" strokeLinejoin="round" />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M21 3 10 14M21 3l-7 18-4-7-7-4 18-7Z" strokeLinejoin="round" />
    </svg>
  );
}
