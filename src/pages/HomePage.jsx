import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { HeroSection } from '../components/sections/HeroSection';
import { AboutSection } from '../components/sections/AboutSection';
import { ExpertiseSection } from '../components/sections/ExpertiseSection';
import { PortfolioSection } from '../components/sections/PortfolioSection';
import { AISolutionsSection } from '../components/sections/AISolutionsSection';
import { TechnologiesSection } from '../components/sections/TechnologiesSection';
import { ProcessSection } from '../components/sections/ProcessSection';
import { WhyChooseUsSection } from '../components/sections/WhyChooseUsSection';
import { ContactSection } from '../components/sections/ContactSection';

export function HomePage() {
  const location = useLocation();
  const [preselectedService, setPreselectedService] = useState(
    () => location.state?.preselectedService || ''
  );

  useEffect(() => {
    if (location.state?.preselectedService) {
      setPreselectedService(location.state.preselectedService);
    }
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, [location]);

  return (
    <main className="bg-[#030C27]">
      <HeroSection />
      <AboutSection />
      <ExpertiseSection onSelectService={setPreselectedService} />
      <PortfolioSection />
      <AISolutionsSection />
      <TechnologiesSection />
      <ProcessSection />
      <WhyChooseUsSection />
      <ContactSection preselectedService={preselectedService} />
    </main>
  );
}
