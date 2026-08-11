export type ThemeMode = 'dark' | 'light';

export interface BusinessInfo {
  name: string;
  subName: string;
  tagline: string;
  address: {
    street: string;
    cross: string;
    landmark: string;
    locality: string;
    city: string;
    state: string;
    pincode: string;
    fullFormatted: string;
  };
  phoneDisplay: string;
  phoneRaw: string;
  whatsappRaw: string;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  rating: number;
  totalReviews: number;
  category: string;
  hours: {
    days: string;
    timing: string;
  }[];
  association: {
    title: string;
    subtitle: string;
    description: string;
  };
}

export type ServiceCategoryId = 
  | 'hair'
  | 'hair-colour'
  | 'hair-treatments'
  | 'skin-facial'
  | 'nails'
  | 'grooming'
  | 'bridal-makeup';

export interface ServiceCategory {
  id: ServiceCategoryId;
  name: string;
  description: string;
  iconName: string;
}

export interface ServiceItem {
  id: string;
  categoryId: ServiceCategoryId;
  name: string;
  description: string;
  gender: 'women' | 'men' | 'unisex';
  duration?: string;
  isPopular?: boolean;
  isLorealProduct?: boolean;
  highlights: string[];
}

export interface BookingFormData {
  categoryId: ServiceCategoryId | '';
  serviceId: string;
  serviceName: string;
  preferredDate: string;
  preferredTime: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  stylistPreference?: string;
  specialNotes?: string;
}

export interface AppointmentRequest extends BookingFormData {
  id: string;
  createdAt: string;
  status: 'Pending Confirmation' | 'Confirmed' | 'Completed' | 'Cancelled';
}

export interface ReviewItem {
  id: string;
  authorName: string;
  rating: number;
  date: string;
  serviceCategory: string;
  comment: string;
  verifiedGoogleReview: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'hair' | 'styling' | 'atmosphere' | 'beauty' | 'nails' | 'bridal';
  imageUrl: string;
  altText: string;
  description: string;
}

export interface BusinessImagesConfig {
  heroBg: string;
  heroSecondary: string;
  exteriorSignboard: string;
  interiorLounge: string;
  hairStylingStation: string;
  lorealProducts: string;
  skinCareFacial: string;
  nailStudio: string;
  bridalSection: string;
  gallery: GalleryItem[];
}
