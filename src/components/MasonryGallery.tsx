import React, { useState } from 'react';
import { X, ZoomIn, Sparkles } from 'lucide-react';
import { BUSINESS_IMAGES } from '../data/businessImages';
import { GalleryItem, ThemeMode } from '../types';

interface MasonryGalleryProps {
  theme: ThemeMode;
}

export const MasonryGallery: React.FC<MasonryGalleryProps> = ({ theme }) => {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [activeLightbox, setActiveLightbox] = useState<GalleryItem | null>(null);

  const isLight = theme === 'light';

  const filterTabs = [
    { id: 'all', name: 'ALL WORKS' },
    { id: 'hair', name: 'HAIR & COLOUR' },
    { id: 'atmosphere', name: 'SALON AMBIANCE' },
    { id: 'beauty', name: 'SKIN & FACIAL' },
    { id: 'nails', name: 'NAIL STUDIO' },
    { id: 'bridal', name: 'BRIDAL' },
  ];

  const filteredGallery = activeTab === 'all'
    ? BUSINESS_IMAGES.gallery
    : BUSINESS_IMAGES.gallery.filter(item => item.category === activeTab);

  return (
    <section id="gallery" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <p className="sans text-xs tracking-[0.4em] font-semibold uppercase text-[#C5A059]">
            VISUAL PORTFOLIO
          </p>
          <h2 className="serif text-4xl sm:text-6xl font-medium tracking-tight">
            THE <span className="text-gold-gradient italic font-semibold">GALLERY</span>
          </h2>
          <p className={`sans text-sm font-light ${isLight ? 'text-zinc-600' : 'text-zinc-300'}`}>
            Explore precision hair styling, color balance, skin care results, and modern interiors at #ONE SALON Basavanagudi.
          </p>
          <div className="w-16 h-[1.5px] bg-[#C5A059] mx-auto mt-4" />
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center justify-center space-x-2 overflow-x-auto pb-4 no-scrollbar mb-10">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 text-xs tracking-wider uppercase font-medium transition-all flex-shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#C5A059] text-black font-bold shadow-md'
                  : isLight
                  ? 'bg-white border border-zinc-200 text-zinc-800 hover:border-[#C5A059]'
                  : 'glass border border-white/10 text-zinc-300 hover:border-[#C5A059]/50'
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveLightbox(item)}
              className="group relative rounded-2xl overflow-hidden border border-white/10 bg-zinc-900 cursor-pointer break-inside-avoid shadow-lg transition-all duration-500 hover:-translate-y-1 hover:border-amber-400/50"
            >
              <img
                src={item.imageUrl}
                alt={item.altText}
                className="w-full object-cover group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end">
                <div className="space-y-1 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-[10px] font-mono tracking-widest text-amber-400 uppercase">
                    {item.category}
                  </span>
                  <h3 className="font-editorial text-2xl font-medium text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs text-zinc-300 font-light line-clamp-2">
                    {item.description}
                  </p>
                </div>

                <div className="absolute top-4 right-4 p-2 rounded-full bg-black/50 border border-white/20 text-white">
                  <ZoomIn className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Zoom Modal */}
      {activeLightbox && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in">
          <div className="relative max-w-4xl w-full rounded-2xl overflow-hidden border border-white/20 bg-[#121215] text-zinc-100 shadow-2xl">
            <button
              onClick={() => setActiveLightbox(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 border border-white/20 text-zinc-300 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
              <div className="md:col-span-8 bg-black flex items-center justify-center max-h-[70vh]">
                <img
                  src={activeLightbox.imageUrl}
                  alt={activeLightbox.altText}
                  className="max-h-[70vh] w-full object-contain"
                />
              </div>

              <div className="md:col-span-4 p-6 sm:p-8 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <span className="text-xs font-mono tracking-widest text-amber-400 uppercase">
                    #ONE SALON GALLERY · {activeLightbox.category}
                  </span>
                  <h3 className="font-editorial text-3xl font-medium">
                    {activeLightbox.title}
                  </h3>
                  <p className="text-xs text-zinc-300 font-light leading-relaxed">
                    {activeLightbox.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-2">
                  <p className="text-[11px] text-zinc-500 uppercase font-mono">
                    LOCATION: BASAVANAGUDI, BENGALURU
                  </p>
                  <button
                    onClick={() => setActiveLightbox(null)}
                    className="w-full py-2.5 rounded-xl text-xs font-semibold uppercase bg-gold-gradient text-zinc-950"
                  >
                    CLOSE LIGHTBOX
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
