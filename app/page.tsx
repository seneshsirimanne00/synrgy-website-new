import { SiteFooter } from "@/components/layout/SiteFooter";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { ScrollJourney } from "@/components/sections/ScrollJourney";
import { Services } from "@/components/sections/Services";
import { Statement } from "@/components/sections/Statement";
import { Stats } from "@/components/sections/Stats";
import { Testimonials } from "@/components/sections/Testimonials";

export default function HomePage() {
  return (
    <>
    <main className="relative">
      <Hero />
      <Services />
      <Statement />
      <Stats />
      <Projects />
      <Testimonials />
      <Contact />
      {/* Overlay card that flies from the hero to the Services laptop on scroll. */}
      <ScrollJourney />
    </main>
    <SiteFooter />
    </>
  );
}
