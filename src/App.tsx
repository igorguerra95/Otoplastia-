import React, { useCallback, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Pricing } from './components/Pricing';
import { AboutAndTestimonials } from './components/AboutAndTestimonials';
import { ContactScheduler } from './components/ContactScheduler';
import { Footer } from './components/Footer';
import { FloatingContactButton } from './components/FloatingContactButton';
import { SERVICES } from './data/clinicData';

export default function App() {
  const [selectedOption, setSelectedOption] = useState<string>(SERVICES[0].title);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const scrollToContact = useCallback((preselect?: string) => {
    if (preselect) {
      setSelectedOption(preselect);
    }
    const target = document.getElementById('contato');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 450);
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
        <Navbar onContactClick={() => scrollToContact()} />

        <main>
          <Hero onContactClick={() => scrollToContact()} />

          <Services
            onSelectService={(serviceTitle) => scrollToContact(serviceTitle)}
          />

          <Pricing onSelectPlan={(planValue) => scrollToContact(planValue)} />

          <AboutAndTestimonials onContactClick={() => scrollToContact()} />

          <ContactScheduler
            selectedOption={selectedOption}
            onOptionChange={setSelectedOption}
            nameInputRef={nameInputRef}
          />
        </main>

        <Footer />

        <FloatingContactButton onClick={() => scrollToContact()} />
      </div>
    </MotionConfig>
  );
}
