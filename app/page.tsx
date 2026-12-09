import { ContactSection } from "@/components/sections/contact";
import { FaqSection } from "@/components/sections/faq";
import { HeroSection } from "@/components/sections/hero";
import { PackagesSection } from "@/components/sections/packages";
import { ProcessSection } from "@/components/sections/process";
import { ServicesSection } from "@/components/sections/services";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { WhySection } from "@/components/sections/why";
import { WorksSection } from "@/components/sections/works";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <WorksSection />
      <WhySection />
      <ProcessSection />
      <PackagesSection />
      <TestimonialsSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
