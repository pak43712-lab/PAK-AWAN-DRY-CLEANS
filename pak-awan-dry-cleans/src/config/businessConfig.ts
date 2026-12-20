export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  image: string;
  imageAlt: string;
  iconName: 'wind' | 'waves' | 'shirt' | 'sparkles';
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  iconName: 'shoppingBag' | 'sparkles' | 'checkCircle';
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  iconName: 'shield' | 'wind' | 'droplets' | 'mapPin' | 'users' | 'award';
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  alt: string;
  aspectClass?: string;
}

export interface TestimonialItem {
  id: string;
  customerName: string;
  neighborhood?: string;
  quote: string;
  serviceUsed?: string;
}

export interface BusinessConfig {
  name: string;
  shortTagline: string;
  locationShort: string;
  locationFull: string;
  city: string;
  country: string;
  /**
   * EDITABLE CONTACT DETAILS
   * Leave empty ("") until confirmed by the shop owner.
   * The website automatically adapts buttons and links when populated.
   */
  phone: string;
  whatsappNumber: string; // Digits only with country code, e.g. "923001234567"
  whatsappPrefill: string;
  email: string;
  businessHours: string; // e.g. "Mon – Sat: 9:00 AM – 9:00 PM"
  googleMapsUrl: string; // Full Google Maps share URL when ready
  socialLinks: {
    facebook: string;
    instagram: string;
  };
  images: {
    hero: string;
    about: string;
    steamPress: string;
    laundry: string;
    dryCleaning: string;
    garmentCare: string;
  };
  heroHighlights: {
    title: string;
    description: string;
    iconName: 'wind' | 'waves' | 'shield';
  }[];
  aboutHighlights: string[];
  services: ServiceItem[];
  processSteps: ProcessStep[];
  benefits: BenefitItem[];
  gallery: GalleryItem[];
  /**
   * TESTIMONIALS (HIDDEN BY DEFAULT)
   * Add only genuine customer feedback here, then set `showTestimonials: true`.
   */
  showTestimonials: boolean;
  testimonials: TestimonialItem[];
  copyrightYear: number;
}

export const BUSINESS_CONFIG: BusinessConfig = {
  name: 'PAK AWAN DRY CLEANS',
  shortTagline: 'Professional Dry Cleaning & Laundry Service in Wah Cantt.',
  locationShort: 'Wah Model Town Phase 2, Wah Cantt',
  locationFull: 'Wah Model Town Phase 2, Wah Cantt, Pakistan',
  city: 'Wah Cantt',
  country: 'Pakistan',

  // Editable shop details — update these values when ready
  phone: '03035111221',
  whatsappNumber: '923035111221',
  whatsappPrefill:
    'Hello PAK AWAN DRY CLEANS, I would like to inquire about your dry cleaning and laundry services.',
  email: '',
  businessHours: '',
  googleMapsUrl: '',

  socialLinks: {
    facebook: '',
    instagram: '',
  },

  images: {
    hero: '/src/assets/images/hero_blue_laundry_centerpiece_1797745283213.jpg',
    about: '/src/assets/images/about_laundry_interior_1797742053915.jpg',
    steamPress: '/src/assets/images/service_steam_press_1797742054223.jpg',
    laundry: '/src/assets/images/service_laundry_folded_1797742051654.jpg',
    dryCleaning: '/src/assets/images/service_dry_cleaning_1797742055039.jpg',
    garmentCare: '/src/assets/images/service_garment_care_1797742054377.jpg',
  },

  heroHighlights: [
    {
      title: 'Professional Steam Press',
      description: 'Perfectly pressed clothes with a clean, crisp finish.',
      iconName: 'wind',
    },
    {
      title: 'Complete Laundry Care',
      description: 'Fresh, clean everyday clothes handled carefully.',
      iconName: 'waves',
    },
    {
      title: 'Quality You Can Trust',
      description: 'Reliable garment care with close attention to detail.',
      iconName: 'shield',
    },
  ],

  aboutHighlights: [
    'Careful Garment Handling',
    'Professional Steam Pressing',
    'Convenient Local Service',
  ],

  services: [
    {
      id: 'steam-press',
      number: '01',
      title: 'Steam Press',
      shortDescription:
        'Give your clothes a crisp, polished appearance with professional steam pressing.',
      fullDescription:
        'Our steam pressing service smooths out creases gently while helping preserve fabric shape and texture. Well suited for daily wear, office shirts, trousers, and formal outfits.',
      features: [
        'Professional steam pressing',
        'Neat and smooth finishing',
        'Ideal for everyday and formal wear',
      ],
      image: '/src/assets/images/service_steam_press_1797742054223.jpg',
      imageAlt: 'Professional steam iron pressing a crisp white cotton dress shirt',
      iconName: 'wind',
    },
    {
      id: 'laundry-service',
      number: '02',
      title: 'Laundry Service',
      shortDescription:
        'Keep your everyday clothing fresh and clean with our reliable laundry service.',
      fullDescription:
        'Designed for busy families, students, and working professionals in Wah Cantt. Every load is handled carefully and returned fresh, clean, and neatly prepared for your wardrobe.',
      features: [
        'Everyday clothing care',
        'Fresh and clean garments',
        'Neatly prepared clothes',
      ],
      image: '/src/assets/images/service_laundry_folded_1797742051654.jpg',
      imageAlt: 'Freshly laundered white, sky-blue, and navy garments neatly folded beside a woven basket',
      iconName: 'waves',
    },
    {
      id: 'dry-cleaning',
      number: '03',
      title: 'Dry Cleaning',
      shortDescription:
        'Professional garment cleaning for clothing that needs special attention.',
      fullDescription:
        'From tailored formal suits to special-occasion garments, our dry cleaning approach focuses on thoughtful handling and clean presentation for delicate and structured clothing.',
      features: [
        'Special garment care',
        'Formal clothing and suits',
        'Careful fabric handling',
      ],
      image: '/src/assets/images/service_dry_cleaning_1797742055039.jpg',
      imageAlt: 'Formal navy, charcoal, and white suits hanging neatly on wooden hangers after dry cleaning',
      iconName: 'shirt',
    },
    {
      id: 'garment-care',
      number: '04',
      title: 'Garment Care',
      shortDescription:
        'Give your garments the attention they deserve with careful handling and finishing.',
      fullDescription:
        'Every garment varies in weave, collar structure, and finish. We organize and finish shirts, trousers, and delicate items carefully so they look neat and ready to wear.',
      features: [
        'Organized shirts and trousers',
        'Attention to collar and crease detail',
        'Thoughtful care for delicate items',
      ],
      image: '/src/assets/images/service_garment_care_1797742054377.jpg',
      imageAlt: 'Neatly organized freshly pressed formal shirts, trousers, and knitwear in a bright studio',
      iconName: 'sparkles',
    },
  ],

  processSteps: [
    {
      number: '01',
      title: 'Bring Your Clothes',
      description:
        'Visit PAK AWAN DRY CLEANS in Wah Model Town Phase 2 and drop off your garments.',
      iconName: 'shoppingBag',
    },
    {
      number: '02',
      title: 'Professional Care',
      description:
        'Our chosen service carefully handles your dry cleaning, laundry, or steam-pressing needs.',
      iconName: 'sparkles',
    },
    {
      number: '03',
      title: 'Ready to Wear',
      description:
        'Collect your clothes fresh, clean, neatly folded or pressed, and ready for your day.',
      iconName: 'checkCircle',
    },
  ],

  benefits: [
    {
      id: 'care',
      title: 'Professional Garment Care',
      description:
        'Focused attention on handling everyday fabrics, formal wear, and delicate pieces properly.',
      iconName: 'shield',
    },
    {
      id: 'steam',
      title: 'Steam Pressing',
      description:
        'Neat, crisp, professionally finished clothes that help you step out looking sharp.',
      iconName: 'wind',
    },
    {
      id: 'convenience',
      title: 'Laundry Convenience',
      description:
        'Everyday laundry care made simpler for families, students, and working professionals.',
      iconName: 'droplets',
    },
    {
      id: 'local',
      title: 'Local Service',
      description:
        'Conveniently located right in Wah Model Town Phase 2, Wah Cantt.',
      iconName: 'mapPin',
    },
    {
      id: 'approach',
      title: 'Customer-Focused Approach',
      description:
        'Friendly, clear, and helpful service whenever you visit the shop with your clothes.',
      iconName: 'users',
    },
    {
      id: 'attention',
      title: 'Quality Attention',
      description:
        'Consistent focus on careful finishing, clean folding, and crisp garment presentation.',
      iconName: 'award',
    },
  ],

  gallery: [
    {
      id: 'gal-interior',
      title: 'Modern Garment Care Space',
      category: 'Facility',
      caption: 'Clean laundry equipment, crisp cotton towels, and neatly hung shirts prepared with care.',
      image: '/src/assets/images/about_laundry_interior_1797742053915.jpg',
      alt: 'Modern dry cleaning and laundry interior with front-loading machines and folded towels',
    },
    {
      id: 'gal-steam',
      title: 'Crisp Steam Pressing',
      category: 'Steam Press',
      caption: 'Gentle steam finishing for smooth collars, sharp cuffs, and wrinkle-free formal shirts.',
      image: '/src/assets/images/service_steam_press_1797742054223.jpg',
      alt: 'Close-up of a professional blue steam iron releasing steam on a white formal shirt',
    },
    {
      id: 'gal-folded',
      title: 'Freshly Folded Laundry',
      category: 'Laundry',
      caption: 'Soft towels and everyday cotton wear folded cleanly and ready for the shelf.',
      image: '/src/assets/images/service_laundry_folded_1797742051654.jpg',
      alt: 'Stacks of crisp white, blue, and navy folded laundry beside a woven basket',
    },
    {
      id: 'gal-suits',
      title: 'Formal Suit Presentation',
      category: 'Dry Cleaning',
      caption: 'Tailored navy and charcoal suits hung neatly on wooden hangers to maintain their drape.',
      image: '/src/assets/images/service_dry_cleaning_1797742055039.jpg',
      alt: 'Tailored formal suits and dress shirts aligned on a brushed steel garment rail',
    },
    {
      id: 'gal-wardrobe',
      title: 'Organized Garment Finishing',
      category: 'Garment Care',
      caption: 'Shirts, tailored trousers, and delicate items finished cleanly and grouped neatly.',
      image: '/src/assets/images/service_garment_care_1797742054377.jpg',
      alt: 'Organized wardrobe of pressed shirts, folded trousers, and knitwear in cool neutral tones',
    },
  ],

  // Keep false until genuine customer reviews are added above.
  showTestimonials: false,
  testimonials: [],

  copyrightYear: 2026,
};

export function getWhatsAppLink(customMessage?: string): string | null {
  const digits = BUSINESS_CONFIG.whatsappNumber.replace(/[^\d]/g, '');
  if (!digits) return null;
  const text = encodeURIComponent(customMessage || BUSINESS_CONFIG.whatsappPrefill);
  return `https://wa.me/${digits}?text=${text}`;
}

export function getDirectionsLink(): string | null {
  if (BUSINESS_CONFIG.googleMapsUrl.trim()) {
    return BUSINESS_CONFIG.googleMapsUrl.trim();
  }
  return null;
}

export function getPhoneLink(): string | null {
  const cleaned = BUSINESS_CONFIG.phone.replace(/[^\d+]/g, '');
  if (!cleaned) return null;
  return `tel:${cleaned}`;
}
