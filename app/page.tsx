import TopNav from "@/sections/TopNav";
import HeroSection from "@/sections/HeroSection";
import AboutSection from "@/sections/AboutSection";
import ExperienceSection from "@/sections/ExperienceSection";
import ProjectsSection from "@/sections/ProjectsSection";
import SkillsSection from "@/sections/SkillsSection";
import WhatIBringSection from "@/sections/WhatIBringSection";
import ContactSection from "@/sections/ContactSection";
import FooterSection from "@/sections/FooterSection";
import AuroraBackground from "@/components/ui/AuroraBackground";

export default function HomePage() {
  return (
    <>
      <AuroraBackground />
      <TopNav />
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <WhatIBringSection />
        <ContactSection />
      </main>
      <FooterSection />
    </>
  );
}
