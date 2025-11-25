export interface ImageOption {
  id: string;
  src: string;
  alt: string;
  description: string;
  category: 'branding' | 'products' | 'interior' | 'exterior' | 'treatments' | 'staff';
}

// All available clinic photos
export const allClinicImages: ImageOption[] = [
  {
    id: 'img-001',
    src: '/clinic-photos/IMG-20251030-WA0001.jpg',
    alt: 'Pure Aura Clinic Neon Sign',
    description: 'Iconic pink neon "PURE AURA CLINIC" sign',
    category: 'branding'
  },
  {
    id: 'img-002',
    src: '/clinic-photos/IMG-20251030-WA0002.jpg',
    alt: 'Skincare Products Display',
    description: 'Professional skincare products showcase',
    category: 'products'
  },
  {
    id: 'img-003',
    src: '/clinic-photos/IMG-20251030-WA0003.jpg',
    alt: 'Pure Aura Clinic Logo',
    description: 'Clean Pure Aura Clinic branding',
    category: 'branding'
  },
  {
    id: 'img-004',
    src: '/clinic-photos/IMG-20251030-WA0004.jpg',
    alt: 'Luxury Clinic Interior',
    description: 'Elegant pink velvet seating area with flowers',
    category: 'interior'
  },
  {
    id: 'img-005',
    src: '/clinic-photos/IMG-20251030-WA0005.jpg',
    alt: 'Product Wall Display',
    description: 'Organized skincare product wall display',
    category: 'products'
  },
  {
    id: 'img-006',
    src: '/clinic-photos/IMG-20251030-WA0006.jpg',
    alt: 'Pure Aura Clinic Interior 2',
    description: 'Additional interior view',
    category: 'interior'
  },
  {
    id: 'img-007',
    src: '/clinic-photos/IMG-20251030-WA0007.jpg',
    alt: 'Pure Aura Clinic Interior 3',
    description: 'Modern clinic interior setup',
    category: 'interior'
  },
  {
    id: 'img-008',
    src: '/clinic-photos/IMG-20251030-WA0008.jpg',
    alt: 'Pure Aura Clinic Space 4',
    description: 'Professional clinic environment',
    category: 'interior'
  },
  {
    id: 'img-009',
    src: '/clinic-photos/IMG-20251030-WA0009.jpg',
    alt: 'Pure Aura Clinic Setup 5',
    description: 'Clean and modern clinic setup',
    category: 'interior'
  },
  {
    id: 'img-010',
    src: '/clinic-photos/IMG-20251030-WA0010.jpg',
    alt: 'Pure Aura Clinic Area 6',
    description: 'Additional clinic area view',
    category: 'interior'
  },
  {
    id: 'img-011',
    src: '/clinic-photos/IMG-20251030-WA0011.jpg',
    alt: 'Pure Aura Clinic Final View',
    description: 'Complete clinic atmosphere',
    category: 'interior'
  }
];

// Image sets for different website sections
export const imageCategories = {
  // Hero section - branding and exterior shots
  hero: allClinicImages.filter(img => 
    img.category === 'branding' || img.category === 'exterior'
  ),
  
  // About section - interior and atmosphere
  about: allClinicImages.filter(img => 
    img.category === 'interior'
  ),
  
  // Services section - products and treatments
  services: allClinicImages.filter(img => 
    img.category === 'products' || img.category === 'treatments'
  ),
  
  // Gallery - all professional shots
  gallery: allClinicImages.filter(img => 
    img.category === 'interior' || img.category === 'products' || img.category === 'branding'
  ),
  
  // Contact section - exterior and branding
  contact: allClinicImages.filter(img => 
    img.category === 'branding' || img.category === 'exterior'
  )
};

// Default image selections for each section
export const defaultImageSelections = {
  heroMain: 'img-007', // IMG-20251030-WA0007.jpg (fixed hero image 1)
  heroBackground: 'img-004', // IMG-20251030-WA0004.jpg (fixed hero image 2)
  aboutMain: 'img-004', // IMG-20251030-WA0004.jpg (fixed about image)
  servicesBackground: 'img-002', // Products display
  galleryFeatured: 'img-001', // Neon sign
  contactMain: 'img-003', // Clean branding
  footerBackground: 'img-005', // Product wall
};

// Get images for a specific category
export const getImagesForCategory = (category: keyof typeof imageCategories): ImageOption[] => {
  return imageCategories[category] || [];
};

// Get specific image by ID
export const getImageById = (id: string): ImageOption | undefined => {
  return allClinicImages.find(img => img.id === id);
};

// Get random image from category
export const getRandomImageFromCategory = (category: keyof typeof imageCategories): ImageOption => {
  const images = imageCategories[category];
  return images[Math.floor(Math.random() * images.length)];
};