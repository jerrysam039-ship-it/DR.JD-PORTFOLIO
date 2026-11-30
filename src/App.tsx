import { useCallback, useRef, useState } from 'react';
import { CustomCursor } from './components/layout/CustomCursor';
import { Footer } from './components/layout/Footer';
import { IntroLoader } from './components/layout/IntroLoader';
import { Navbar } from './components/layout/Navbar';
import { ScrollProgressBar } from './components/layout/ScrollProgressBar';
import { SectionDots } from './components/layout/SectionDots';
import { SkipToContent } from './components/layout/SkipToContent';
import { AwardsMembershipsSection } from './components/sections/AwardsMembershipsSection';
import { CareerQualificationsSection } from './components/sections/CareerQualificationsSection';
import { ContactSection } from './components/sections/ContactSection';
import { FeaturedResearchSection } from './components/sections/FeaturedResearchSection';
import { HeroSection } from './components/sections/HeroSection';
import { InternationalSection } from './components/sections/InternationalSection';
import { LeadershipServiceSection } from './components/sections/LeadershipServiceSection';
import { PresentationsSection } from './components/sections/PresentationsSection';
import { PublicationsSection } from './components/sections/PublicationsSection';
import { SpecializationsSection } from './components/sections/SpecializationsSection';
import { SummaryStatsSection } from './components/sections/SummaryStatsSection';
import { GoldToast } from './components/ui/GoldToast';

export function App() {
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimer = useRef<number | null>(null);

  const handleCopyEmail = useCallback(() => {
    setToastVisible(true);
    if (toastTimer.current) {
      window.clearTimeout(toastTimer.current);
    }
    toastTimer.current = window.setTimeout(() => {
      setToastVisible(false);
    }, 2000);
  }, []);

  return (
    <>
      {/* Subtle CSS-only film grain overlay across the page */}
      <div
        aria-hidden="true"
        className="page-grain-overlay no-print pointer-events-none fixed inset-0 z-[45]"
      />
      <SkipToContent />
      <IntroLoader />
      <ScrollProgressBar />
      <CustomCursor />
      <Navbar />
      <SectionDots />

      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <SummaryStatsSection />
        <SpecializationsSection />
        <CareerQualificationsSection />
        <InternationalSection />
        <FeaturedResearchSection />
        <PublicationsSection />
        <PresentationsSection />
        <LeadershipServiceSection />
        <AwardsMembershipsSection />
        <ContactSection onCopyEmail={handleCopyEmail} />
      </main>

      <Footer />
      <GoldToast visible={toastVisible} message="Email copied" />
    </>
  );
}

export default App;
