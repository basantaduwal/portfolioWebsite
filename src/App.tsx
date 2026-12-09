/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { ContactSection } from './components/ContactSection';
import { CursorGlow } from './components/CursorGlow';
import { EditorialRibbon } from './components/EditorialRibbon';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsEducationSection } from './components/SkillsEducationSection';
import { TechEcosystemSection } from './components/TechEcosystemSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[#050505] text-white overflow-x-clip">
        <CursorGlow />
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
    </MotionConfig>
  );
}
