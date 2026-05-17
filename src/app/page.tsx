import { Hero } from "@/components/sections/Hero";
import { PainBlock } from "@/components/sections/PainBlock";
import { WhyMe } from "@/components/sections/WhyMe";
import { Services } from "@/components/sections/Services";
import { Cases } from "@/components/sections/Cases";
import { HowWeWork } from "@/components/sections/HowWeWork";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Footer } from "@/components/sections/Footer";
import { StickyMobileCTA } from "@/components/ui/StickyMobileCTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <PainBlock />
      <WhyMe />
      <Services />
      <Cases />
      <HowWeWork />
      <Testimonials />
      <FAQ />
      <FinalCTA />
      <Footer />
      <StickyMobileCTA />
    </main>
  );
}
