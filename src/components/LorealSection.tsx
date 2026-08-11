import React from 'react';
import { Award, Sparkles, Droplets, ShieldCheck, Check } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { BUSINESS_IMAGES } from '../data/businessImages';
import { ThemeMode } from '../types';

interface LorealSectionProps {
  theme: ThemeMode;
  onOpenBooking: () => void;
}

export const LorealSection: React.FC<LorealSectionProps> = ({ theme, onOpenBooking }) => {
  const isLight = theme === 'light';

  return (
    <section id="loreal" className="py-20 relative overflow-hidden bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Feature Banner Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Block */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 border border-[#C5A059]/40 glass text-[#C5A059] text-xs font-semibold tracking-wider uppercase">
              <Award className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>L’ORÉAL PROFESSIONNEL ASSOCIATED SALON</span>
            </div>

            <h2 className="serif text-4xl sm:text-6xl font-medium tracking-tight text-[#F5F2ED]">
              Professional Hair Expertise & <span className="text-gold-gradient italic font-semibold">Science</span>
            </h2>

            <p className="sans text-base text-zinc-300 font-light leading-relaxed">
              At <strong className="text-[#C5A059] font-medium">#ONE SALON Basavanagudi</strong>, we elevate hair care into an art backed by global hair science. As an associated L’Oréal Professionnel salon, our stylists are trained in precision color formulations, hair bond protection, and deep structural repair.
            </p>

            {/* Feature Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-5 glass border border-white/10 space-y-2">
                <Droplets className="w-5 h-5 text-sky-400" />
                <h3 className="text-xs font-semibold tracking-wider text-zinc-100 uppercase">
                  Zero-Ammonia Inoa Color
                </h3>
                <p className="text-xs text-zinc-400 font-light leading-relaxed">
                  Oil-delivery hair coloring that respects scalp balance while offering 100% grey coverage and vivid shine.
                </p>
              </div>

              <div className="p-5 glass border border-white/10 space-y-2">
                <ShieldCheck className="w-5 h-5 text-[#C5A059]" />
                <h3 className="text-xs font-semibold tracking-wider text-zinc-100 uppercase">
                  Molecular Bond Restoration
                </h3>
                <p className="text-xs text-zinc-400 font-light leading-relaxed">
                  Targeted peptide formulas that repair inner keratin chain structures damaged by chemical services.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenBooking}
                className="px-8 py-3.5 border border-[#C5A059] text-[#C5A059] text-xs tracking-widest font-bold uppercase hover:bg-[#C5A059] hover:text-black transition-all cursor-pointer"
              >
                <span>BOOK A HAIR CONSULTATION</span>
              </button>
            </div>
          </div>

          {/* Right Product Editorial Frame */}
          <div className="lg:col-span-5 relative">
            <div className="relative overflow-hidden border border-white/10 shadow-2xl">
              <img
                src={BUSINESS_IMAGES.lorealProducts}
                alt="L'Oréal Professionnel hair products at #ONE SALON Basavanagudi"
                className="w-full h-[400px] sm:h-[480px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 p-5 glass border border-white/10 space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#C5A059]">
                  L’ORÉAL PARIS · PROFESSIONNEL
                </span>
                <p className="text-xs text-zinc-200 font-light leading-relaxed">
                  "Advanced formulas engineered for intense color longevity, heat defense, and silky texture."
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
