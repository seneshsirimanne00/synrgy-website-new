/**
 * Site-wide facts, gathered from the previous synrgy site (synrgy-website.web.app)
 * and senesh.dev. Change contact details here and every section picks them up.
 */
export const SITE = {
  name: "synrgy",
  tagline: "Together, we achieve more than the sum!",
  description:
    "Synrgy is a UX-focused web design and development studio in Colombo, Sri Lanka, building custom websites, UI/UX and graphic design that help businesses grow online.",
  location: "Colombo, Sri Lanka",
  email: "seneshsirimanne00@gmail.com",
  phoneDisplay: "+94 77 334 7828",
  /** wa.me needs the international number without "+" or the leading 0. */
  whatsapp: "https://wa.me/94773347828?text=Hello!%20I%27d%20like%20to%20talk%20about%20a%20website.",
} as const;

export const mailto = (subject = "New project enquiry") =>
  `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`;

/** Headline numbers (senesh.dev, 2026). */
export const STATS = [
  { value: "15+", label: "Projects delivered" },
  { value: "3+", label: "Years in the industry" },
  { value: "6", label: "Hackathons" },
  { value: "9+", label: "Years of graphic design" },
] as const;
