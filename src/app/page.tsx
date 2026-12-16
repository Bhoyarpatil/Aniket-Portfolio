import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsMarquee } from "@/components/sections/SkillsMarquee";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { IntroSplash } from "@/components/ui/IntroSplash";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <IntroSplash />
      <ScrollProgress />
      <CustomCursor />
      <CommandPalette />
      <Navbar />
      <main>
        <HeroSection />
        <SkillsMarquee />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}
