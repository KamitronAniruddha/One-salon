import { BusinessImagesConfig } from '../types';

/**
 * CENTRALIZED BUSINESS IMAGES CONFIGURATION
 * 
 * Salon owner instruction:
 * To replace any photo with an official Google Maps upload or custom high-res salon photo,
 * simply update the URL string below.
 */
export const BUSINESS_IMAGES: BusinessImagesConfig = {
  heroBg: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1920&auto=format&fit=crop',
  heroSecondary: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop',
  exteriorSignboard: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1200&auto=format&fit=crop',
  interiorLounge: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=1200&auto=format&fit=crop',
  hairStylingStation: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=1200&auto=format&fit=crop',
  lorealProducts: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?q=80&w=1200&auto=format&fit=crop',
  skinCareFacial: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1200&auto=format&fit=crop',
  nailStudio: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=1200&auto=format&fit=crop',
  bridalSection: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=1200&auto=format&fit=crop',
  gallery: [
    {
      id: 'g-1',
      title: 'Precision Hair Cut & Editorial Blow Dry',
      category: 'hair',
      imageUrl: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1200&auto=format&fit=crop',
      altText: 'Bespoke hair styling session at #ONE SALON Basavanagudi',
      description: 'Layered precision cut with natural movement, completed with a glossy L’Oréal blow dry styling.'
    },
    {
      id: 'g-2',
      title: 'L’Oréal Professionnel Balayage',
      category: 'hair',
      imageUrl: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop',
      altText: 'Hand-painted Balayage hair coloring at #ONE SALON',
      description: 'Seamless warm honey balayage color blend using L’Oréal Professionnel Smartbond technology.'
    },
    {
      id: 'g-3',
      title: 'Modern Salon Interior & Styling Mirrors',
      category: 'atmosphere',
      imageUrl: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=1200&auto=format&fit=crop',
      altText: 'Interior of #ONE SALON Basavanagudi, Nagasandra Circle',
      description: 'Spacious, hygienic, and tastefully illuminated styling stations designed for guest comfort.'
    },
    {
      id: 'g-4',
      title: 'Radiant Glow Skin Facial & Relaxation',
      category: 'beauty',
      imageUrl: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1200&auto=format&fit=crop',
      altText: 'Deep skin care and facial session',
      description: 'Customized clinical skin cleansing and hydration ritual for a rejuvenated glow.'
    },
    {
      id: 'g-5',
      title: 'Precision Men’s Beard Sculpting & Styling',
      category: 'styling',
      imageUrl: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=1200&auto=format&fit=crop',
      altText: 'Men grooming and beard sculpting at #ONE SALON',
      description: 'Sharp razor lines, hot towel steam treat, and luxury beard conditioning.'
    },
    {
      id: 'g-6',
      title: 'Luxury Gel Nail Art & Manicure',
      category: 'nails',
      imageUrl: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=1200&auto=format&fit=crop',
      altText: 'Gel nail polish and spa manicure at #ONE SALON',
      description: 'Clean cuticles, precision shaping, and long-lasting gel nail art finish.'
    },
    {
      id: 'g-7',
      title: 'Bridal Hair Styling & Makeup Elegance',
      category: 'bridal',
      imageUrl: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=1200&auto=format&fit=crop',
      altText: 'Bridal makeover and hair updo styling at #ONE SALON',
      description: 'Timeless bridal artistry tailored for South Indian weddings and reception occasions.'
    },
    {
      id: 'g-8',
      title: 'Keratin Smoothing & Hair Bond Treatment',
      category: 'hair',
      imageUrl: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=1200&auto=format&fit=crop',
      altText: 'Hair treatment application at #ONE SALON Basavanagudi',
      description: 'Frizz-free smoothness, restored keratin vitality, and silky mirror shine.'
    }
  ]
};
