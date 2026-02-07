import Navbar from "@/components/layout/Navbar";
import AnimatedBackground from "@/components/sections/AnimatedBackground";
import CtaSection from "@/components/sections/CtaSection";
import Footer from "@/components/sections/Footer";
import HeroSection from "@/components/sections/HeroSection";
import ProcessSection from "@/components/sections/ProcessSection";
import ServicesSections from "@/components/sections/ServicesSections";
import StatsSection from "@/components/sections/StatsSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import AboutSection from "@/components/sections/AboutSection";
import MissionVisionSection from "@/components/sections/MissionVisionSection";

export default function Home() {
  return (
    <>
      <AnimatedBackground />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <StatsSection />
        <AboutSection />
        <MissionVisionSection />
        <ServicesSections />
        <ProcessSection />
        <TestimonialsSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
