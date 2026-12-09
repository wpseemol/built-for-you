import { AboutBand } from "@/components/sections/about-band";
import { ClientsMarquee } from "@/components/sections/clients-marquee";
import { ContactSection } from "@/components/sections/contact";
import { FaqSection } from "@/components/sections/faq";
import { HeroSection } from "@/components/sections/hero";
import { InsightsSection } from "@/components/sections/insights";
import { MissionSection } from "@/components/sections/mission";
import { ServicesSection } from "@/components/sections/services";
import { StatsSection } from "@/components/sections/stats";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { WorksSection } from "@/components/sections/works";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ClientsMarquee />
      <MissionSection />
      <AboutBand />
      <WorksSection />
      <ServicesSection />
      <StatsSection />
      <TestimonialsSection />
      <InsightsSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
