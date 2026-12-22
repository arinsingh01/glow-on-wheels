import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { NavbarAndHero } from './components/NavbarAndHero';
import { ServicesSection } from './components/ServicesSection';
import { WhyUsSection } from './components/WhyUsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { TestimonialSection } from './components/TestimonialSection';
import { WorkAndPricingSection } from './components/WorkAndPricingSection';
import { BookingModal, StudioFooter } from './components/FooterAndBookingModal';
import type { PricingTier, ServiceItem } from './data/studioData';

export function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('FOAM WASH');

  const openBookingWith = (serviceLabel?: string) => {
    if (serviceLabel) setSelectedService(serviceLabel);
    setBookingOpen(true);
  };

  const handleSelectService = (svc: ServiceItem) => {
    openBookingWith(svc.tag);
  };

  const handleSelectTier = (tier: PricingTier, vehicleType: 'sedan' | 'suv') => {
    openBookingWith(`${tier.name} (${vehicleType.toUpperCase()})`);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#EAEDF2] text-[#111214]">
        <NavbarAndHero onOpenBooking={openBookingWith} />

        <main>
          <ServicesSection onSelectService={handleSelectService} />
          <WhyUsSection />
          <ExperienceSection onOpenBooking={openBookingWith} />
          <TestimonialSection />
          <WorkAndPricingSection onSelectTier={handleSelectTier} />
        </main>

        <StudioFooter onOpenBooking={openBookingWith} />

        <BookingModal
          open={bookingOpen}
          initialService={selectedService}
          onClose={() => setBookingOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
