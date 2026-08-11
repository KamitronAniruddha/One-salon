import { ReviewItem } from '../types';

export const REVIEWS_LIST: ReviewItem[] = [
  {
    id: 'r-1',
    authorName: 'Ananya S.',
    rating: 5,
    date: 'Recent Visit',
    serviceCategory: 'Hair Coloring & Balayage',
    comment: 'One of the best salon experiences in Basavanagudi! Got a balayage done with L’Oréal products. The stylist took time to analyze my hair texture and suggested a warm shade that suited my skin perfectly. Very hygienic and professional atmosphere.',
    verifiedGoogleReview: true
  },
  {
    id: 'r-2',
    authorName: 'Karthik Rao',
    rating: 5,
    date: 'Recent Visit',
    serviceCategory: 'Haircut & Beard Grooming',
    comment: 'Excellent service! Located right near Nagasandra Circle. The hair stylist understood exactly what kind of haircut I wanted. Hot towel steam and beard shaping was super relaxing. Highly recommended for men’s grooming in Basavanagudi.',
    verifiedGoogleReview: true
  },
  {
    id: 'r-3',
    authorName: 'Priya Venkatesh',
    rating: 5,
    date: 'Recent Visit',
    serviceCategory: 'Keratin Hair Treatment',
    comment: 'Got my Keratin treatment here after a friend recommended #ONE SALON. My hair was extremely frizzy, but the result was silky and soft. No rush, very attentive staff, and reasonable pricing for the premium quality offered.',
    verifiedGoogleReview: true
  },
  {
    id: 'r-4',
    authorName: 'Deepa & Family',
    rating: 5,
    date: 'Recent Visit',
    serviceCategory: 'Pre-Bridal & Facials',
    comment: 'Booked pre-bridal services for my sister. The skin glow facial and nail art were flawless. They maintain top-notch hygiene standards and use authentic L’Oréal hair products.',
    verifiedGoogleReview: true
  },
  {
    id: 'r-5',
    authorName: 'Nikhil Gowda',
    rating: 5,
    date: 'Recent Visit',
    serviceCategory: 'Haircut & Head Massage',
    comment: 'Courteous staff, clean ambiance, and great attention to detail. Always a pleasant experience at Model House Street location.',
    verifiedGoogleReview: true
  }
];

export const WHY_CHOOSE_US = [
  {
    id: 'w-1',
    title: 'Expert Consultation & Styling',
    description: 'Every session starts with a personalized hair or skin diagnosis rather than a generic standard haircut.',
    iconName: 'Sparkles'
  },
  {
    id: 'w-2',
    title: 'L’Oréal Professionnel Ecosystem',
    description: 'We strictly utilize world-standard products, ammonia-free colors, and advanced bond restoration technology.',
    iconName: 'ShieldCheck'
  },
  {
    id: 'w-3',
    title: 'Impeccable Hygiene & Comfort',
    description: 'Sterilized tools, single-use capes, sanitized stations, and a peaceful ambiance in Basavanagudi.',
    iconName: 'CheckCircle2'
  },
  {
    id: 'w-4',
    title: 'Transparent & Respectful Service',
    description: 'No hidden charges or forced upselling. Clear communication on service duration, steps, and homecare.',
    iconName: 'HeartHandshake'
  }
];
