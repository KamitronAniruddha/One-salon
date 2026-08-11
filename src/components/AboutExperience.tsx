import React from 'react';
import { Sparkles, CheckCircle2, ShieldCheck, HeartHandshake, Award } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { BUSINESS_IMAGES } from '../data/businessImages';
import { WHY_CHOOSE_US } from '../data/reviewsData';
import { ThemeMode } from '../types';

interface AboutExperienceProps {
  theme: ThemeMode;
  onOpenBooking: () => void;
}

export const AboutExperience: React.FC<AboutExperienceProps> = ({ theme, onOpenBooking }) => {
  const isLight = theme === 'light';

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <p className="sans text-xs tracking-[0.4em] font-semibold uppercase text-[#C5A059]">
            THE PHILOSOPHY
          </p>
          <h2 className="serif text-4xl sm:text-6xl font-medium tracking-tight">
            THE <span className="text-gold-gradient italic font-semibold">#ONE</span> EXPERIENCE
          </h2>
          <div className="w-16 h-[1.5px] bg-[#C5A059] mx-auto mt-4" />
        </div>

        {/* Asymmetric Editorial Grid 1: Interior & Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-24">
          
          {/* Asymmetric Image Frame Stack */}
          <div className="lg:col-span-6 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <img
                src={BUSINESS_IMAGES.interiorLounge}
                alt="#ONE SALON Basavanagudi Interior Ambiance"
                className="w-full h-[420px] sm:h-[500px] object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl glass border border-white/10">
                <p className="text-xs font-semibold tracking-widest text-[#C5A059] uppercase">
                  BASAVANAGUDI SANCTUARY
                </p>
                <p className="text-sm text-zinc-200 mt-1 font-light">
                  Model House Street, Nagasandra Circle · Designed for quiet luxury & complete guest comfort.
                </p>
              </div>
            </div>

            {/* Floating Detail Overlay Box */}
            <div className="hidden sm:block absolute -bottom-8 -right-6 z-20 w-64 p-5 rounded-xl border border-[#C5A059]/40 glass shadow-2xl">
              <div className="flex items-center space-x-3 mb-2">
                <Award className="w-5 h-5 text-[#C5A059]" />
                <span className="text-xs font-semibold tracking-wider text-[#C5A059] uppercase">
                  L’ORÉAL PARTNER
                </span>
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed">
                Authored by trained hair artists using L’Oréal Professionnel hair science and bond care.
              </p>
            </div>
          </div>

          {/* Editorial Content Text Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-mono text-[#C5A059] tracking-widest uppercase">
                // ESTABLISHED FOR STYLE EXCELLENCE
              </span>
              <h3 className="serif text-3xl sm:text-4xl font-medium leading-tight">
                Crafted for individuals who view grooming and hair care as an essential personal ritual.
              </h3>
            </div>

            <p className={`text-base leading-relaxed font-light ${isLight ? 'text-zinc-700' : 'text-zinc-300'}`}>
              At <strong className="font-medium text-[#C5A059]">#ONE SALON – BASAVANAGUDI</strong>, we believe every haircut, colour transform, or skin facial should begin with an authentic consultation. We reject generic one-size-fits-all treatments in favor of bespoke craftsmanship tailored to your unique hair density, face shape, skin texture, and lifestyle.
            </p>

            <p className={`text-base leading-relaxed font-light ${isLight ? 'text-zinc-700' : 'text-zinc-300'}`}>
              Located conveniently at Nagasandra Circle on Model House Street, our unisex salon brings together contemporary international styling techniques and uncompromising hygiene standards in a relaxing, elegant setting.
            </p>

            {/* Key Pillars Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start space-x-3 p-3 rounded-xl bg-white/5 border border-white/5">
                <CheckCircle2 className="w-5 h-5 text-[#C5A059] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-zinc-100 uppercase">
                    Individual Consultations
                  </h4>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Detailed hair & skin diagnostic before starting any service.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3 rounded-xl bg-white/5 border border-white/5">
                <ShieldCheck className="w-5 h-5 text-[#C5A059] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-zinc-100 uppercase">
                    Strict Hygiene Protocols
                  </h4>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Autoclaved tools, fresh disposable drapes & sanitized chairs.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={onOpenBooking}
                className="px-8 py-3.5 border border-[#C5A059] text-[#C5A059] text-xs tracking-widest font-bold uppercase hover:bg-[#C5A059] hover:text-black transition-all cursor-pointer"
              >
                <span>EXPERIENCE #ONE TODAY</span>
              </button>
            </div>
          </div>

        </div>

        {/* "WHY CLIENTS CHOOSE #ONE" Grid */}
        <div className={`mt-20 p-8 sm:p-12 rounded-3xl border ${
          isLight ? 'bg-zinc-100/80 border-zinc-200' : 'bg-[#121215] border-white/10'
        }`}>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold tracking-[0.25em] text-amber-400 uppercase">
              THE STANDARDS WE KEEP
            </span>
            <h3 className="font-editorial text-3xl sm:text-4xl font-medium mt-1">
              WHY CLIENTS TRUST #ONE SALON
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_US.map((item, idx) => (
              <div
                key={item.id}
                className={`p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                  isLight
                    ? 'bg-white border-zinc-200 shadow-sm'
                    : 'bg-[#18181c] border-white/5 hover:border-amber-500/30'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-4">
                  {idx === 0 && <Sparkles className="w-5 h-5" />}
                  {idx === 1 && <ShieldCheck className="w-5 h-5" />}
                  {idx === 2 && <CheckCircle2 className="w-5 h-5" />}
                  {idx === 3 && <HeartHandshake className="w-5 h-5" />}
                </div>
                <h4 className="text-sm font-semibold tracking-wider text-zinc-100 uppercase mb-2">
                  {item.title}
                </h4>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
