import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { CERTIFICATIONS, CertificateRecord } from './data/certifications';
import { ProjectItem } from './data/projects';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { CertificateModal } from './components/CertificateModal';
import { BackToTop } from './components/BackToTop';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { SkillsSection } from './sections/SkillsSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { CertificationsSection } from './sections/CertificationsSection';
import { EducationSection } from './sections/EducationSection';
import { BeyondCodingSection } from './sections/BeyondCodingSection';
import { ContactSection } from './sections/ContactSection';
import { FooterSection } from './sections/FooterSection';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<CertificateRecord | null>(null);

  const handleNavigateCertificate = (direction: 'prev' | 'next') => {
    if (!selectedCertificate) return;
    const currentIndex = CERTIFICATIONS.findIndex((c) => c.id === selectedCertificate.id);
    if (currentIndex === -1) return;
    const nextIndex =
      direction === 'next'
        ? (currentIndex + 1) % CERTIFICATIONS.length
        : (currentIndex - 1 + CERTIFICATIONS.length) % CERTIFICATIONS.length;
    setSelectedCertificate(CERTIFICATIONS[nextIndex]);
  };

  const openInternshipCertificate = () => {
    const cert = CERTIFICATIONS.find((c) => c.id === 'ipsr-internship') ?? CERTIFICATIONS[0];
    setSelectedCertificate(cert);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#08090D] text-[#F5F5F7]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-[#8B5CF6] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <ExperienceSection onOpenInternshipCertificate={openInternshipCertificate} />
          <CertificationsSection onSelectCertificate={setSelectedCertificate} />
          <EducationSection />
          <BeyondCodingSection />
          <ContactSection />
        </main>

        <FooterSection />

        <BackToTop />

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <CertificateModal
          certificate={selectedCertificate}
          onClose={() => setSelectedCertificate(null)}
          onNavigate={handleNavigateCertificate}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
