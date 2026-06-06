import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WhyAicha from "./components/WhyAicha";
import MeetAicha from "./components/MeetAicha";
import PricingTicker from "./components/PricingTicker";
import Services from "./components/Services";
import StyleFinder from "./components/StyleFinder";
import Gallery from "./components/Gallery";
import BeforeAfter from "./components/BeforeAfter";
import Reviews from "./components/Reviews";
import CareGuide from "./components/CareGuide";
import Policies from "./components/Policies";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import BookingModal from "./components/BookingModal";
import { services } from "./data/services";
import { motion } from "motion/react";

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [preselectedServiceId, setPreselectedServiceId] = useState<string | null>(null);

  // Simple trigger to open clean booking modal
  const handleOpenBooking = () => {
    setPreselectedServiceId(null);
    setIsBookingOpen(true);
  };

  // Trigger to open modal with a preselected service pre-filled on step 1
  const handleBookServiceSelect = (serviceId: string) => {
    setPreselectedServiceId(serviceId);
    setIsBookingOpen(true);
  };

  // Trigger to open modal with a preselected service name pre-filled
  const handleBookServiceByName = (serviceName: string) => {
    const found = services.find(
      (s) => s.name.toLowerCase() === serviceName.toLowerCase()
    );
    if (found) {
      setPreselectedServiceId(found.id);
    } else {
      setPreselectedServiceId(null);
    }
    setIsBookingOpen(true);
  };

  // Scroll to services wrapper directly on demand
  const handleSeeServicesClick = () => {
    const servicesSection = document.getElementById("services");
    if (servicesSection) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = servicesSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="relative min-h-screen bg-cream text-charcoal font-sans overflow-x-hidden selection:bg-blush selection:text-deep-rose">
      {/* Decorative Wavy Lines or Accents at the very top background */}
      <div className="absolute top-0 inset-x-0 h-10 pointer-events-none z-0 overflow-hidden opacity-30">
        <div className="w-full h-full bg-gradient-to-b from-[#F9EEF0] to-transparent" />
      </div>

      {/* Main Navigation Row */}
      <Navbar onBookClick={handleOpenBooking} />

      {/* Section segments fade up into view sequentially */}
      <main className="relative" id="main-content">
        <Hero
          onBookClick={handleOpenBooking}
          onSeeServicesClick={handleSeeServicesClick}
        />

        <WhyAicha />

        <MeetAicha onBookClick={handleOpenBooking} />

        <PricingTicker />

        <Services onBookServiceSelect={handleBookServiceSelect} />

        <StyleFinder onBookService={handleBookServiceByName} />

        <Gallery />

        <BeforeAfter />

        <Reviews />

        <CareGuide />

        <Policies />

        <FAQ />
      </main>

      {/* Bottom info section */}
      <Footer onBookClick={handleOpenBooking} />

      {/* Shared centralized Step wizard Booking Modal dialog */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        preselectedServiceId={preselectedServiceId}
      />
    </div>
  );
}
