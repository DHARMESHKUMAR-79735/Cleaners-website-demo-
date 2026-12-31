/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { BookingModal } from './components/BookingModal';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { Navbar } from './components/Navbar';
import { QuoteCalculator, type ConfirmedBooking } from './components/QuoteCalculator';
import { ReviewsSection } from './components/ReviewsSection';
import { ServiceAreasAndFaq } from './components/ServiceAreasAndFaq';
import { ServicesSection } from './components/ServicesSection';
import type { ServiceCardItem } from './data/siteContent';
import type { ServiceId } from './utils/pricing';

const STORAGE_KEY = 'sparklepure_last_booking';

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState<ServiceId>('standard');
  const [isRentalNote, setIsRentalNote] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<ConfirmedBooking | null>(null);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectService = useCallback(
    (card: ServiceCardItem) => {
      setSelectedServiceId(card.calculatorServiceId);
      setIsRentalNote(Boolean(card.isRentalNote));
      scrollToSection('instant-quote');
    },
    [scrollToSection]
  );

  const handleBookingConfirmed = useCallback((booking: ConfirmedBooking) => {
    setConfirmedBooking(booking);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(booking));
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F172A]">
      <Navbar onBookNow={() => scrollToSection('instant-quote')} />

      <main className="flex-1">
        <HeroSection
          onGetQuote={() => scrollToSection('instant-quote')}
          onSeeWork={() => scrollToSection('before-after')}
        />

        <BeforeAfterSlider />

        <ServicesSection onSelectService={handleSelectService} />

        <QuoteCalculator
          selectedServiceId={selectedServiceId}
          onServiceChange={setSelectedServiceId}
          isRentalNote={isRentalNote}
          onClearRentalNote={() => setIsRentalNote(false)}
          onBookingConfirmed={handleBookingConfirmed}
        />

        <HowItWorksSection />

        <ReviewsSection />

        <ServiceAreasAndFaq />
      </main>

      <Footer />

      <BookingModal
        booking={confirmedBooking}
        onClose={() => setConfirmedBooking(null)}
      />
    </div>
  );
}
