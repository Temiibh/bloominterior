import { Project, ServicePackage, MaterialSwatch, RoomVisualizerOption, Review } from './types';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'velvet-penthouse',
    title: 'The Ikoyi Waterfront Penthouse',
    category: 'residential',
    categoryLabel: 'Residential • Ikoyi, Lagos',
    location: 'Ikoyi, Lagos',
    size: '4,800 sq. ft.',
    timeline: '14 Weeks',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    description: 'A comprehensive interior architectural redesign of a waterfront penthouse overlooking Lagos Lagoon. We integrated honed travertine, micro-cement walls, tropical teak accents, and acoustic wall panels to create a serene sanctuary.',
    materials: ['Italian Hone Travertine', 'Custom Smoked Teak Joinery', 'Venetian Plaster', 'Brushed Antique Brass'],
    testimonial: 'Bloom created an executive residence that feels like a calm exhale away from the city rhythm.',
    author: 'Dr. B. Vance',
    featured: true
  },
  {
    id: 'aura-atelier',
    title: 'Aura Luxury Fashion Atelier',
    category: 'commercial',
    categoryLabel: 'Commercial • Victoria Island, Lagos',
    location: 'Victoria Island, Lagos',
    size: '3,200 sq. ft.',
    timeline: '10 Weeks',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80',
    description: 'A flagship retail boutique designed for luxury couture collectors. Features sculptural display pedestals, recessed warm LED lighting channels, and acoustic linen wall drapes.',
    materials: ['Soft Terracotta Stucco', 'Custom Fluted Marble', 'Brushed Bronze', 'Linen Wall Panels'],
    testimonial: 'Client footfall and press coverage surged instantly following our grand opening in VI.',
    author: 'C. Okonkwo',
    featured: true
  },
  {
    id: 'solstice-villa',
    title: 'Banana Island Private Estate',
    category: 'residential',
    categoryLabel: 'Residential • Banana Island, Lagos',
    location: 'Banana Island, Lagos',
    size: '7,500 sq. ft.',
    timeline: '20 Weeks',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
    description: 'An organic tropical modern mansion designed with expansive floor-to-ceiling glass, floating teak cabinetry, and indoor-outdoor stone flooring for seamless entertaining.',
    materials: ['Nigerian Hardwood Teak', 'Local Sandstone', 'Warm Terracotta', 'Bleached Oak'],
    testimonial: 'The interplay of natural sunlight and raw stone textures exceeded our highest architectural expectations.',
    author: 'Chief A. Bello',
    featured: true
  },
  {
    id: 'maison-ochre',
    title: 'Ochre Fine Dining & Lounge',
    category: 'commercial',
    categoryLabel: 'Commercial • Victoria Island, Lagos',
    location: 'Victoria Island, Lagos',
    size: '3,500 sq. ft.',
    timeline: '12 Weeks',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    description: 'A contemporary fine-dining venue combining moody wine cellars with a bright, sculptural main dining floor framed by custom ochre leather banquettes.',
    materials: ['Ochre Saddle Leather', 'Charcoal Granite', 'Acoustic Burl Walnut', 'Hand-blown Glass'],
    testimonial: 'An extraordinary dining atmosphere. Bloom created a space that elevates our culinary experience.',
    author: 'Chef Antoine',
    featured: true
  },
  {
    id: 'kanso-bath-suite',
    title: 'Maitama Executive Bath Suite',
    category: 'residential',
    categoryLabel: 'Residential • Maitama, Abuja',
    location: 'Maitama, Abuja',
    size: '1,100 sq. ft.',
    timeline: '6 Weeks',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
    description: 'A serene spa bath inspired by wabi-sabi principles, featuring a monolithic stone soak tub and hand-chiseled granite basin.',
    materials: ['Solid Teak Wood', 'Chiseled Granite', 'Frosted Fluted Glass', 'Muted Micro-cement'],
    testimonial: 'Daily relaxation rituals feel sacred in this space. Pure architectural clarity.',
    author: 'T. Adebayo'
  },
  {
    id: 'elysian-headquarters',
    title: 'Eko Atlantic Executive Tower',
    category: 'commercial',
    categoryLabel: 'Commercial • Eko Atlantic, Lagos',
    location: 'Eko Atlantic, Lagos',
    size: '5,500 sq. ft.',
    timeline: '16 Weeks',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    description: 'Private wealth investment headquarters balancing acoustic privacy with open, light-filled collaborative lounge suites and monolithic marble reception counters.',
    materials: ['Walnut Paneling', 'Calacatta Viola Marble', 'Acoustic Wool Felt', 'Antique Brass Trim'],
    testimonial: 'Our international partners are immediately impressed by the quiet luxury of our Eko Atlantic offices.',
    author: 'H. Danjuma'
  }
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'concept-spatial',
    number: '01',
    stage: 'Concept Phase',
    title: 'Concept & Spatial Planning',
    description: 'Ideal for clients seeking structural clarity, initial layout redesigns, and material direction.',
    deliverables: [
      '2D CAD Floor Plans & Space Flow Mapping',
      'Custom Material & Color Palette Board',
      '3D Photorealistic Conceptual Renderings',
      'Architectural Lighting & Fixture Specifications'
    ],
    timeline: '3 to 5 Weeks'
  },
  {
    id: 'turnkey-interior',
    number: '02',
    stage: 'End-to-End',
    title: 'Turnkey Interior Design',
    description: 'Full white-glove service covering architecture, custom millwork, procurement, and site management.',
    deliverables: [
      'Everything in Spatial Planning & Concept',
      'Full Procurement & General Contractor Management',
      'Bespoke Custom Furniture & Custom Joinery Fabrication',
      'On-Site White Glove Styling & Grand Reveal'
    ],
    timeline: '8 to 16 Weeks',
    featured: true
  },
  {
    id: 'brand-architecture',
    number: '03',
    stage: 'Commercial',
    title: 'Brand Architecture',
    description: 'Tailored environments engineered for hospitality, retail, boutique offices, and private clubs.',
    deliverables: [
      'Brand Identity & Customer Journey Spatial Mapping',
      'High-Traffic Material & Durability Engineering',
      'Lighting & Acoustic Soundscape Design',
      'Multi-Location Brand Architecture Guidelines'
    ],
    timeline: '12+ Weeks'
  }
];

export const MATERIAL_SWATCHES: MaterialSwatch[] = [
  {
    id: 'blush',
    title: '01. Organic Warmth & Travertine',
    subtitle: 'Warm Earth & Tactile Plaster',
    description: 'Terracotta Venetian plaster, honed travertine stone, Nigerian teak wood, and matte antique brass accents.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    colors: ['#FDF8F5', '#D4A373', '#E8E3DC', '#B88452'],
    paletteItems: [
      { name: 'Honed Travertine Stone', type: 'Primary Surface' },
      { name: 'Terracotta Venetian Stucco', type: 'Wall Finish' },
      { name: 'Brushed Satin Brass', type: 'Hardware' },
      { name: 'Bleached Nigerian Teak', type: 'Custom Joinery' }
    ]
  },
  {
    id: 'monochrome',
    title: '02. Smoked Oak & Charcoal Granite',
    subtitle: 'Contemporary Architectural Depth',
    description: 'Smoked hardwood, blackened architectural steel, textured acoustic linen, and honed dark granite.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    colors: ['#2D2C2A', '#6B6A67', '#F7F4EF', '#1E1D1B'],
    paletteItems: [
      { name: 'Smoked Hardwood Oak', type: 'Primary Flooring' },
      { name: 'Blackened Granite', type: 'Feature Accent' },
      { name: 'Charcoal Matte Steel', type: 'Framing' },
      { name: 'Heavy Bouclé Linen', type: 'Upholstery' }
    ]
  },
  {
    id: 'botanical',
    title: '03. Olive Leaf & Antiqued Brass',
    subtitle: 'Serene Botanical Sanctuary',
    description: 'Muted sage plaster, brushed satin brass, natural teak, and tactile terracotta ceramic elements.',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80',
    colors: ['#4A5D4E', '#D4A373', '#FDF8F5', '#2C3A2E'],
    paletteItems: [
      { name: 'Muted Sage Venetian Plaster', type: 'Wall Finish' },
      { name: 'Reclaimed Teak Wood', type: 'Millwork' },
      { name: 'Antiqued Brass', type: 'Fixtures' },
      { name: 'Handmade Terracotta Tiles', type: 'Flooring' }
    ]
  }
];

export const ROOM_VISUALIZER_OPTIONS: RoomVisualizerOption[] = [
  {
    id: 'penthouse-living',
    name: 'Ikoyi Penthouse Lounge',
    category: 'Living Room',
    styleName: 'Warm Minimalist',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    description: 'Expansive double-height living room with curved velvet seating, floating plaster fireplace, and natural light channels.',
    keyFeatures: ['Double-Height Windows', 'Curved Velvet Sofa', 'Integrated Warm LED Trails', 'Lagos Lagoon Views'],
    recommendedMaterials: ['Travertine Stone', 'Bouclé Fabric', 'Smoked Teak', 'Brushed Brass'],
    lightingMood: 'Warm Ambient (2700K)',
    accentColor: '#D4A373'
  },
  {
    id: 'japandi-bedroom',
    name: 'Maitama Organic Master Suite',
    category: 'Master Suite',
    styleName: 'Japandi Organic',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    description: 'Low-profile solid teak platform bed framed by tactile slatted wood screens and soft linen drop pendants.',
    keyFeatures: ['Platform Teak Frame', 'Slatted Wall Screens', 'Embedded Nightstands', 'Linen Diffuser Lights'],
    recommendedMaterials: ['Nigerian Teak', 'Natural Linen', 'Clay Plaster', 'Bronze Fittings'],
    lightingMood: 'Soft Sunset Diffused',
    accentColor: '#B88452'
  },
  {
    id: 'retail-atelier',
    name: 'Victoria Island Fashion Salon',
    category: 'Commercial Retail',
    styleName: 'Sculptural Modernism',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80',
    description: 'Bespoke fashion atelier with travertine pedestals, terracotta archways, and warm ceiling drop domes.',
    keyFeatures: ['Monolithic Pedestals', 'Curved Archways', 'Private Fitting Lounges', 'Acoustic Wall Panels'],
    recommendedMaterials: ['Terracotta Stucco', 'Honed Marble', 'Satin Brass', 'Alabaster Stone'],
    lightingMood: 'Gallery Precision Accent Light',
    accentColor: '#E8E3DC'
  },
  {
    id: 'coastal-villa',
    name: 'Banana Island Ocean Terrace',
    category: 'Indoor-Outdoor Living',
    styleName: 'Coastal Organic',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80',
    description: 'Seamless indoor-outdoor entertaining terrace with teak pergola, outdoor stone hearth, and motorized glass walls.',
    keyFeatures: ['Floor-to-Ceiling Sliding Glass', 'Teak Pergola', 'Sunken Stone Lounge', 'Custom Water Feature'],
    recommendedMaterials: ['Sandstone', 'Indonesian Teak', 'Weathered Copper', 'Linen Cushioning'],
    lightingMood: 'Golden Hour Sunlight',
    accentColor: '#4A5D4E'
  }
];

export const REVIEWS_DATA: Review[] = [
  {
    id: '1',
    quote: 'Bloom transformed our Ikoyi penthouse into a peaceful sanctuary. The custom woodwork and lighting flow seamlessly. It feels like living inside a modern architectural work of art.',
    author: 'Dr. & Mrs. Babatunde Vance',
    role: 'Residential Clients',
    location: 'Ikoyi, Lagos',
    rating: 5
  },
  {
    id: '2',
    quote: 'The team captured our brand ethos flawlessly. Our Victoria Island atelier has seen an immediate increase in client engagement since opening. World-class architectural execution.',
    author: 'Chidi Okonkwo',
    role: 'Founder, Aura Fine Jewelry',
    location: 'Victoria Island, Lagos',
    rating: 5
  },
  {
    id: '3',
    quote: 'From our initial consultation to final delivery, Bloom managed the entire project with utter professionalism and elegance. Truly top-tier interior design in Nigeria.',
    author: 'Chief Amina Bello',
    role: 'Residential Client',
    location: 'Banana Island, Lagos',
    rating: 5
  }
];

