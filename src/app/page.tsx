import AboutSection from "@/components/sections/about";
import ContactSection from "@/components/sections/contact";
import HeroSection from "@/components/sections/hero";
import InteractiveMap from "@/components/sections/interactive-map";
import ServicesSection from "@/components/sections/services";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <InteractiveMap />
      <ContactSection />
    </>
  );
}
