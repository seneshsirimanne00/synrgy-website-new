import Image from "next/image";
import { GradientSweepText } from "@/components/animations/gradient-sweep-text";
import { HorizontalScroll } from "@/components/animations/horizontal-scroll";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ArrowUpRightIcon, GridIcon } from "@/components/ui/icons";

type Project = {
  title: string;
  /** Delivery dates, where known. */
  date?: string;
  description: string;
  /** What we did. */
  services: string[];
  /** Main technologies. */
  stack: string[];
  image: {
    src: string;
    alt: string;
    /** "cover" for full-bleed mockups, "contain" for transparent laptop mockups on `background`. */
    fit: "cover" | "contain";
    position?: string;
    background?: string;
  };
  href: string;
};

// Projects and copy from senesh.dev (Arjuna Ranatunga Cricket Academy, OutboundCode, Quantuma AI)
// and the previous synrgy site (Deklo Technologies, Denrex Trading).
const PROJECTS: Project[] = [
  {
    title: "Quantuma AI",
    date: "Oct – Dec 2025",
    description:
      "An AI-powered relationship intelligence platform for financial institutions, helping relationship managers uncover client opportunities through multi-agent intelligence and deep financial reasoning.",
    services: ["UI/UX design", "Development"],
    stack: ["Next.js", "TypeScript", "SCSS", "Rive"],
    image: { src: "/images/projects/quantuma.webp", alt: "Quantuma AI website on a laptop", fit: "cover", position: "center 30%" },
    href: "https://quantuma.io/",
  },
  {
    title: "OutboundCode Coaching",
    date: "Jul – Aug 2025",
    description:
      "A website for a German sales coach for tech startups, offering 1:1 coaching and consulting to help founders and sales reps boost outbound performance.",
    services: ["UI/UX design", "Development"],
    stack: ["Next.js", "TypeScript", "SCSS", "Firebase"],
    image: {
      src: "/images/projects/outboundcode.webp",
      alt: "OutboundCode Coaching website on a laptop",
      fit: "cover",
      position: "center 30%",
    },
    href: "https://sheron-coaching.web.app/",
  },
  {
    title: "Arjuna Ranatunga Cricket Academy",
    date: "Jan – Feb 2025",
    description:
      "A website for the legend's international cricket academy, where they coach students in the USA, Canada and Australia.",
    services: ["UI/UX design", "Development"],
    stack: ["Next.js", "TypeScript", "SCSS", "Firebase"],
    image: {
      src: "/images/projects/arca.webp",
      alt: "Arjuna Ranatunga Cricket Academy website on a laptop",
      fit: "cover",
      position: "center 30%",
    },
    href: "https://arjunaranatungacricketacademy.com/",
  },
  {
    title: "Deklo Technologies",
    description: "A company website for one of Sri Lanka's leading solar and renewable energy solutions companies.",
    services: ["Web development"],
    stack: [],
    image: {
      src: "/images/projects/deklo.png",
      alt: "Deklo Technologies website on a laptop",
      fit: "contain",
      background: "linear-gradient(135deg, #22b04b 0%, #7c7a3c 50%, #d94a3a 100%)",
    },
    href: "https://www.deklotechno.com/",
  },
  {
    title: "Denrex Trading",
    description:
      "A company website for the importing arm of the Deklo Technology group, which imports solar panels and inverters.",
    services: ["Web development"],
    stack: [],
    image: {
      src: "/images/projects/denrex.png",
      alt: "Denrex Trading website on a laptop",
      fit: "contain",
      background: "linear-gradient(135deg, #5aa61c 0%, #2f6a12 55%, #1d3a0e 100%)",
    },
    href: "https://www.denrextrading.com/",
  },
];

/** "Selected work": the section pins and the project cards slide left as you scroll (desktop). */
export function Projects() {
  return (
    <HorizontalScroll
      id="work"
      aria-label="Selected work"
      radius={44}
      heading={
        <div>
          <Eyebrow icon={<GridIcon />}>Selected work</Eyebrow>
          <h2 className="mt-6 text-[36px] leading-[1.1] font-medium tracking-[-1px] text-navy sm:text-[48.224px] sm:tracking-[-1.269px]">
            Projects we&apos;re
            <br />
            <GradientSweepText>proud of</GradientSweepText>
          </h2>
          <p className="mt-5 max-w-[340px] text-[16px] leading-[26px] text-body">
            A few of the 15+ websites we&apos;ve designed and built, from AI platforms and coaching brands to solar
            companies.
          </p>
        </div>
      }
    >
      {PROJECTS.map((project) => (
        <article key={project.title} className="flex flex-col">
          <div
            className="relative aspect-video overflow-hidden rounded-[28px] bg-[#F7F7F5]"
            style={project.image.background ? { background: project.image.background } : undefined}
          >
            <Image
              src={project.image.src}
              alt={project.image.alt}
              fill
              sizes="(min-width: 992px) 800px, 90vw"
              className={project.image.fit === "contain" ? "object-contain p-[6%]" : "object-cover"}
              style={{ objectPosition: project.image.position ?? "center" }}
            />
          </div>
          <div className="mt-7 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h3 className="text-[28px] leading-[1.2] font-medium tracking-[-0.6px] text-heading">{project.title}</h3>
            {project.date && <p className="text-[15px] text-body">{project.date}</p>}
          </div>
          <p className="mt-3 max-w-[620px] text-[18px] leading-[28px] text-body">{project.description}</p>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Services and technologies">
            {project.services.map((s) => (
              <li
                key={s}
                className="inline-flex items-center gap-2 rounded-full border border-divider bg-white px-3.5 py-1.5 text-[14px] font-medium text-navy"
              >
                <span aria-hidden className="size-1.5 rounded-full bg-[var(--brand-red-bottom)]" />
                {s}
              </li>
            ))}
            {project.stack.map((t) => (
              <li key={t} className="rounded-full bg-[#F7F7F5] px-3.5 py-1.5 text-[14px] text-body">
                {t}
              </li>
            ))}
          </ul>
          <Button
            href={project.href}
            external
            className="mt-7 h-12 gap-2 self-start px-6"
          >
            Visit site
            <ArrowUpRightIcon />
          </Button>
        </article>
      ))}
    </HorizontalScroll>
  );
}
