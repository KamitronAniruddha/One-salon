import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, MessageSquareQuote, CheckCircle2, ExternalLink } from 'lucide-react';
import { REVIEWS_LIST } from '../data/reviewsData';
import { BUSINESS_INFO } from '../data/businessInfo';
import { ThemeMode } from '../types';

interface ReviewsSectionProps {
  theme: ThemeMode;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ theme }) => {
  const [activeReviewIdx, setActiveReviewIdx] = useState(0);

  const isLight = theme === 'light';

  const handleNext = () => {
    setActiveReviewIdx((prev) => (prev + 1) % REVIEWS_LIST.length);
  };

  const handlePrev = () => {
    setActiveReviewIdx((prev) => (prev - 1 + REVIEWS_LIST.length) % REVIEWS_LIST.length);
  };

  const activeReview = REVIEWS_LIST[activeReviewIdx];

  return (
    <section id="reviews" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <p className="sans text-xs tracking-[0.4em] font-semibold uppercase text-[#C5A059]">
            CLIENT REPUTATION & TRUST
          </p>
          <h2 className="serif text-4xl sm:text-6xl font-medium tracking-tight">
            WHAT OUR <span className="text-gold-gradient italic font-semibold">GUESTS</span> SAY
          </h2>
          <div className="w-16 h-[1.5px] bg-[#C5A059] mx-auto mt-4" />
        </div>

        {/* Rating Overview Summary Banner */}
        <div className={`max-w-4xl mx-auto p-6 sm:p-8 border mb-12 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6 ${
          isLight ? 'bg-white border-zinc-200 shadow-sm' : 'glass border-white/10'
        }`}>
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-[#C5A059]/10 border border-[#C5A059]/30 flex items-center justify-center text-[#C5A059] serif text-3xl font-bold">
              4.8
            </div>
            <div>
              <div className="flex items-center space-x-1 mb-1 justify-center sm:justify-start">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#C5A059] text-[#C5A059]" />
                ))}
              </div>
              <p className="text-xs font-semibold text-zinc-100 tracking-wider uppercase">
                GOOGLE CUSTOMER RATING ({BUSINESS_INFO.totalReviews}+ VERIFIED REVIEWS)
              </p>
              <p className="text-[11px] text-zinc-400 font-light mt-0.5">
                #ONE SALON – Nagasandra Circle, Basavanagudi
              </p>
            </div>
          </div>

          <a
            href={BUSINESS_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 px-5 py-2.5 text-xs font-semibold tracking-wider uppercase border border-[#C5A059] text-[#C5A059] hover:bg-[#C5A059] hover:text-black transition-colors"
          >
            <span>READ ALL REVIEWS ON GOOGLE</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Featured Review Showcase Carousel */}
        <div className="max-w-4xl mx-auto relative">
          <div className={`p-8 sm:p-12 border relative transition-all ${
            isLight ? 'bg-[#FDFBF7] border-zinc-300 text-zinc-900 shadow-lg' : 'glass border-white/10 text-zinc-100 shadow-2xl'
          }`}>
            <MessageSquareQuote className="w-12 h-12 text-[#C5A059]/20 absolute top-6 right-8 pointer-events-none" />

            <div className="space-y-6">
              {/* Rating Stars & Category */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center space-x-1">
                  {[...Array(activeReview.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C5A059] text-[#C5A059]" />
                  ))}
                </div>

                <span className="text-xs font-mono tracking-widest text-[#C5A059] uppercase px-3 py-1 bg-[#C5A059]/10 border border-[#C5A059]/30">
                  {activeReview.serviceCategory}
                </span>
              </div>

              {/* Review Comment Quote */}
              <blockquote className="serif text-2xl sm:text-3xl font-light leading-relaxed italic">
                "{activeReview.comment}"
              </blockquote>

              {/* Reviewer Meta */}
              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-[#C5A059] text-black font-bold flex items-center justify-center text-sm font-sans">
                    {activeReview.authorName.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-zinc-100 flex items-center space-x-1.5">
                      <span>{activeReview.authorName}</span>
                      {activeReview.verifiedGoogleReview && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" title="Verified Google Review" />
                      )}
                    </h4>
                    <p className="text-[11px] text-zinc-400 font-light">
                      {activeReview.date} · Verified Visit
                    </p>
                  </div>
                </div>

                {/* Slider Navigation Buttons */}
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handlePrev}
                    aria-label="Previous review"
                    className="p-2.5 border border-white/10 hover:border-[#C5A059] text-zinc-300 hover:text-white transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleNext}
                    aria-label="Next review"
                    className="p-2.5 border border-white/10 hover:border-[#C5A059] text-zinc-300 hover:text-white transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex items-center justify-center space-x-2 mt-6">
            {REVIEWS_LIST.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveReviewIdx(idx)}
                className={`h-2 rounded-full transition-all ${
                  activeReviewIdx === idx ? 'w-8 bg-amber-400' : 'w-2 bg-zinc-600'
                }`}
                aria-label={`Go to review ${idx + 1}`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
