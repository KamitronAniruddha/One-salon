import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, Menu, X, Sun, Moon, Calendar } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { ThemeMode } from '../types';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenBooking: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onToggleTheme,
  onOpenBooking,
  activeSection,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
      
      const winScroll = document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (height > 0) {
        setScrollProgress((winScroll / height) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'SERVICES', href: '#services' },
    { name: 'EXPERIENCE', href: '#about' },
    { name: 'L’ORÉAL CARE', href: '#loreal' },
    { name: 'GALLERY', href: '#gallery' },
    { name: 'REVIEWS', href: '#reviews' },
    { name: 'LOCATION', href: '#location' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isLight = theme === 'light';

  return (
    <>
      {/* Top Scroll Progress Indicator */}
      <div 
        className="fixed top-0 left-0 h-[2px] bg-[#C5A059] shadow-[0_0_10px_#C5A059] z-50 transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? isLight
              ? 'bg-[#FDFBF7]/90 backdrop-blur-md border-b border-zinc-200 py-3 shadow-sm'
              : 'glass py-3 shadow-lg shadow-black/60 border-b border-white/10'
            : 'bg-transparent py-5 border-b border-white/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="group flex items-baseline gap-2">
              <span className="serif text-2xl sm:text-3xl font-bold tracking-tighter text-gold-gradient group-hover:opacity-90 transition-opacity">
                #ONE
              </span>
              <span className={`sans text-[10px] sm:text-[11px] tracking-[0.3em] font-semibold uppercase opacity-70 ${
                isLight ? 'text-zinc-600' : 'text-zinc-300'
              }`}>
                SALON
              </span>
              <span className="hidden sm:inline-block text-[9px] tracking-[0.2em] font-mono text-[#C5A059] opacity-60 ml-1 uppercase">
                BASAVANAGUDI
              </span>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-7 text-[11px] uppercase tracking-[0.2em] font-medium">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`transition-colors hover:text-[#C5A059] relative py-1 ${
                      isActive
                        ? 'text-[#C5A059] font-semibold'
                        : isLight
                        ? 'text-zinc-800'
                        : 'text-zinc-300 opacity-80'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#C5A059] rounded-full" />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Desktop Right Quick Actions */}
            <div className="hidden lg:flex items-center space-x-3">
              {/* Theme Toggle Button */}
              <button
                onClick={onToggleTheme}
                aria-label="Toggle dark/light mode"
                className={`p-2 rounded-lg border transition-colors ${
                  isLight
                    ? 'border-zinc-300 hover:bg-zinc-200/60 text-zinc-800'
                    : 'border-white/10 hover:border-[#C5A059]/40 hover:bg-white/5 text-zinc-300'
                }`}
                title={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
              >
                {isLight ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-[#C5A059]" />}
              </button>

              {/* Call Link */}
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className={`p-2 rounded-lg border transition-colors ${
                  isLight
                    ? 'border-zinc-300 hover:border-[#C5A059] text-zinc-800 hover:text-[#C5A059]'
                    : 'border-white/10 hover:border-[#C5A059]/40 text-zinc-300 hover:text-[#C5A059]'
                }`}
                title={`Call Salon: ${BUSINESS_INFO.phoneDisplay}`}
              >
                <Phone className="w-4 h-4" />
              </a>

              {/* WhatsApp Link */}
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${encodeURIComponent(
                  'Hello #ONE SALON Basavanagudi, I would like to enquire about your services and appointment availability.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-2 rounded-lg border transition-colors ${
                  isLight
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                    : 'border-emerald-500/30 bg-emerald-950/40 text-emerald-400 hover:bg-emerald-900/50'
                }`}
                title="WhatsApp #ONE SALON"
              >
                <MessageSquare className="w-4 h-4" />
              </a>

              {/* Primary Book CTA */}
              <button
                onClick={onOpenBooking}
                className="px-5 py-2.5 border border-[#C5A059] text-[#C5A059] text-[11px] tracking-widest uppercase font-semibold hover:bg-[#C5A059] hover:text-black transition-all flex items-center space-x-2 cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>BOOK NOW</span>
              </button>
            </div>

            {/* Mobile Controls */}
            <div className="flex items-center space-x-2 lg:hidden">
              <button
                onClick={onToggleTheme}
                aria-label="Toggle theme"
                className={`p-2 rounded-full border ${
                  isLight ? 'border-zinc-300 text-zinc-800' : 'border-white/10 text-zinc-200'
                }`}
              >
                {isLight ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-amber-300" />}
              </button>

              <button
                onClick={onOpenBooking}
                className="px-3 py-1.5 rounded-full text-[11px] font-semibold tracking-wider bg-gold-gradient text-zinc-950"
              >
                BOOK
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle menu"
                className={`p-2 rounded-lg ${
                  isLight ? 'text-zinc-900' : 'text-zinc-100'
                }`}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <div
          className={`fixed inset-0 z-50 flex flex-col justify-between p-6 sm:p-8 transition-all duration-300 lg:hidden ${
            isLight ? 'bg-[#FDFBF7] text-zinc-900' : 'bg-[#0C0C0E] text-zinc-100'
          }`}
        >
          {/* Top Row */}
          <div className="flex items-center justify-between">
            <div>
              <span className="font-editorial text-2xl font-bold text-gold-gradient">
                #ONE SALON
              </span>
              <p className="text-[10px] tracking-widest text-zinc-400 uppercase">
                BASAVANAGUDI · BENGALURU
              </p>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-full border border-white/10 text-zinc-300 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Links List */}
          <div className="my-auto space-y-6 text-center">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="block font-editorial text-3xl tracking-wider text-zinc-100 hover:text-amber-400 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Bottom Action Footer */}
          <div className="space-y-4 pt-6 border-t border-white/10">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3.5 rounded-xl text-xs tracking-widest font-semibold uppercase bg-gold-gradient text-zinc-950 shadow-lg text-center"
            >
              REQUEST APPOINTMENT NOW
            </button>

            <div className="grid grid-cols-2 gap-3 text-center text-xs">
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="flex items-center justify-center space-x-2 py-2.5 rounded-lg border border-white/10 bg-white/5 text-zinc-200"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>Call Salon</span>
              </a>
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsappRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 py-2.5 rounded-lg border border-emerald-500/30 bg-emerald-950/40 text-emerald-300"
              >
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
