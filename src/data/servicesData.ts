import { ServiceCategory, ServiceItem } from '../types';

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'hair',
    name: 'HAIR',
    description: 'Precision haircuts, bespoke styling, and hair transformations tailored to your face structure.',
    iconName: 'Scissors'
  },
  {
    id: 'hair-colour',
    name: 'HAIR COLOUR',
    description: 'Ammonia-free root touchups, dimension balayage, global rich shades, and fashion tones.',
    iconName: 'Palette'
  },
  {
    id: 'hair-treatments',
    name: 'HAIR TREATMENTS',
    description: 'Keratin smoothing, L’Oréal Absolut Repair bond restoration, scalp spa, and deep nourishment.',
    iconName: 'Sparkles'
  },
  {
    id: 'skin-facial',
    name: 'SKIN & FACIAL',
    description: 'Deep cleansing facials, anti-tan glow treatments, organic scrubs, and hydration therapies.',
    iconName: 'Smile'
  },
  {
    id: 'nails',
    name: 'NAILS',
    description: 'Nail extensions, gel polish art, pampering spa manicures, and detoxifying pedicures.',
    iconName: 'Gem'
  },
  {
    id: 'grooming',
    name: 'GROOMING',
    description: 'Sharp men’s beard craft, precise threading, body waxing, and essential hygiene maintenance.',
    iconName: 'UserCheck'
  },
  {
    id: 'bridal-makeup',
    name: 'BRIDAL & MAKEUP',
    description: 'Bespoke pre-bridal care, bridal hair updos, event glam, and HD party makeup.',
    iconName: 'Heart'
  }
];

export const SERVICES_LIST: ServiceItem[] = [
  // 1. HAIR
  {
    id: 'h-1',
    categoryId: 'hair',
    name: 'Women’s Signature Haircut & Style',
    description: 'Detailed consultation, hair wash, scalp massage, custom layer/bob haircut, and L’Oréal blow-dry styling.',
    gender: 'women',
    duration: '45 - 60 mins',
    isPopular: true,
    highlights: ['Consultation Included', 'Hair Wash & Conditioning', 'L’Oréal Blow Dry Finish']
  },
  {
    id: 'h-2',
    categoryId: 'hair',
    name: 'Men’s Executive Hair Design',
    description: 'Precision scissor and fade haircut, hair wash with refreshing menthol rinse, and re-styling with matte pomade.',
    gender: 'men',
    duration: '30 - 45 mins',
    isPopular: true,
    highlights: ['Scalp Wash', 'Precision Fade/Scissors', 'Pomade Styling']
  },
  {
    id: 'h-3',
    categoryId: 'hair',
    name: 'Glamour Blow Dry & Waves',
    description: 'Volumizing or smooth Hollywood wave blow dry styling for special events, evening dinners, or parties.',
    gender: 'women',
    duration: '35 - 45 mins',
    highlights: ['Heat Protection', 'Long-lasting Bounce', 'Gloss Serum']
  },
  {
    id: 'h-4',
    categoryId: 'hair',
    name: 'Kids Haircut (Under 10)',
    description: 'Gentle, patient haircutting service for boys and girls in a welcoming, hygienic environment.',
    gender: 'unisex',
    duration: '25 mins',
    highlights: ['Gentle Styling', 'Kid-friendly Care']
  },

  // 2. HAIR COLOUR
  {
    id: 'hc-1',
    categoryId: 'hair-colour',
    name: 'L’Oréal Professionnel Global Hair Colour',
    description: 'Full-head rich hair color transform using L’Oréal Professionnel Majirel or Ammonia-Free Inoa formula.',
    gender: 'unisex',
    duration: '90 - 120 mins',
    isPopular: true,
    isLorealProduct: true,
    highlights: ['100% Grey Coverage', 'L’Oréal Inoa/Majirel', 'Vibrant Shine & Protection']
  },
  {
    id: 'hc-2',
    categoryId: 'hair-colour',
    name: 'French Balayage & Highlight Accents',
    description: 'Hand-painted dimensional Balayage or foil highlights customized for subtle warmth or striking contrast.',
    gender: 'women',
    duration: '120 - 180 mins',
    isPopular: true,
    isLorealProduct: true,
    highlights: ['Seamless Gradient', 'Smartbond Protection', 'Custom Toner Gloss']
  },
  {
    id: 'hc-3',
    categoryId: 'hair-colour',
    name: 'Ammonia-Free Root Touchup',
    description: 'Quick grey coverage and root alignment with gentle L’Oréal Inoa oil-delivery system.',
    gender: 'unisex',
    duration: '45 - 60 mins',
    isLorealProduct: true,
    highlights: ['Zero Ammonia', 'No Scalp Staining', 'Smooth Blend']
  },

  // 3. HAIR TREATMENTS
  {
    id: 'ht-1',
    categoryId: 'hair-treatments',
    name: 'Keratin Smooth & Frizz-Control Treatment',
    description: 'Advanced keratin protein infusion that eliminates frizz, relaxes unruly curls, and leaves hair silky smooth.',
    gender: 'unisex',
    duration: '120 - 150 mins',
    isPopular: true,
    highlights: ['Frizz Elimination', 'Mirror Shine', 'Lasts up to 3-5 Months']
  },
  {
    id: 'ht-2',
    categoryId: 'hair-treatments',
    name: 'L’Oréal Absolut Repair Molecular Spa',
    description: 'Intense peptide repair mask treatment targeted at damaged, bleached, or heat-processed hair fibres.',
    gender: 'unisex',
    duration: '45 - 60 mins',
    isLorealProduct: true,
    highlights: ['Peptide Bond Repair', 'Scalp Massage', 'Instant Elasticity']
  },
  {
    id: 'ht-3',
    categoryId: 'hair-treatments',
    name: 'Scalp Anti-Dandruff & Detox Therapy',
    description: 'Exfoliating scalp scrub, anti-bacterial scalp concentrate, steam treatment, and clarifying shampoo wash.',
    gender: 'unisex',
    duration: '45 mins',
    isLorealProduct: true,
    highlights: ['Scalp Exfoliation', 'Flake Reduction', 'Soothing Steam']
  },

  // 4. SKIN & FACIAL
  {
    id: 'sf-1',
    categoryId: 'skin-facial',
    name: 'Signature Radiance Glow Facial',
    description: 'Multi-step skin rejuvenation featuring deep cleansing, herbal enzyme peel, facial massage, and gold collagen mask.',
    gender: 'unisex',
    duration: '60 mins',
    isPopular: true,
    highlights: ['Deep Pore Cleanse', 'Collagen Mask', 'Instant Brightening']
  },
  {
    id: 'sf-2',
    categoryId: 'skin-facial',
    name: 'Anti-Tan & De-Pigmentation Ritual',
    description: 'Active botanical skin lightening treatment formulation designed to reverse sun damage and even out tone.',
    gender: 'unisex',
    duration: '50 mins',
    highlights: ['Sun Damage Repair', 'Lactic Peel', 'Cooling Gel Pack']
  },
  {
    id: 'sf-3',
    categoryId: 'skin-facial',
    name: 'Hydra-Infusion Express Cleanup',
    description: 'Quick blackhead/whitehead removal, gentle skin polishing, and hydrating aloe boost for busy professionals.',
    gender: 'unisex',
    duration: '35 mins',
    highlights: ['Pore Extraction', 'Hydration Boost', 'Quick Refresh']
  },

  // 5. NAILS
  {
    id: 'n-1',
    categoryId: 'nails',
    name: '#ONE Deluxe Spa Manicure & Pedicure',
    description: 'Warm dead sea salt soak, exfoliating foot scrub, nail shaping, cuticle nourishment, mask wrap, and polish.',
    gender: 'unisex',
    duration: '75 - 90 mins',
    isPopular: true,
    highlights: ['Dead Sea Salt Soak', 'Callus Smoothing', 'Cuticle Care & Massage']
  },
  {
    id: 'n-2',
    categoryId: 'nails',
    name: 'Gel Nail Polish Application',
    description: 'UV/LED cured chip-resistant high gloss gel polish available in 80+ trending pastel and classic shades.',
    gender: 'women',
    duration: '45 mins',
    highlights: ['UV Cured', '2+ Weeks Chip-Free', 'High Gloss']
  },

  // 6. GROOMING
  {
    id: 'g-1',
    categoryId: 'grooming',
    name: 'Men’s Luxury Beard Sculpting & Razor Trim',
    description: 'Hot towel wrap, precise cheek line razor shaping, beard trimming, and organic beard oil conditioning.',
    gender: 'men',
    duration: '30 mins',
    isPopular: true,
    highlights: ['Hot Towel Steam', 'Straight Razor Detail', 'Beard Nourishment']
  },
  {
    id: 'g-2',
    categoryId: 'grooming',
    name: 'Eyebrow & Facial Threading',
    description: 'Hygienic, gentle eyebrow arch shaping and upper lip or full-face threading by experienced artists.',
    gender: 'women',
    duration: '15 - 20 mins',
    highlights: ['Clean Arching', 'Soothing Aloe After-Gel']
  },
  {
    id: 'g-3',
    categoryId: 'grooming',
    name: 'Full Arms & Legs Peel-Off Waxing',
    description: 'Low-pain chocolate or liposoluble wax application leaving skin silky smooth with reduced ingrown hair.',
    gender: 'women',
    duration: '45 - 60 mins',
    highlights: ['Liposoluble Wax', 'Soothing Post-Oil', 'Minimum Discomfort']
  },

  // 7. BRIDAL & MAKEUP
  {
    id: 'b-1',
    categoryId: 'bridal-makeup',
    name: 'Custom Pre-Bridal Pampering Package',
    description: 'Comprehensive 3-day glow preparation including skin facials, body polish, hair spa, nail art, and waxing.',
    gender: 'women',
    duration: '3 Sessions',
    isPopular: true,
    highlights: ['Full Body Glow', 'Hair Restoration', 'Tailored Timeline']
  },
  {
    id: 'b-2',
    categoryId: 'bridal-makeup',
    name: 'HD Bridal Hair & Makeup Artistry',
    description: 'Long-wear high definition makeup, traditional or contemporary saree draping, lash application, and hair updos.',
    gender: 'women',
    duration: '180 - 240 mins',
    isPopular: true,
    highlights: ['HD Airbrush Option', 'Lashes & Jewellery Setting', 'Saree Draping Included']
  },
  {
    id: 'b-3',
    categoryId: 'bridal-makeup',
    name: 'Grooming & Style Package for Grooms',
    description: 'Pre-wedding skin cleanup, haircut, beard sculpting, hair styling, and subtle skin evening for the wedding day.',
    gender: 'men',
    duration: '90 mins',
    highlights: ['Wedding Day Hair', 'Beard Sculpting', 'Groom Skin Refresh']
  }
];
