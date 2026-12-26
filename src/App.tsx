/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AboutSection } from './components/AboutSection';
import { CertificatesSection } from './components/CertificatesSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PageTransition } from './components/PageTransition';
import { ProjectsSection } from './components/ProjectsSection';
import { SectionRail } from './components/SectionRail';
import { SkillsSection } from './components/SkillsSection';
import { TimelineSection } from './components/TimelineSection';

export default function App() {
  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#f8f8f6] text-black">
      <Navbar />
      <SectionRail />
      <main>
        <HeroSection />
        {/* Unified seamless whitish surface merging all sections with zero visible image cuts */}
        <div className="seamless-paper-canvas">
          <PageTransition>
            <AboutSection />
          </PageTransition>
          <SkillsSection />
          <PageTransition>
            <TimelineSection />
          </PageTransition>
          <PageTransition>
            <CertificatesSection />
          </PageTransition>
          <PageTransition>
            <ProjectsSection />
          </PageTransition>
        </div>
      </main>
      <Footer />
      {/* Delicate soft bottom-edge optical blur mist */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 left-0 right-0 h-14 z-20 bg-gradient-to-t from-[#f8f8f6]/70 via-[#f8f8f6]/20 to-transparent backdrop-blur-[3px] bottom-blur-veil"
      />
    </div>
  );
}
