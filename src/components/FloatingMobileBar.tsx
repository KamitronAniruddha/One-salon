import React from 'react';
import { Phone, MessageSquare, Calendar } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';

interface FloatingMobileBarProps {
  onOpenBooking: () => void;
}

export const FloatingMobileBar: React.FC<FloatingMobileBarProps> = ({ onOpenBooking }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 p-3 lg:hidden bg-[#0C0C0E]/95 backdrop-blur-md border-t border-amber-500/20 shadow-2xl">
      <div className="grid grid-cols-3 gap-2 max-w-md mx-auto text-center">
        
        {/* Call */}
        <a
          href={`tel:${BUSINESS_INFO.phoneRaw}`}
          className="py-2.5 px-2 rounded-xl border border-white/10 bg-white/5 text-zinc-200 flex items-center justify-center space-x-1.5 text-xs font-semibold"
        >
          <Phone className="w-3.5 h-3.5 text-amber-400" />
          <span>CALL</span>
        </a>

        {/* WhatsApp */}
        <a
          href={`https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${encodeURIComponent(
            'Hello #ONE SALON Basavanagudi, I would like to book an appointment.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="py-2.5 px-2 rounded-xl border border-emerald-500/30 bg-emerald-950/40 text-emerald-300 flex items-center justify-center space-x-1.5 text-xs font-semibold"
        >
          <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
          <span>WHATSAPP</span>
        </a>

        {/* Book */}
        <button
          onClick={onOpenBooking}
          className="py-2.5 px-2 rounded-xl bg-gold-gradient text-zinc-950 font-bold flex items-center justify-center space-x-1.5 text-xs tracking-wider shadow-lg"
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>BOOK</span>
        </button>

      </div>
    </div>
  );
};
