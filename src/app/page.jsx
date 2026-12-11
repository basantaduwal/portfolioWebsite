import { AmbientEmbers } from '../components/common/AmbientEmbers';
import { CursorGlow } from '../components/common/CursorGlow';
import { ScrollReset } from '../components/common/ScrollReset';
import { EditorialRibbon } from '../components/layout/EditorialRibbon';
import { Navbar } from '../components/layout/Navbar';
import { ContactSection } from '../components/sections/ContactSection';
import { HeroSection } from '../components/sections/HeroSection';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { SkillsEducationSection } from '../components/sections/SkillsEducationSection';
import { TechEcosystemSection } from '../components/sections/TechEcosystemSection';

export default function HomePage() {
  return (
    <div className="relative min-h-screen w-full bg-[#050505] text-white overflow-x-clip">
      <ScrollReset />
      <CursorGlow />
      <AmbientEmbers />
      <Navbar />
      <main>
        <HeroSection />
        <EditorialRibbon />
        <TechEcosystemSection />
        <ProjectsSection />
        <SkillsEducationSection />
      </main>
      <ContactSection />
    </div>
  );
}
