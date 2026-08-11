import React from 'react';
import { Phone, MessageSquare, MapPin, ChevronDown, Calendar, Sparkles, Star } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { BUSINESS_IMAGES } from '../data/businessImages';
import { ThemeMode } from '../types';

interface HeroProps {
  theme: ThemeMode;
  onOpenBooking: () => void;
  onExploreServices: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  theme,
  onOpenBooking,
  onExploreServices,
}) => {
  const isLight = theme === 'light';

  return (
    <section className="relative min-h-[92vh] lg:min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Image with Immersive Hero Gradient */}
      <div className="absolute inset-0 z-0 bg-[#0A0A0A]">
        <img
          src={BUSINESS_IMAGES.heroBg}
          alt="#ONE SALON Basavanagudi Interior & Hair Styling"
          className="w-full h-full object-cover object-center scale-105 opacity-60 filter contrast-[1.05]"
        />
        {/* Immersive UI Gradient Overlays */}
        <div 
          className={`absolute inset-0 transition-colors duration-500 ${
            isLight
              ? 'bg-gradient-to-r from-[#FDFBF7] via-[#FDFBF7]/85 to-transparent'
              : 'hero-gradient'
          }`}
        />
        <div 
          className={`absolute inset-0 ${
            isLight
              ? 'bg-gradient-to-t from-[#FDFBF7] via-transparent to-[#FDFBF7]/40'
              : 'hero-gradient-bottom'
          }`}
        />
      </div>

      {/* Hero Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Column */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Gold Line Tagline */}
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#C5A059]" />
              <span className="text-[#C5A059] text-[12px] tracking-[0.4em] uppercase font-semibold">
                BASAVANAGUDI · BENGALURU
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-3">
              <h1 className="serif text-5xl sm:text-7xl lg:text-8xl leading-[0.95] tracking-tight">
                <span className={isLight ? 'text-zinc-900' : 'text-[#F5F2ED]'}>Your Style.</span><br />
                <span className="italic font-normal text-gold-gradient">Refined.</span>
              </h1>
              <p className="sans text-xs sm:text-sm tracking-[0.25em] uppercase text-[#C5A059] font-medium pt-1">
                PREMIUM UNISEX HAIR, BEAUTY & GROOMING DESTINATION
              </p>
            </div>

            {/* Supporting Copy */}
            <p className={`sans text-base sm:text-lg leading-relaxed max-w-xl opacity-80 ${
              isLight ? 'text-zinc-700' : 'text-[#F5F2ED]'
            }`}>
              Welcome to <strong className="font-semibold text-[#C5A059]">#ONE SALON</strong> on Model House Street, Basavanagudi. 
              Delivering bespoke precision haircuts, L’Oréal Professionnel colour transformations, clinical skin care, and luxury grooming in a serene sanctuary.
            </p>

            {/* Action CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={onOpenBooking}
                className="px-8 py-4 bg-[#C5A059] text-black font-bold text-xs sm:text-sm tracking-widest uppercase shadow-2xl shadow-[#C5A059]/20 hover:bg-[#b08e4d] transition-all flex items-center justify-center space-x-2.5 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>RESERVE SESSION</span>
              </button>

              <button
                onClick={onExploreServices}
                className={`px-8 py-4 border text-xs sm:text-sm tracking-widest uppercase font-bold transition-all flex items-center justify-center space-x-2.5 cursor-pointer ${
                  isLight
                    ? 'border-zinc-400 hover:border-zinc-900 text-zinc-800 hover:bg-zinc-100'
                    : 'border-white/20 text-white hover:bg-white/5 hover:border-[#C5A059]/50'
                }`}
              >
                <Sparkles className="w-4 h-4 text-[#C5A059]" />
                <span>THE SERVICES</span>
              </button>
            </div>

            {/* Category Tags Row (From Immersive UI Spec) */}
            <div className="pt-8 flex flex-wrap gap-8 text-[11px] uppercase tracking-[0.3em] font-bold opacity-50 border-t border-white/10">
              <span className="hover:opacity-100 hover:text-[#C5A059] transition-opacity cursor-pointer" onClick={onExploreServices}>HAIR</span>
              <span className="hover:opacity-100 hover:text-[#C5A059] transition-opacity cursor-pointer" onClick={onExploreServices}>COLOUR</span>
              <span className="hover:opacity-100 hover:text-[#C5A059] transition-opacity cursor-pointer" onClick={onExploreServices}>SKIN</span>
              <span className="hover:opacity-100 hover:text-[#C5A059] transition-opacity cursor-pointer" onClick={onExploreServices}>NAILS</span>
              <span className="hover:opacity-100 hover:text-[#C5A059] transition-opacity cursor-pointer" onClick={onExploreServices}>BRIDAL</span>
              <span className="hover:opacity-100 hover:text-[#C5A059] transition-opacity cursor-pointer" onClick={onExploreServices}>GROOMING</span>
            </div>

          </div>

          {/* Right Floating Glass Feature Card */}
          <div className="lg:col-span-5 hidden lg:flex flex-col justify-end space-y-6">
            <div className="glass p-8 rounded-2xl relative overflow-hidden shadow-2xl border border-white/10">
              <div className="serif italic text-[#C5A059] text-2xl mb-2 font-medium">
                L’Oréal Professionnel
              </div>
              <p className="sans text-xs leading-relaxed opacity-70 mb-4">
                Official partner providing avant-garde hair treatments, ammonia-free Inoa colour, and advanced molecular bond care systems.
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs">
                <span className="flex items-center space-x-1.5 text-[#C5A059] font-medium">
                  <Star className="w-3.5 h-3.5 fill-[#C5A059]" />
                  <span>{BUSINESS_INFO.rating} ★ (340+ Google Reviews)</span>
                </span>
                <span className="font-mono text-[10px] tracking-widest text-zinc-400 uppercase">
                  BASAVANAGUDI
                </span>
              </div>
            </div>

            {/* Quick Contact Info Strip */}
            <div className="glass p-4 rounded-xl flex items-center justify-between text-xs">
              <div className="flex items-center space-x-2 text-zinc-300">
                <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </div>
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1.5 text-[#C5A059] hover:underline"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Directions</span>
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center space-y-2 opacity-75 hover:opacity-100 transition-opacity cursor-pointer" onClick={onExploreServices}>
        <span className="text-[10px] tracking-[0.25em] font-medium uppercase text-amber-300/80">
          SCROLL TO DISCOVER
        </span>
        <ChevronDown className="w-4 h-4 text-amber-400 animate-bounce" />
      </div>
    </section>
  );
};
