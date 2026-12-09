
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AboutSection } from './AboutSection';
import { BookingSection } from './BookingSection';
import { ContactSection } from './ContactSection';
import { ExpertsSection } from './ExpertsSection';
import { Footer } from './Footer';
import { GallerySection } from './GallerySection';
import { HeroSection } from './HeroSection';
import { Navbar } from './Navbar';
import { ServicesSection } from './ServicesSection';
import { SocialSection } from './SocialSection';
import { TestimonialsSection } from './TestimonialsSection';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedService, setSelectedService] = useState<string>('');

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main section[id]'));
    if (!sections.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            if (id) {
              setActiveSection(id);
            }
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleBookService = (serviceName: string) => {
    setSelectedService(serviceName);
    const bookingEl = document.getElementById('booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Navbar activeSection={activeSection} onNavigate={setActiveSection} />

      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection onBookService={handleBookService} />
        <GallerySection />
        <ExpertsSection />
        <TestimonialsSection />
        <SocialSection />
        <BookingSection
          selectedService={selectedService}
          onSelectService={setSelectedService}
        />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
