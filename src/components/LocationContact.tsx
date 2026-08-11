import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  MessageSquare, 
  Clock, 
  Copy, 
  Check, 
  Navigation, 
  Calendar,
  Sparkles
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { BUSINESS_IMAGES } from '../data/businessImages';
import { ThemeMode } from '../types';

interface LocationContactProps {
  theme: ThemeMode;
  onOpenBooking: () => void;
  onToast: (msg: string) => void;
}

export const LocationContact: React.FC<LocationContactProps> = ({
  theme,
  onOpenBooking,
  onToast,
}) => {
  const [copied, setCopied] = useState(false);
  const isLight = theme === 'light';

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(BUSINESS_INFO.address.fullFormatted);
    setCopied(true);
    onToast('Address copied to clipboard!');
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <section id="location" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <p className="sans text-xs tracking-[0.4em] font-semibold uppercase text-[#C5A059]">
            VISIT OUR BASAVANAGUDI SALON
          </p>
          <h2 className="serif text-4xl sm:text-6xl font-medium tracking-tight">
            LOCATION & <span className="text-gold-gradient italic font-semibold">CONTACT</span>
          </h2>
          <div className="w-16 h-[1.5px] bg-[#C5A059] mx-auto mt-4" />
        </div>

        {/* Location & Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Address Details Card */}
          <div className={`lg:col-span-5 p-8 sm:p-10 border flex flex-col justify-between space-y-8 ${
            isLight ? 'bg-white border-zinc-200 shadow-lg' : 'glass border-white/10 shadow-2xl'
          }`}>
            <div className="space-y-6">
              
              {/* Brand Title */}
              <div>
                <span className="text-xs font-mono tracking-widest text-[#C5A059] uppercase">
                  UNISEX BEAUTY & GROOMING
                </span>
                <h3 className="serif text-3xl font-medium mt-1">
                  #ONE SALON – BASAVANAGUDI
                </h3>
              </div>

              {/* Address Lines */}
              <div className="flex items-start space-x-3 text-sm">
                <MapPin className="w-5 h-5 text-[#C5A059] flex-shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-medium text-zinc-100">
                    {BUSINESS_INFO.address.street}, {BUSINESS_INFO.address.cross}
                  </p>
                  <p className={`font-light ${isLight ? 'text-zinc-600' : 'text-zinc-300'}`}>
                    {BUSINESS_INFO.address.landmark}, {BUSINESS_INFO.address.locality}
                  </p>
                  <p className={`font-light ${isLight ? 'text-zinc-600' : 'text-zinc-300'}`}>
                    {BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.state} {BUSINESS_INFO.address.pincode}
                  </p>
                </div>
              </div>

              {/* Phone & WhatsApp */}
              <div className="space-y-3 pt-4 border-t border-white/10">
                <div className="flex items-center space-x-3 text-sm">
                  <Phone className="w-4 h-4 text-[#C5A059]" />
                  <span className="text-zinc-200">Phone: </span>
                  <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="font-semibold text-[#C5A059] hover:underline">
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>

                <div className="flex items-center space-x-3 text-sm">
                  <MessageSquare className="w-4 h-4 text-emerald-400" />
                  <span className="text-zinc-200">WhatsApp: </span>
                  <a 
                    href={`https://wa.me/${BUSINESS_INFO.whatsappRaw}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-emerald-300 hover:underline"
                  >
                    +91 80 2950 2349
                  </a>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="space-y-2 pt-4 border-t border-white/10">
                <div className="flex items-center space-x-2 text-xs font-semibold text-[#C5A059] uppercase tracking-wider">
                  <Clock className="w-4 h-4 text-[#C5A059]" />
                  <span>SALON OPENING HOURS</span>
                </div>
                {BUSINESS_INFO.hours.map((h, i) => (
                  <div key={i} className="flex items-center justify-between text-xs text-zinc-300 font-light">
                    <span>{h.days}</span>
                    <span className="font-mono text-[#C5A059]">{h.timing}</span>
                  </div>
                ))}
              </div>

            </div>

            {/* Action Buttons Cluster */}
            <div className="space-y-3 pt-6 border-t border-white/10">
              <div className="grid grid-cols-2 gap-3 text-xs">
                {/* Get Directions */}
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 bg-[#C5A059] text-black font-bold uppercase flex items-center justify-center space-x-2 shadow-md hover:bg-[#d6b26a]"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>DIRECTIONS</span>
                </a>

                {/* Copy Address */}
                <button
                  onClick={handleCopyAddress}
                  className="py-3 border border-white/10 glass text-zinc-200 font-semibold uppercase flex items-center justify-center space-x-2 hover:border-[#C5A059] cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-[#C5A059]" />}
                  <span>{copied ? 'COPIED' : 'COPY ADDRESS'}</span>
                </button>
              </div>

              {/* Request Appointment CTA */}
              <button
                onClick={onOpenBooking}
                className="w-full py-3.5 border border-[#C5A059] text-[#C5A059] text-xs tracking-widest font-bold uppercase flex items-center justify-center space-x-2 hover:bg-[#C5A059] hover:text-black transition-all cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-[#C5A059]" />
                <span>REQUEST APPOINTMENT NOW</span>
              </button>
            </div>

          </div>

          {/* Embedded Google Maps Container */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-white/10 relative min-h-[400px] shadow-2xl">
            <iframe
              title="#ONE SALON Basavanagudi Location Map"
              src={BUSINESS_INFO.googleMapsEmbedUrl}
              className="w-full h-full min-h-[420px] border-0 filter grayscale-[0.3] contrast-[1.1]"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

        </div>

      </div>
    </section>
  );
};
