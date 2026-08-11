import React from 'react';
import { Sparkles } from 'lucide-react';
import { ThemeMode } from '../types';

interface TrustTickerProps {
  theme: ThemeMode;
}

export const TrustTicker: React.FC<TrustTickerProps> = ({ theme }) => {
  const isLight = theme === 'light';

  const categories = [
    'PRECISION HAIR CUTS',
    'L’ORÉAL PROFESSIONNEL COLOUR',
    'ADVANCED HAIR TREATMENTS',
    'KERATIN SMOOTHING',
    'SKIN RADIANCE FACIALS',
    'GEL NAIL ART & SPA',
    'MEN’S LUXURY GROOMING',
    'BRIDAL MAKEUP & HAIR',
    'HYGIENIC UNISEX AMBIANCE',
  ];

  return (
    <div 
      className={`border-y py-4 overflow-hidden relative z-20 ${
        isLight
          ? 'bg-zinc-100 border-zinc-200 text-zinc-900'
          : 'bg-[#0F0F0F] border-white/10 text-zinc-200'
      }`}
    >
      <div className="flex whitespace-nowrap animate-[marquee_25s_linear_infinite]">
        {/* Render twice for continuous loop */}
        {[...categories, ...categories, ...categories].map((item, idx) => (
          <div key={idx} className="flex items-center space-x-6 mx-4">
            <span className="sans text-xs sm:text-sm font-semibold tracking-[0.3em] uppercase text-zinc-300/80">
              {item}
            </span>
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059] flex-shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
};
