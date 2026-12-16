import imgCalacattaKitchen from '../assets/images/hero_calacatta_kitchen_1797437457844.jpg';
import imgNeroBath from '../assets/images/hero_nero_marquina_bath_1797437458754.jpg';
import imgTajQuartzite from '../assets/images/hero_taj_mahal_quartzite_1797437457861.jpg';
import imgSlabGallery from '../assets/images/hero_stone_slab_gallery_1797437460963.jpg';
import imgGraniteDetail from '../assets/images/stone_granite_detail_1797437457688.jpg';
import imgPorcelainMonolith from '../assets/images/stone_porcelain_monolith_1797437461828.jpg';

export type PageView = 'home' | 'materials' | 'gallery' | 'services' | 'about' | 'contact';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  headline: string;
  description: string;
  image: string;
  alt: string;
  locationLabel: string;
  objectPosition?: string;
}

export interface MaterialItem {
  id: string;
  name: string;
  shortDesc: string;
  fullDesc: string;
  origin: string;
  finishes: string[];
  thickness: string;
  applications: string[];
  image: string;
  alt: string;
  objectPosition?: string;
  cardVariant: 'title-top' | 'overlay-bottom' | 'overlay-top';
}

export interface CollectionPanel {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  originNote: string;
  image: string;
  alt: string;
  objectPosition?: string;
}

export interface FeaturedProject {
  id: string;
  title: string;
  metadataLine: string;
  stoneSpec: string;
  summary: string;
  image: string;
  alt: string;
  objectPosition?: string;
  edgeProfile: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  projectContext: string;
}

export const getPublicAssetUrl = (assetPath: string): string => {
  const winBase =
    typeof window !== 'undefined'
      ? (window as unknown as { __DL_ASSET_BASE__?: string }).__DL_ASSET_BASE__
      : undefined;
  const base = winBase || import.meta.env.BASE_URL;
  return `${base}${assetPath.replace(/^\/+/, '')}`;
};

export const SUPPLIED_LOGO_URL = getPublicAssetUrl(
  'assets/aistudio/imgi_5_677576668031_454df8ad.webp'
);

export const IMG_CALACATTA_KITCHEN = imgCalacattaKitchen;
export const IMG_NERO_BATH = imgNeroBath;
export const IMG_TAJ_QUARTZITE = imgTajQuartzite;
export const IMG_SLAB_GALLERY = imgSlabGallery;
export const IMG_GRANITE_DETAIL = imgGraniteDetail;
export const IMG_PORCELAIN_MONOLITH = imgPorcelainMonolith;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'calacatta-gold',
    eyebrow: 'Calacatta Gold Marble',
    headline: 'Where Stone Becomes Art',
    description:
      'Monumental bookmatched waterfall islands fabricated to millimeter architectural tolerances.',
    image: IMG_CALACATTA_KITCHEN,
    alt: 'Monumental Calacatta Gold marble waterfall kitchen island with smoked oak cabinetry and warm brass pendants',
    locationLabel: 'Calacatta Gold · Mitered Waterfall Island',
    objectPosition: 'center center',
  },
  {
    id: 'nero-marquina',
    eyebrow: 'Nero Marquina & Calacatta',
    headline: 'Sculpted for Quiet Sanctuary',
    description:
      'Monolithic floating vanities and full-height stone walls curated for bespoke residential baths.',
    image: IMG_NERO_BATH,
    alt: 'Luxury spa bathroom with Nero Marquina black marble walls and floating Calacatta marble double vanity',
    locationLabel: 'Nero Marquina · Floating Double Vanity',
    objectPosition: 'center center',
  },
  {
    id: 'taj-mahal-quartzite',
    eyebrow: 'Honed Taj Mahal Quartzite',
    headline: 'Timeless Warmth in Natural Quartzite',
    description:
      'Organic movement and enduring hardness, tailored with soft bullnose edges and integrated basins.',
    image: IMG_TAJ_QUARTZITE,
    alt: 'Warm-lit contemporary kitchen featuring honed Taj Mahal quartzite island with walnut cabinetry',
    locationLabel: 'Taj Mahal Quartzite · Honed Finish',
    objectPosition: 'center center',
  },
  {
    id: 'private-slab-gallery',
    eyebrow: 'Private Slab Curation',
    headline: 'Select Every Vein in Person',
    description:
      'Walk our illuminated slab gallery alongside master stone specialists to reserve your exact block.',
    image: IMG_SLAB_GALLERY,
    alt: 'Illuminated luxury stone gallery hall displaying tall bookmatched marble, quartzite, and onyx slabs',
    locationLabel: 'Atelier Slab Gallery · 380+ Curated Blocks',
    objectPosition: 'center center',
  },
];

export const MATERIALS_SHOWCASE: MaterialItem[] = [
  {
    id: 'granite',
    name: 'Granite',
    shortDesc:
      'Dense volcanic stone prized for deep crystalline character and effortless heat resistance.',
    fullDesc:
      'Sourced from select quarries in Brazil, India, and Italy, our architectural granites pair dramatic mineral depth with resilience for high-traffic chef kitchens and outdoor pavilions.',
    origin: 'Brazil · Italy · India',
    finishes: ['Honed', 'Leathered', 'Polished'],
    thickness: '3 cm · Mitered 6 cm profiles',
    applications: ['Chef Kitchens', 'Outdoor Culinary Bars', 'Fireplace Hearths'],
    image: IMG_GRANITE_DETAIL,
    alt: 'Close-up of mitered black and gold veined granite countertop edge in warm lighting',
    objectPosition: 'center center',
    cardVariant: 'title-top',
  },
  {
    id: 'marble',
    name: 'Marble',
    shortDesc:
      'Luminous Italian slabs defined by sweeping gold and charcoal veining with gallery presence.',
    fullDesc:
      'Hand-selected Calacatta, Statuario, and Nero Marquina blocks cut sequentially for seamless bookmatching across islands, full-height backsplashes, and sculptural vanities.',
    origin: 'Carrara & Pietrasanta, Italy',
    finishes: ['Honed', 'Polished', 'Velvet Matte'],
    thickness: '2 cm · 3 cm · Bookmatched pairs',
    applications: ['Statement Islands', 'Spa Bathrooms', 'Custom Vanities'],
    image: IMG_CALACATTA_KITCHEN,
    alt: 'Calacatta Gold marble waterfall island with rich grey and amber veining',
    objectPosition: 'left center',
    cardVariant: 'overlay-bottom',
  },
  {
    id: 'quartz',
    name: 'Quartz',
    shortDesc:
      'Engineered architectural surfaces offering non-porous precision and serene tonal continuity.',
    fullDesc:
      'Zero-maintenance engineered stone crafted with fine mineral pigments for crisp architectural lines, uniform color calibration, and effortless everyday durability.',
    origin: 'European & North American Lines',
    finishes: ['Polished', 'Satin Matte'],
    thickness: '2 cm · 3 cm Jumbo Slabs',
    applications: ['Minimalist Kitchens', 'Butler Pantries', 'Commercial Suites'],
    image: IMG_NERO_BATH,
    alt: 'Sleek engineered marble-look quartz double vanity paired with dark stone wall cladding',
    objectPosition: 'right center',
    cardVariant: 'title-top',
  },
  {
    id: 'quartzite',
    name: 'Quartzite',
    shortDesc:
      'Natural metamorphic stone combining marble-like fluidity with superior scratch resistance.',
    fullDesc:
      'Ideal for homeowners who love the organic motion of marble but require the hardness of granite. Taj Mahal, Sea Pearl, and Cristallo slabs curated for heirloom kitchens.',
    origin: 'Minas Gerais & Ceará, Brazil',
    finishes: ['Honed', 'Leathered', 'Polished'],
    thickness: '3 cm · Mitered Waterfall',
    applications: ['Waterfall Islands', 'Full-Height Backsplashes', 'Bar Tops'],
    image: IMG_TAJ_QUARTZITE,
    alt: 'Honed Taj Mahal quartzite kitchen island with warm walnut cabinetry',
    objectPosition: 'center center',
    cardVariant: 'overlay-top',
  },
  {
    id: 'porcelain',
    name: 'Porcelain',
    shortDesc:
      'Ultra-compact large-format sintered slabs engineered for seamless indoor-outdoor architecture.',
    fullDesc:
      'Fired at extreme temperatures for UV stability, thermal shock resistance, and razor-thin mitered profiles across kitchen facades, wall cladding, and custom wet rooms.',
    origin: 'Sassuolo, Italy · Spain',
    finishes: ['Silk Matte', 'Natural Slate', 'Bookmatched'],
    thickness: '12 mm · 20 mm Large Format',
    applications: ['Integrated Sinks', 'Wall Cladding', 'Outdoor Kitchens'],
    image: IMG_PORCELAIN_MONOLITH,
    alt: 'Sculptural vertical stone and porcelain monolithic vanity with warm backlit mirror',
    objectPosition: 'center 35%',
    cardVariant: 'overlay-bottom',
  },
  {
    id: 'custom-work',
    name: 'Custom Work',
    shortDesc:
      'Bespoke mitered monolithic sinks, fluted stone aprons, fireplace surrounds, and architectural plinths.',
    fullDesc:
      'Our master fabricators translate architectural drawings into sculptural reality—seamless mitered aprons, curved bullnose edges, backlit onyx bars, and integrated drainboards.',
    origin: 'In-House CNC & Hand Finishing',
    finishes: ['Fluted', 'Chiseled', 'Mitered Waterfall'],
    thickness: 'Bespoke Architectural Profiles',
    applications: ['Curved Islands', 'Sculptural Basins', 'Fireplace Monoliths'],
    image: IMG_SLAB_GALLERY,
    alt: 'Curated illuminated gallery of rare custom-cut architectural stone slabs',
    objectPosition: 'center center',
    cardVariant: 'overlay-top',
  },
];

export const STONE_COLLECTION_PANELS: CollectionPanel[] = [
  {
    id: 'col-marble',
    index: '01',
    name: 'Marble',
    subtitle: 'Calacatta · Statuario · Nero Marquina',
    originNote: 'Italian Quarry Blocks',
    image: IMG_CALACATTA_KITCHEN,
    alt: 'Calacatta marble waterfall island panel',
    objectPosition: '35% center',
  },
  {
    id: 'col-granite',
    index: '02',
    name: 'Granite',
    subtitle: 'Titanium Gold · Black Mist · Via Lactea',
    originNote: 'Honed & Leathered',
    image: IMG_GRANITE_DETAIL,
    alt: 'Black and gold veined granite mitered edge panel',
    objectPosition: 'center center',
  },
  {
    id: 'col-onyx',
    index: '03',
    name: 'Onyx',
    subtitle: 'Honey Vein · Bianco · Backlit Feature Slabs',
    originNote: 'Translucent Gallery Slabs',
    image: IMG_SLAB_GALLERY,
    alt: 'Backlit honey onyx slab inside stone gallery',
    objectPosition: '12% center',
  },
  {
    id: 'col-travertine',
    index: '04',
    name: 'Travertine',
    subtitle: 'Roman Vein-Cut · Silver · Raw Chiseled',
    originNote: 'Architectural Monoliths',
    image: IMG_PORCELAIN_MONOLITH,
    alt: 'Sculptural Roman travertine bathroom vanity monolith',
    objectPosition: 'center 60%',
  },
  {
    id: 'col-quartzite',
    index: '05',
    name: 'Quartzite',
    subtitle: 'Taj Mahal · Cristallo · Blue Roma',
    originNote: 'High-Hardness Natural Stone',
    image: IMG_TAJ_QUARTZITE,
    alt: 'Taj Mahal quartzite curved island panel',
    objectPosition: 'center center',
  },
  {
    id: 'col-custom',
    index: '06',
    name: 'Custom Work',
    subtitle: 'Bookmatched Walls · Integrated Basins · Hearths',
    originNote: 'Precision 5-Axis CNC',
    image: IMG_NERO_BATH,
    alt: 'Custom architectural stone wall and monolithic vanity',
    objectPosition: '65% center',
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'proj-contrast-island',
    title: 'A Study in Warm Minimalism',
    metadataLine: 'Private Residence / 1,850 Sq Ft / Taj Mahal Quartzite',
    stoneSpec: 'Honed Taj Mahal Quartzite · Soft Bullnose Profile',
    summary:
      'A sweeping 11-foot curved quartzite island anchored against quarter-sawn walnut millwork with an integrated stone prep sink.',
    image: IMG_TAJ_QUARTZITE,
    alt: 'Private residence kitchen with honed Taj Mahal quartzite island and walnut cabinetry',
    objectPosition: 'center center',
    edgeProfile: '40 mm Full Bullnose',
  },
  {
    id: 'proj-calacatta-penthouse',
    title: 'Gallery Kitchen in Calacatta Gold',
    metadataLine: 'Penthouse Suite / 2,400 Sq Ft / Bookmatched Marble',
    stoneSpec: 'Calacatta Gold Marble · 60 mm Mitered Waterfall',
    summary:
      'Continuous vein flow wraps cleanly across the island deck and vertical waterfall legs, balanced by smoked oak cabinetry and hand-patinated brass.',
    image: IMG_CALACATTA_KITCHEN,
    alt: 'Penthouse kitchen featuring bookmatched Calacatta Gold waterfall marble island',
    objectPosition: 'center center',
    edgeProfile: '60 mm Mitered Waterfall',
  },
  {
    id: 'proj-nero-sanctuary',
    title: 'Nocturne Sanctuary Bath',
    metadataLine: 'Architectural Villa / 620 Sq Ft / Nero Marquina & Calacatta',
    stoneSpec: 'Nero Marquina Cladding · Floating Calacatta Basin',
    summary:
      'Floor-to-ceiling Spanish black marble slabs frame a monolithic floating white marble double vanity illuminated by recessed warm cove lighting.',
    image: IMG_NERO_BATH,
    alt: 'Luxury bathroom featuring Nero Marquina black marble walls and floating double vanity',
    objectPosition: 'center center',
    edgeProfile: 'Mitered Apron & Undermount',
  },
  {
    id: 'proj-titanium-chef',
    title: 'Titanium Gold Culinary Atelier',
    metadataLine: 'Estate Kitchen / 1,420 Sq Ft / Leathered Titanium Granite',
    stoneSpec: 'Leathered Titanium Gold Granite · Micro-Bevel Edge',
    summary:
      'Deep obsidian stone threaded with warm amber quartz veins, finished in a tactile leathered sheen for effortless daily entertaining.',
    image: IMG_GRANITE_DETAIL,
    alt: 'Mitered black and gold titanium granite countertop detail',
    objectPosition: 'center center',
    edgeProfile: 'Mitered Chamfer Edge',
  },
];

export const CURVED_GALLERY_ITEMS = [
  {
    id: 'cg-1',
    title: 'Calacatta Waterfall Kitchen',
    material: 'Calacatta Gold Marble',
    image: IMG_CALACATTA_KITCHEN,
    alt: 'Calacatta Gold marble waterfall kitchen island',
    objectPosition: 'center center',
  },
  {
    id: 'cg-2',
    title: 'Travertine Monolith Bath',
    material: 'Vein-Cut Travertine',
    image: IMG_PORCELAIN_MONOLITH,
    alt: 'Architectural travertine stone sink vanity',
    objectPosition: 'center 45%',
  },
  {
    id: 'cg-3',
    title: 'Taj Mahal Bullnose Island',
    material: 'Honed Quartzite',
    image: IMG_TAJ_QUARTZITE,
    alt: 'Honed Taj Mahal quartzite kitchen island',
    objectPosition: 'center center',
  },
  {
    id: 'cg-4',
    title: 'Nero Marquina Spa Suite',
    material: 'Nero Marquina Marble',
    image: IMG_NERO_BATH,
    alt: 'Nero Marquina marble spa bathroom',
    objectPosition: 'center center',
  },
  {
    id: 'cg-5',
    title: 'Titanium Gold Mitered Bar',
    material: 'Leathered Granite',
    image: IMG_GRANITE_DETAIL,
    alt: 'Mitered black and gold granite countertop edge',
    objectPosition: 'center center',
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    number: '01',
    title: 'Design & Slab Curation',
    subtitle: 'Architectural Consultation',
    description:
      'Collaborate directly with our stone specialists to pair slab movement, finish, and edge geometry with your cabinetry, lighting, and millwork.',
    deliverables: [
      'Private gallery slab walk-throughs',
      'Digital vein-layout & bookmatch previews',
      'Edge profile & finish specification',
    ],
  },
  {
    number: '02',
    title: 'Precision Fabrication',
    subtitle: 'Laser Template & 5-Axis CNC',
    description:
      'Digital laser measurement captures every wall contour to 0.5 mm accuracy before 5-axis CNC waterjet cutting and hand-honed miter detailing.',
    deliverables: [
      'Sub-millimeter Proliner digital templating',
      'Bookmatched waterfall miter joinery',
      'Hand-finished honed, polished, or leathered surfaces',
    ],
  },
  {
    number: '03',
    title: 'Master Installation',
    subtitle: 'White-Glove Placement',
    description:
      'Our dedicated in-house craftsmen transport, level, color-match seam epoxies, and seal every slab with museum-grade care for your residence.',
    deliverables: [
      'Color-tinted nearly invisible epoxy seams',
      'Faucet, cooktop & undermount sink cutouts',
      'Penetrating stone sealer & care briefing',
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Consultation',
    duration: 'Day 1',
    description:
      'Review architectural plans, cabinet elevations, and project timeline with a dedicated stone advisor.',
  },
  {
    number: '02',
    title: 'Slab Selection',
    duration: 'Days 2–4',
    description:
      'Hand-tag your exact natural or sintered slabs in our showroom and approve vein placement.',
  },
  {
    number: '03',
    title: 'Digital Template',
    duration: 'Day 5',
    description:
      'Laser site survey maps walls, appliances, and plumbing centers after base cabinets are anchored.',
  },
  {
    number: '04',
    title: 'CNC Fabrication',
    duration: 'Days 6–11',
    description:
      'Precision waterjet cutting, seamless miter bonding, and artisan edge profiling in our shop.',
  },
  {
    number: '05',
    title: 'Installation',
    duration: 'Day 12',
    description:
      'White-glove delivery, leveling, color-matched seaming, and penetrating sealer application.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    quote:
      'DL Countertops treated our Calacatta island like a sculpture. Every vein across the 11-foot waterfall miter aligned seamlessly on the first install day.',
    author: 'Elena & Marcus Vance',
    role: 'Homeowners',
    projectContext: 'Calacatta Gold Kitchen Island · Summit Residence',
  },
  {
    id: 'test-2',
    quote:
      'As an interior architecture studio, tolerances matter. Their laser templating and leathered Taj Mahal finishes elevated the entire residence.',
    author: 'Julian Mercer, AIA',
    role: 'Principal Architect · Mercer Atelier',
    projectContext: 'Multi-Room Quartzite & Travertine Package',
  },
  {
    id: 'test-3',
    quote:
      'Walking their slab gallery made all the difference. From selecting the Nero Marquina blocks to final sealing, the experience felt effortless.',
    author: 'Sophia Castellano',
    role: 'Interior Designer · Atelier Castellano',
    projectContext: 'Nero Marquina Spa Bath & Butler Pantry',
  },
];

export const DESIGN_SYSTEM_DELIVERABLES = {
  colors: [
    { name: 'Obsidian Black', hex: '#0B0B0B', role: 'Primary dark sections & hero canvas' },
    { name: 'Deep Charcoal', hex: '#121212', role: 'Secondary dark surface & headline ink' },
    { name: 'Metallic Gold', hex: '#C9A24B', role: 'Eyebrows, hairlines, icons & active indicators' },
    { name: 'Gold Gradient', hex: '#E6C77A → #8A6A1F', role: 'Primary pill CTAs & metallic rules' },
    { name: 'Warm Marble Ivory', hex: '#F8F6F2', role: 'Alternating light architectural sections' },
    { name: 'Soft Stone Grey', hex: '#E9E6E1', role: 'Hairline dividers & muted surfaces' },
  ],
  typography: [
    { role: 'Display Serif', family: 'Cormorant Garamond (500–700)', usage: 'Hero titles, section headings, editorial quotes' },
    { role: 'Geometric Sans', family: 'Jost (300–500)', usage: 'Navigation, body copy, specs, form controls' },
    { role: 'Script Accent', family: 'Allura (400)', usage: 'Strictly "Design • Fabricate • Install" tagline' },
  ],
  recommendedImages: [
    { section: 'Hero Slideshow (4–5 slides)', dimensions: '1920 × 1080 px (16:9 WebP)', subject: 'Wide architectural kitchens, waterfall marble islands, luxury baths, slab gallery' },
    { section: 'Intro Split Images (2 frames)', dimensions: '900 × 1200 px (3:4 WebP)', subject: 'Macro stone edge craftsmanship + vertical architectural vanity detail' },
    { section: 'Material Grid Cards (6 items)', dimensions: '1000 × 800 px & 800 × 1060 px', subject: 'Natural stone slabs and installed rooms matching Granite, Marble, Quartz, Quartzite, Porcelain' },
    { section: 'Collection Vertical Panels (6 panels)', dimensions: '720 × 1200 px (3:5 WebP)', subject: 'High-contrast vertical veining crops of Marble, Granite, Onyx, Travertine, Quartzite' },
    { section: 'Study in Contrast Carousel', dimensions: '1400 × 900 px (16:10 WebP)', subject: 'Warm-lit full residence installations with natural side light' },
    { section: 'Curved Panoramic Strip', dimensions: '800 × 1000 px (4:5 WebP)', subject: 'Curated kitchens and baths color-graded to warm architectural tones' },
  ],
  innerPages: [
    { page: 'About Studio', purpose: 'Founding story, 5-axis CNC workshop tour, master fabricator profiles, and quarry partnerships.' },
    { page: 'Materials Library', purpose: 'Filterable live slab catalog (Granite, Marble, Quartz, Quartzite, Porcelain, Onyx) with finish & thickness specs.' },
    { page: 'Project Gallery', purpose: 'Architectural portfolio filtered by space (Kitchens, Baths, Bars, Commercial) with lightbox case studies.' },
    { page: 'Services & Process', purpose: 'Detailed specifications for Proliner digital templating, edge profile guide, and trade/architect program.' },
    { page: 'Contact & Consultation', purpose: 'Private showroom booking, architectural blueprint upload inquiry, and direct studio directions.' },
  ],
};
