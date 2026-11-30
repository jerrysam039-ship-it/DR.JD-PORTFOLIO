import { lazy, Suspense, useCallback, useRef, useState } from 'react';
import { CustomCursor } from './components/layout/CustomCursor';
import { Footer } from './components/layout/Footer';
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
import { VenturesSection } from './components/sections/VenturesSection';
import { GoldToast } from './components/ui/GoldToast';
import { SectionDivider } from './components/ui/SectionDivider';

const IntroLoader = lazy(() => import('./components/layout/IntroLoader'));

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
      <div
        aria-hidden="true"
        className="page-grain-overlay no-print pointer-events-none fixed inset-0 z-[45]"
      />
      <SkipToContent />
      <Suspense fallback={null}>
        <IntroLoader />
      </Suspense>
      <ScrollProgressBar />
      <CustomCursor />
      <Navbar />
      <SectionDots />

      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <SectionDivider />
        <SummaryStatsSection />
        <SectionDivider />
        <SpecializationsSection />
        <SectionDivider />
        <CareerQualificationsSection />
        <SectionDivider />
        <InternationalSection />
        <SectionDivider />
        <FeaturedResearchSection />
        <SectionDivider />
        <PublicationsSection />
        <SectionDivider />
        <PresentationsSection />
        <SectionDivider />
        <LeadershipServiceSection />
        <SectionDivider />
        <VenturesSection />
        <SectionDivider />
        <AwardsMembershipsSection />
        <SectionDivider />
        <ContactSection onCopyEmail={handleCopyEmail} />
      </main>

      <Footer />
      <GoldToast visible={toastVisible} message="Email copied" />
    </>
  );
}

export default App;
