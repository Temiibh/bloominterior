export interface Project {
  id: string;
  title: string;
  category: 'residential' | 'commercial';
  categoryLabel: string;
  location: string;
  size: string;
  timeline: string;
  image: string;
  description: string;
  materials: string[];
  testimonial: string;
  author: string;
  featured?: boolean;
}

export interface ServicePackage {
  id: string;
  number: string;
  stage: string;
  title: string;
  description: string;
  deliverables: string[];
  timeline: string;
  featured?: boolean;
}

export interface MaterialSwatch {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  colors: string[];
  paletteItems: { name: string; type: string }[];
}

export interface RoomVisualizerOption {
  id: string;
  name: string;
  category: string;
  styleName: string;
  image: string;
  description: string;
  keyFeatures: string[];
  recommendedMaterials: string[];
  lightingMood: string;
  accentColor: string;
}

export interface ConsultationBooking {
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  clientLocation: string;
  contactMethod: 'email' | 'phone' | 'whatsapp';
  propertyType: string;
  budget: string;
  timeline: string;
  styles: string[];
  files: File[];
  bookingDate: string;
  timeSlot: string;
  medium: 'Virtual Video Session' | 'Studio Meeting (NYC)';
  notes: string;
}

export interface Review {
  id: string;
  quote: string;
  author: string;
  role: string;
  location: string;
  rating: number;
}
