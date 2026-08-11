import React from 'react';
import { Phone, MessageSquare, MapPin, ArrowUp, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { ThemeMode } from '../types';

interface FooterProps {
  theme: ThemeMode;
  onOpenBooking: () => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  theme,
  onOpenBooking,
  onOpenAdmin,
}) => {
  const isLight = theme === 'light';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={`border-t relative pt-20 pb-28 lg:pb-16 overflow-hidden ${
      isLight ? 'bg-zinc-100 border-zinc-200 text-zinc-900' : 'bg-[#08080A] border-white/10 text-zinc-100'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          
          {/* Brand Identity & Tagline Column */}
          <div className="lg:col-span-5 space-y-4">
            <a href="#" className="inline-block">
              <span className="serif text-3xl sm:text-4xl tracking-widest font-bold text-gold-gradient">
                #ONE SALON
              </span>
              <span className="block sans text-xs tracking-[0.3em] font-medium uppercase text-zinc-400 mt-1">
                BASAVANAGUDI · BENGALURU
              </span>
            </a>

            <blockquote className="serif text-2xl font-light italic text-[#C5A059]">
              "Beauty, hair & grooming — thoughtfully refined."
            </blockquote>

            <p className="sans text-xs text-zinc-400 max-w-sm leading-relaxed font-light">
              Premier unisex hair salon located at Nagasandra Circle, Model House Street, Basavanagudi. Dedicated to contemporary styling, L’Oréal Professionnel hair care, and relaxing beauty rituals.
            </p>

            <div className="pt-2">
              <span className="inline-flex items-center space-x-2 text-[11px] font-mono uppercase text-[#C5A059] px-3 py-1 glass border border-[#C5A059]/30">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>L’Oréal Professionnel Associated Salon</span>
              </span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="sans text-xs font-semibold tracking-[0.3em] text-[#C5A059] uppercase">
              NAVIGATION
            </h4>
            <ul className="space-y-2.5 text-xs font-medium text-zinc-300">
              <li>
                <a href="#services" className="hover:text-[#C5A059] transition-colors">
                  Services & Pricing
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#C5A059] transition-colors">
                  The ONE Experience
                </a>
              </li>
              <li>
                <a href="#loreal" className="hover:text-[#C5A059] transition-colors">
                  L’Oréal Hair Care Science
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#C5A059] transition-colors">
                  Visual Gallery
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#C5A059] transition-colors">
                  Guest Reviews (4.8 ★)
                </a>
              </li>
              <li>
                <a href="#location" className="hover:text-[#C5A059] transition-colors">
                  Location & Directions
                </a>
              </li>
            </ul>
          </div>

          {/* Salon Contact Summary */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="sans text-xs font-semibold tracking-[0.3em] text-[#C5A059] uppercase">
              SALON CONTACT
            </h4>

            <div className="space-y-3 text-xs text-zinc-300">
              <p className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-[#C5A059] flex-shrink-0 mt-0.5" />
                <span>1, 3rd Cross, Model House Street, Nagasandra Circle, Basavanagudi, Bengaluru 560004</span>
              </p>

              <p className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
                <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="hover:text-[#C5A059]">
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </p>

              <p className="flex items-center space-x-2">
                <MessageSquare className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <a 
                  href={`https://wa.me/${BUSINESS_INFO.whatsappRaw}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-emerald-300"
                >
                  WhatsApp: +91 80 2950 2349
                </a>
              </p>
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenBooking}
                className="w-full py-3 border border-[#C5A059] text-[#C5A059] text-xs tracking-widest font-bold uppercase hover:bg-[#C5A059] hover:text-black transition-all cursor-pointer"
              >
                BOOK AN APPOINTMENT
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Admin Toggle */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <p>© {new Date().getFullYear()} #ONE SALON – BASAVANAGUDI, BENGALURU. All rights reserved.</p>

          <div className="flex items-center space-x-6">
            <button
              onClick={onOpenAdmin}
              className="hover:text-[#C5A059] transition-colors uppercase font-mono text-[11px] cursor-pointer"
              title="Salon Owner Booking Desk Dashboard"
            >
              Salon Admin Desk
            </button>

            <button
              onClick={scrollToTop}
              className="p-2 border border-white/10 text-zinc-400 hover:text-white hover:border-[#C5A059] transition-colors cursor-pointer"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
