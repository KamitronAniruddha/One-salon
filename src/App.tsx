import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustTicker } from './components/TrustTicker';
import { AboutExperience } from './components/AboutExperience';
import { ServiceExplorer } from './components/ServiceExplorer';
import { LorealSection } from './components/LorealSection';
import { ReviewsSection } from './components/ReviewsSection';
import { MasonryGallery } from './components/MasonryGallery';
import { LocationContact } from './components/LocationContact';
import { FloatingMobileBar } from './components/FloatingMobileBar';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { AdminDashboardModal } from './components/AdminDashboardModal';
import { Toast } from './components/Toast';
import { ServiceItem, ThemeMode } from './types';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('one_salon_theme');
    return (saved === 'light' || saved === 'dark') ? saved : 'dark';
  });

  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [preSelectedService, setPreSelectedService] = useState<ServiceItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string>('services');

  useEffect(() => {
    localStorage.setItem('one_salon_theme', theme);
    if (theme === 'light') {
      document.documentElement.classList.add('theme-light');
    } else {
      document.documentElement.classList.remove('theme-light');
    }
  }, [theme]);

  // Handle hash route for admin desk
  useEffect(() => {
    if (window.location.hash === '#admin') {
      setAdminModalOpen(true);
    }
  }, []);

  // Intersection Observer for scroll highlight
  useEffect(() => {
    const sections = ['services', 'about', 'loreal', 'gallery', 'reviews', 'location'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const handleOpenBooking = (service?: ServiceItem) => {
    if (service) {
      setPreSelectedService(service);
    } else {
      setPreSelectedService(null);
    }
    setBookingModalOpen(true);
  };

  const handleExploreServices = () => {
    const servicesEl = document.getElementById('services');
    if (servicesEl) {
      servicesEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      theme === 'light' ? 'bg-[#FDFBF7] text-zinc-900' : 'bg-[#0C0C0E] text-zinc-100'
    }`}>
      {/* Toast Alert */}
      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />

      {/* Main Navigation Header */}
      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenBooking={() => handleOpenBooking()}
        activeSection={activeSection}
      />

      {/* Main Content Sections */}
      <main>
        {/* Cinematic Hero */}
        <Hero
          theme={theme}
          onOpenBooking={() => handleOpenBooking()}
          onExploreServices={handleExploreServices}
        />

        {/* Continuous Animated Trust Ticker */}
        <TrustTicker theme={theme} />

        {/* About "THE ONE EXPERIENCE" */}
        <AboutExperience
          theme={theme}
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* Interactive Service Discovery System */}
        <ServiceExplorer
          theme={theme}
          onSelectServiceToBook={(service) => handleOpenBooking(service)}
        />

        {/* L'Oréal Professionnel Partner Feature */}
        <LorealSection
          theme={theme}
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* Luxury Masonry Gallery */}
        <MasonryGallery theme={theme} />

        {/* Reviews & Social Proof */}
        <ReviewsSection theme={theme} />

        {/* Location, Hours & Embedded Google Maps */}
        <LocationContact
          theme={theme}
          onOpenBooking={() => handleOpenBooking()}
          onToast={showToast}
        />
      </main>

      {/* Footer */}
      <Footer
        theme={theme}
        onOpenBooking={() => handleOpenBooking()}
        onOpenAdmin={() => setAdminModalOpen(true)}
      />

      {/* Fixed Bottom Mobile Bar */}
      <FloatingMobileBar onOpenBooking={() => handleOpenBooking()} />

      {/* 7-Step Interactive Booking Engine Modal */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        preSelectedService={preSelectedService}
        theme={theme}
        onToast={showToast}
      />

      {/* Salon Owner Booking Desk Dashboard Modal */}
      <AdminDashboardModal
        isOpen={adminModalOpen}
        onClose={() => setAdminModalOpen(false)}
        theme={theme}
        onToast={showToast}
      />
    </div>
  );
}
