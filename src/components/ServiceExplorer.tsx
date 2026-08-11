import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Scissors, 
  Palette, 
  Sparkles, 
  Smile, 
  Gem, 
  UserCheck, 
  Heart, 
  Clock, 
  Check, 
  ChevronRight, 
  X,
  Award,
  Calendar
} from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES_LIST } from '../data/servicesData';
import { ServiceCategoryId, ServiceItem, ThemeMode } from '../types';

interface ServiceExplorerProps {
  theme: ThemeMode;
  onSelectServiceToBook: (service: ServiceItem) => void;
}

export const ServiceExplorer: React.FC<ServiceExplorerProps> = ({
  theme,
  onSelectServiceToBook,
}) => {
  const [activeCategoryId, setActiveCategoryId] = useState<ServiceCategoryId | 'all'>('hair');
  const [searchQuery, setSearchQuery] = useState('');
  const [genderFilter, setGenderFilter] = useState<'all' | 'women' | 'men'>('all');
  const [selectedServiceForDetail, setSelectedServiceForDetail] = useState<ServiceItem | null>(null);

  const isLight = theme === 'light';

  // Category Icon Map
  const getCategoryIcon = (id: ServiceCategoryId) => {
    switch (id) {
      case 'hair': return <Scissors className="w-4 h-4" />;
      case 'hair-colour': return <Palette className="w-4 h-4" />;
      case 'hair-treatments': return <Sparkles className="w-4 h-4" />;
      case 'skin-facial': return <Smile className="w-4 h-4" />;
      case 'nails': return <Gem className="w-4 h-4" />;
      case 'grooming': return <UserCheck className="w-4 h-4" />;
      case 'bridal-makeup': return <Heart className="w-4 h-4" />;
      default: return <Scissors className="w-4 h-4" />;
    }
  };

  // Filtered Services Computation
  const filteredServices = useMemo(() => {
    return SERVICES_LIST.filter((service) => {
      // Category Filter
      if (activeCategoryId !== 'all' && service.categoryId !== activeCategoryId) {
        return false;
      }
      // Gender Filter
      if (genderFilter !== 'all') {
        if (genderFilter === 'women' && service.gender === 'men') return false;
        if (genderFilter === 'men' && service.gender === 'women') return false;
      }
      // Search Filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = service.name.toLowerCase().includes(query);
        const matchesDesc = service.description.toLowerCase().includes(query);
        const matchesHighlights = service.highlights.some(h => h.toLowerCase().includes(query));
        return matchesName || matchesDesc || matchesHighlights;
      }
      return true;
    });
  }, [activeCategoryId, searchQuery, genderFilter]);

  const activeCategoryObj = SERVICE_CATEGORIES.find(c => c.id === activeCategoryId);

  return (
    <section id="services" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <p className="sans text-xs tracking-[0.4em] font-semibold uppercase text-[#C5A059]">
            SERVICE MENU & DISCOVERY
          </p>
          <h2 className="serif text-4xl sm:text-6xl font-medium tracking-tight">
            BEAUTY & STYLING <span className="text-gold-gradient italic font-semibold">COLLECTION</span>
          </h2>
          <p className={`sans text-sm sm:text-base font-light max-w-2xl mx-auto ${isLight ? 'text-zinc-600' : 'text-zinc-300'}`}>
            Explore our comprehensive range of hair, beauty, skin, nail, and bridal services. Every service is delivered with professional expertise and L’Oréal Professionnel formulas.
          </p>
          <div className="w-16 h-[1.5px] bg-[#C5A059] mx-auto pt-2" />
        </div>

        {/* Search Bar & Gender Filters Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          
          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-[#C5A059] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search services (e.g. Keratin, Balayage, Facial)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-10 pr-4 py-2.5 text-xs font-medium border transition-colors outline-none ${
                isLight
                  ? 'bg-white border-zinc-300 focus:border-[#C5A059] text-zinc-900 placeholder:text-zinc-400'
                  : 'glass focus:border-[#C5A059] text-zinc-100 placeholder:text-zinc-500'
              }`}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white text-xs"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Gender Filter Segmented Toggle */}
          <div className={`inline-flex items-center p-1 border ${
            isLight ? 'bg-zinc-200/70 border-zinc-300' : 'glass border-white/10'
          }`}>
            <button
              onClick={() => setGenderFilter('all')}
              className={`px-4 py-1.5 text-[11px] font-medium tracking-wider uppercase transition-all ${
                genderFilter === 'all'
                  ? 'bg-[#C5A059] text-black font-semibold shadow-sm'
                  : isLight ? 'text-zinc-700' : 'text-zinc-400'
              }`}
            >
              ALL GENDERS
            </button>
            <button
              onClick={() => setGenderFilter('women')}
              className={`px-4 py-1.5 text-[11px] font-medium tracking-wider uppercase transition-all ${
                genderFilter === 'women'
                  ? 'bg-[#C5A059] text-black font-semibold shadow-sm'
                  : isLight ? 'text-zinc-700' : 'text-zinc-400'
              }`}
            >
              WOMEN
            </button>
            <button
              onClick={() => setGenderFilter('men')}
              className={`px-4 py-1.5 text-[11px] font-medium tracking-wider uppercase transition-all ${
                genderFilter === 'men'
                  ? 'bg-[#C5A059] text-black font-semibold shadow-sm'
                  : isLight ? 'text-zinc-700' : 'text-zinc-400'
              }`}
            >
              MEN
            </button>
          </div>

        </div>

        {/* Category Tabs Carousel Navigation */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-4 no-scrollbar scroll-smooth mb-10">
          <button
            onClick={() => setActiveCategoryId('all')}
            className={`px-5 py-2.5 text-xs tracking-wider uppercase font-medium flex-shrink-0 transition-all flex items-center space-x-2 border cursor-pointer ${
              activeCategoryId === 'all'
                ? 'bg-[#C5A059] text-black border-[#C5A059] font-bold shadow-md'
                : isLight
                ? 'bg-white border-zinc-200 text-zinc-800 hover:border-[#C5A059]'
                : 'glass border-white/10 text-zinc-300 hover:border-[#C5A059]/50'
            }`}
          >
            <span>ALL SERVICES ({SERVICES_LIST.length})</span>
          </button>

          {SERVICE_CATEGORIES.map((cat) => {
            const count = SERVICES_LIST.filter(s => s.categoryId === cat.id).length;
            const isActive = activeCategoryId === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategoryId(cat.id)}
                className={`px-5 py-2.5 text-xs tracking-wider uppercase font-medium flex-shrink-0 transition-all flex items-center space-x-2 border cursor-pointer ${
                  isActive
                    ? 'bg-[#C5A059] text-black border-[#C5A059] font-bold shadow-md'
                    : isLight
                    ? 'bg-white border-zinc-200 text-zinc-800 hover:border-[#C5A059]'
                    : 'glass border-white/10 text-zinc-300 hover:border-[#C5A059]/50'
                }`}
              >
                <span className={isActive ? 'text-black' : 'text-[#C5A059]'}>
                  {getCategoryIcon(cat.id)}
                </span>
                <span>{cat.name} ({count})</span>
              </button>
            );
          })}
        </div>

        {/* Category Description Banner */}
        {activeCategoryObj && activeCategoryId !== 'all' && (
          <div className={`p-4 rounded-xl border mb-8 flex items-center justify-between ${
            isLight ? 'bg-amber-500/5 border-amber-500/20 text-zinc-800' : 'bg-amber-950/20 border-amber-500/20 text-zinc-200'
          }`}>
            <div className="flex items-center space-x-3">
              <span className="p-2 rounded-lg bg-amber-500/20 text-amber-400">
                {getCategoryIcon(activeCategoryObj.id)}
              </span>
              <div>
                <h3 className="text-xs font-semibold tracking-widest text-amber-300 uppercase">
                  {activeCategoryObj.name} COLLECTION
                </h3>
                <p className="text-xs text-zinc-400 font-light mt-0.5">
                  {activeCategoryObj.description}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Services Cards Grid */}
        {filteredServices.length === 0 ? (
          <div className="text-center py-16 p-8 rounded-2xl border border-dashed border-white/10">
            <p className="text-base text-zinc-400">No services found matching your criteria.</p>
            <button
              onClick={() => {
                setActiveCategoryId('all');
                setSearchQuery('');
                setGenderFilter('all');
              }}
              className="mt-4 px-4 py-2 rounded-full text-xs tracking-wider uppercase bg-gold-gradient text-zinc-950 font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className={`group relative p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 ${
                  isLight
                    ? 'bg-white border-zinc-200 hover:border-amber-400/80 shadow-sm'
                    : 'bg-[#121215] border-white/10 hover:border-amber-400/40 hover:shadow-xl hover:shadow-amber-500/5'
                }`}
              >
                {/* Card Top Badges */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    {/* Gender & Category Tag */}
                    <span className="text-[10px] font-mono tracking-widest uppercase px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-400">
                      {service.gender}
                    </span>

                    <div className="flex items-center space-x-1.5">
                      {/* Popular Tag */}
                      {service.isPopular && (
                        <span className="inline-flex items-center space-x-1 text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                          <Sparkles className="w-2.5 h-2.5" />
                          <span>POPULAR</span>
                        </span>
                      )}

                      {/* L'Oréal Product Tag */}
                      {service.isLorealProduct && (
                        <span className="inline-flex items-center space-x-1 text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-300 border border-sky-500/30">
                          <Award className="w-2.5 h-2.5 text-sky-400" />
                          <span>L’ORÉAL</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Service Title */}
                  <h3 className="font-editorial text-2xl font-medium text-zinc-100 group-hover:text-amber-300 transition-colors">
                    {service.name}
                  </h3>

                  {/* Service Description */}
                  <p className="text-xs text-zinc-400 leading-relaxed font-light line-clamp-3">
                    {service.description}
                  </p>

                  {/* Service Highlights List */}
                  <div className="space-y-1.5 pt-2">
                    {service.highlights.map((item, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-[11px] text-zinc-300">
                        <Check className="w-3 h-3 text-amber-400 flex-shrink-0" />
                        <span className="truncate">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Bottom Meta & Book Action */}
                <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between">
                  {/* Duration */}
                  <div className="flex items-center space-x-1.5 text-xs text-zinc-400">
                    <Clock className="w-3.5 h-3.5 text-amber-400/80" />
                    <span>{service.duration || 'Consultation'}</span>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setSelectedServiceForDetail(service)}
                      className="px-2.5 py-1.5 rounded-lg text-[11px] font-medium text-zinc-400 hover:text-white transition-colors"
                      title="View Details"
                    >
                      Details
                    </button>

                    <button
                      onClick={() => onSelectServiceToBook(service)}
                      className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full text-[11px] tracking-wider font-semibold uppercase bg-gold-gradient text-zinc-950 hover:brightness-110 active:scale-95 transition-all cursor-pointer shadow-sm"
                    >
                      <Calendar className="w-3 h-3" />
                      <span>BOOK</span>
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>

      {/* Service Detail Bottom Sheet / Modal */}
      {selectedServiceForDetail && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className={`w-full max-w-lg rounded-t-3xl sm:rounded-2xl p-6 sm:p-8 border shadow-2xl relative transition-all ${
            isLight ? 'bg-[#FDFBF7] border-zinc-300 text-zinc-900' : 'bg-[#141418] border-white/20 text-zinc-100'
          }`}>
            {/* Close Button */}
            <button
              onClick={() => setSelectedServiceForDetail(null)}
              className="absolute top-4 right-4 p-2 rounded-full border border-white/10 text-zinc-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="space-y-3">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold tracking-wider uppercase">
                <Sparkles className="w-3 h-3" />
                <span>#ONE SALON BASAVANAGUDI</span>
              </div>

              <h3 className="font-editorial text-3xl font-medium">
                {selectedServiceForDetail.name}
              </h3>

              <div className="flex items-center space-x-3 text-xs text-zinc-400">
                <span className="flex items-center space-x-1">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <span>Duration: {selectedServiceForDetail.duration || '45 mins'}</span>
                </span>
                <span>•</span>
                <span className="uppercase font-mono">{selectedServiceForDetail.gender}</span>
              </div>
            </div>

            {/* Modal Description */}
            <div className="my-6 space-y-4 text-sm font-light leading-relaxed">
              <p>{selectedServiceForDetail.description}</p>

              {selectedServiceForDetail.isLorealProduct && (
                <div className="p-3 rounded-xl bg-sky-950/40 border border-sky-500/30 text-sky-200 text-xs flex items-start space-x-2">
                  <Award className="w-4 h-4 text-sky-400 flex-shrink-0 mt-0.5" />
                  <p>This service utilizes genuine L’Oréal Professionnel products and technical hair care formulations.</p>
                </div>
              )}

              <div>
                <h4 className="text-xs font-semibold tracking-widest text-amber-400 uppercase mb-2">
                  WHAT IS INCLUDED:
                </h4>
                <ul className="space-y-2">
                  {selectedServiceForDetail.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-center space-x-2 text-xs">
                      <Check className="w-4 h-4 text-amber-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Modal Footer CTA */}
            <div className="pt-4 border-t border-white/10 flex items-center gap-3">
              <button
                onClick={() => setSelectedServiceForDetail(null)}
                className="w-1/3 py-3 rounded-xl text-xs font-semibold uppercase border border-white/10 text-zinc-300"
              >
                Close
              </button>
              <button
                onClick={() => {
                  const serviceToBook = selectedServiceForDetail;
                  setSelectedServiceForDetail(null);
                  onSelectServiceToBook(serviceToBook);
                }}
                className="w-2/3 py-3 rounded-xl text-xs tracking-widest font-semibold uppercase bg-gold-gradient text-zinc-950 shadow-lg text-center"
              >
                BOOK THIS SERVICE
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
