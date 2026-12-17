export type ProjectCategory =
  | 'Kitchens'
  | 'Bathrooms'
  | 'Vanities'
  | 'Home Bars'
  | 'Fireplaces'
  | 'Barbecues';

export interface ProjectPhoto {
  id: string;
  category: ProjectCategory;
  title: string;
  detail: string;
  image: string;
  alt: string;
  objectPosition?: string;
  featuredInOverview?: boolean;
}

export interface HeroCarouselSlide {
  id: string;
  src: string;
  alt: string;
  caption: string;
  categoryTag: string;
  objectPosition?: string;
}

export interface CoreServiceItem {
  id: string;
  title: string;
  description: string;
}

export interface FabricationSpaceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  objectPosition?: string;
  portfolioCategory?: ProjectCategory;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export const getPublicAssetUrl = (assetPath: string): string => {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${assetPath.replace(/^\/+/, '')}`;
};

export const COMPANY_INFO = {
  name: 'DL Countertops LLC',
  eyebrow: 'Countertop Fabrication Experts',
  heroHeadline: 'Quality Countertops in Concord, CA',
  heroSubtext:
    'DL Countertops LLC brings 18 years of industry experience and 24/7 availability to every fabrication and installation project.',
  phoneDisplay: '(925) 207-5796',
  phoneHref: 'tel:+19252075796',
  location: 'Concord, CA',
  serviceArea: 'Contra Costa · Marin · Alameda',
  availabilityLabel: 'Open 24/7 for Inquiries',
  hours: [
    '24/7 Availability for Project Inquiries',
    'Serving Concord, CA & Three Bay Area Counties',
    'Contra Costa · Marin · Alameda',
  ],
  socialLinks: [
    { label: 'Facebook', href: 'https://www.facebook.com/' },
    { label: 'Instagram', href: 'https://www.instagram.com/' },
  ],
  footerSummary:
    'DL Countertops LLC brings 18 years of industry experience to countertop fabrication, installation, demolition, and remnant sales across the Bay Area.',
  newsletterCopy:
    'Stay connected with DL Countertops LLC for company updates, service information, and helpful insights for your countertop projects.',
};

export const QUOTE_HIGHLIGHTS = [
  {
    title: '18 Years Experience',
    description: 'Extensive industry knowledge behind every project.',
  },
  {
    title: 'Quick Response',
    description: 'Timely assistance for your countertop needs.',
  },
  {
    title: '24/7 Availability',
    description: 'Reach us anytime for project inquiries.',
  },
];

export const CORE_SERVICES: CoreServiceItem[] = [
  {
    id: 'fabrication-installation',
    title: 'Fabrication & Installation',
    description:
      "Precision-crafted countertops professionally installed to enhance your space's functionality and appeal.",
  },
  {
    id: 'demolition',
    title: 'Demolition',
    description:
      'Careful removal of existing countertops to prepare your space for improvements.',
  },
  {
    id: 'remnant-sales',
    title: 'Remnant Sales',
    description:
      'Explore available countertop remnants for smaller projects and practical material options.',
  },
];

export const ABOUT_BULLETS = [
  '18 Years of Industry Experience',
  '6 Years Under DL Countertops LLC',
  '24/7 Business Availability',
  'Serving Three Bay Area Counties',
];

export const WHY_CHOOSE_STATS = [
  { value: '18+', label: 'Years of Experience' },
  { value: '6', label: 'Years in Business' },
  { value: '3', label: 'Core Services' },
  { value: '3', label: 'Counties Served' },
];

export const FABRICATION_SPACES: FabricationSpaceItem[] = [
  {
    id: 'space-kitchens',
    title: 'Kitchens & Kitchen Countertops',
    description:
      'Enhance kitchen functionality with professionally fabricated and installed countertop surfaces.',
    image: getPublicAssetUrl('assets/aistudio/677577149031_082a4444.jpg'),
    alt: 'White veined kitchen island and full-height stone backsplash over sage green shaker cabinetry',
    portfolioCategory: 'Kitchens',
  },
  {
    id: 'space-showers',
    title: 'Showers',
    description:
      'Create refined shower spaces with carefully fabricated and professionally installed surfaces.',
    image: getPublicAssetUrl('assets/aistudio/677576824031_b9da5754.jpg'),
    alt: 'Full-height white and grey veined stone slab walk-in shower enclosure',
    portfolioCategory: 'Bathrooms',
  },
  {
    id: 'space-vanities',
    title: 'Bathroom Vanities',
    description:
      'Upgrade bathroom vanities with quality countertop fabrication and precise installation.',
    image: getPublicAssetUrl('assets/aistudio/677577148031_1807b935.jpg'),
    alt: 'White cabinetry fitted with cream and gold veined mitered countertop and stone backsplash',
    objectPosition: 'center 55%',
    portfolioCategory: 'Vanities',
  },
  {
    id: 'space-fireplaces',
    title: 'Fireplaces',
    description:
      'Add elegant finishing touches to fireplaces with professionally fabricated countertop surfaces.',
    image: getPublicAssetUrl('assets/aistudio/677576829031_9d8324c7.jpg'),
    alt: 'Custom stone hearth and natural vein living room bar and fireplace surface',
    objectPosition: 'left top',
  },
  {
    id: 'space-laundry',
    title: 'Laundry Rooms',
    description:
      'Improve laundry room functionality with practical, professionally installed countertop surfaces.',
    image: getPublicAssetUrl('assets/aistudio/677576825031_93c81ebd.jpg'),
    alt: 'Neutral shaker cabinets fitted with clean white veined stone utility countertop',
  },
  {
    id: 'space-bars',
    title: 'Home Bars',
    description:
      'Enhance home bars with attractive countertops designed for everyday entertaining.',
    image: getPublicAssetUrl('assets/aistudio/677576828031_cd66a3c7.jpg'),
    alt: 'Sweeping custom radius matte charcoal home bar peninsula countertop',
    portfolioCategory: 'Home Bars',
  },
  {
    id: 'space-sills',
    title: 'Window Sills',
    description:
      'Complete your windows with professionally fabricated and carefully installed countertop materials.',
    image: getPublicAssetUrl('assets/aistudio/677576823031_d7e763f6.jpg'),
    alt: 'Natural veined stone perimeter counter and window return wrapping below wood trim windows',
    objectPosition: 'left center',
  },
  {
    id: 'space-bbq',
    title: 'Outdoor BBQ Areas',
    description:
      'Create functional outdoor BBQ spaces with professionally fabricated countertop surfaces.',
    image: getPublicAssetUrl('assets/aistudio/677576822031_d622db31.jpg'),
    alt: 'Spacious L-shaped entertaining prep island and natural veined stone countertop',
  },
  {
    id: 'space-firepits',
    title: 'Outdoor Fire Pits',
    description:
      'Enhance outdoor fire pit areas with professionally installed countertop surfaces.',
    image: getPublicAssetUrl('assets/aistudio/677577274031_ca0cc83c.jpg'),
    alt: 'Warm golden veined natural stone fabrication detail suited for outdoor architectural surrounds',
    objectPosition: 'center 60%',
  },
];

export const FABRICATED_MATERIALS = [
  'Granite',
  'Quartz',
  'Marble',
  'Porcelain',
  'Quartzite',
  'Travertine',
];

export const LOGO_URL = getPublicAssetUrl('assets/aistudio/677576668031_5436fae7.jpg');

export const HERO_CAROUSEL_SLIDES: HeroCarouselSlide[] = [
  {
    id: 'slide-waterfall-backlit',
    src: getPublicAssetUrl('assets/aistudio/677576884031_1f198c21.jpg'),
    alt: 'Completed waterfall stone kitchen island and matching full backsplash fabricated by DL Countertops LLC',
    caption: 'Mitered waterfall island & full-height backsplash installation',
    categoryTag: 'Kitchens',
  },
  {
    id: 'slide-sage-shaker',
    src: getPublicAssetUrl('assets/aistudio/677577149031_082a4444.jpg'),
    alt: 'Wide sage-green cabinetry island and full-height veined stone backsplash',
    caption: 'Sage shaker kitchen island & continuous perimeter stone',
    categoryTag: 'Kitchens',
  },
  {
    id: 'slide-teal-waterfall',
    src: getPublicAssetUrl('assets/aistudio/677576770031_518dd1a9.jpg'),
    alt: 'Warm veined waterfall stone peninsula over green shaker cabinetry',
    caption: 'Continuous veined waterfall peninsula & wet area fabrication',
    categoryTag: 'Kitchens',
  },
  {
    id: 'slide-walkin-shower',
    src: getPublicAssetUrl('assets/aistudio/677576824031_b9da5754.jpg'),
    alt: 'Full-slab white and grey veined walk-in shower enclosure with dual vanities',
    caption: 'Floor-to-ceiling slab shower enclosure & matched vanities',
    categoryTag: 'Showers & Baths',
  },
  {
    id: 'slide-blue-island',
    src: getPublicAssetUrl('assets/aistudio/677577211031_234b5ecd.jpg'),
    alt: 'Two-level charcoal and white veined stone center kitchen island',
    caption: 'Custom contrasted waterfall kitchen island & bar seating deck',
    categoryTag: 'Kitchens',
  },
  {
    id: 'slide-curved-bar',
    src: getPublicAssetUrl('assets/aistudio/677576828031_cd66a3c7.jpg'),
    alt: 'Sweeping custom radius matte charcoal home bar countertop',
    caption: 'Precision radius matte dark entertaining bar countertop',
    categoryTag: 'Home Bars',
  },
];

export const SHOP_FABRICATION_IMAGE = {
  src: getPublicAssetUrl('assets/aistudio/677577147031_cab36f81.jpg'),
  alt: 'Wood countertop templates positioned on stone slab inside the DL Countertops LLC fabrication shop',
  caption: 'Custom wood layout templates prepared in our fabrication shop',
};

export const PORTFOLIO_CATEGORIES: {
  id: ProjectCategory;
  label: string;
  summary: string;
}[] = [
  {
    id: 'Kitchens',
    label: 'Kitchens',
    summary: 'Waterfall islands, perimeter counters, and full-height backsplashes.',
  },
  {
    id: 'Bathrooms',
    label: 'Showers & Baths',
    summary: 'Full-slab shower enclosures, recessed niches, built-in benches, and tub decks.',
  },
  {
    id: 'Vanities',
    label: 'Bathroom Vanities',
    summary: 'Single and double vanity tops, undermount sink cutouts, and matching splashes.',
  },
  {
    id: 'Home Bars',
    label: 'Home Bars',
    summary: 'Custom curved, split-level, and waterfall home bar countertops.',
  },
  {
    id: 'Fireplaces',
    label: 'Fireplaces',
    summary: 'Mitered stone fireplace surrounds and fitted hearth slabs.',
  },
  {
    id: 'Barbecues',
    label: 'Outdoor BBQ',
    summary: 'Outdoor L-shaped grill counters, patio islands, and weather-ready stone tops.',
  },
];

export const COMPLETED_PROJECTS: ProjectPhoto[] = [
  // KITCHENS
  {
    id: 'kitchen-waterfall-quartzite',
    category: 'Kitchens',
    title: 'Mitered Waterfall Kitchen Island & Backsplash',
    detail: 'Kitchens · Double-waterfall island & full-height backsplash',
    image: getPublicAssetUrl('assets/aistudio/677576884031_1f198c21.jpg'),
    alt: 'Warm veined waterfall island countertop with walnut cabinetry',
    featuredInOverview: true,
  },
  {
    id: 'kitchen-sage-island',
    category: 'Kitchens',
    title: 'Wide Sage-Cabinetry Island & Range Wall',
    detail: 'Kitchens · Mitered island edge & full-height perimeter stone',
    image: getPublicAssetUrl('assets/aistudio/677577149031_082a4444.jpg'),
    alt: 'White-veined countertop island over green shaker cabinets with seamless stone backsplash',
    featuredInOverview: true,
  },
  {
    id: 'kitchen-green-waterfall',
    category: 'Kitchens',
    title: 'Warm Veined Stone Waterfall Peninsula & Wet Area',
    detail: 'Kitchens · Continuous waterfall wrap & perimeter counter',
    image: getPublicAssetUrl('assets/aistudio/677576770031_518dd1a9.jpg'),
    alt: 'Completed kitchen with warm veined stone waterfall peninsula over teal-green cabinets',
  },
  {
    id: 'kitchen-waterfall-joinery',
    category: 'Kitchens',
    title: 'Waterfall Island Miter Detail',
    detail: 'Kitchens · Seam-matched vertical waterfall edge',
    image: getPublicAssetUrl('assets/aistudio/677576886031_36dedb71.jpg'),
    alt: 'Close view of mitered waterfall island end panel alignment',
  },
  {
    id: 'kitchen-emerald-island',
    category: 'Kitchens',
    title: 'Green-Veined Island & Farmhouse Apron Sink Perimeter',
    detail: 'Kitchens · Center island slab & white farmhouse perimeter',
    image: getPublicAssetUrl('assets/aistudio/677577209031_1921b6ce.jpg'),
    alt: 'Green natural veined island stone alongside white cabinetry and farmhouse sink',
  },
  {
    id: 'kitchen-split-granite',
    category: 'Kitchens',
    title: 'Two-Tier Contrast Waterfall Kitchen Island',
    detail: 'Kitchens · Raised bar waterfall leg with dark & white stone contrast',
    image: getPublicAssetUrl('assets/aistudio/677577211031_234b5ecd.jpg'),
    alt: 'Two-level kitchen island with speckled stone waterfall return and white lower deck',
  },
  {
    id: 'kitchen-curved-traditional',
    category: 'Kitchens',
    title: 'Curved Wood-Millwork Island & Full Perimeter',
    detail: 'Kitchens · Radius-cut curved island top & matching backsplash',
    image: getPublicAssetUrl('assets/aistudio/677577208031_6bdd588f.jpg'),
    alt: 'Curved stone kitchen island anchored by fluted oak columns',
  },
  {
    id: 'kitchen-warm-galley',
    category: 'Kitchens',
    title: 'Warm Veined Stone Perimeter & Range Backsplash',
    detail: 'Kitchens · Undermount sink wrap & stove wall slab',
    image: getPublicAssetUrl('assets/aistudio/677577274031_ca0cc83c.jpg'),
    alt: 'Warm golden veined natural stone perimeter countertop and full stove backsplash',
  },
  {
    id: 'kitchen-blue-island-apron',
    category: 'Kitchens',
    title: 'Blue Island & Custom Stone Apron Sink',
    detail: 'Kitchens · Mitered apron-front integrated stone sink & island top',
    image: getPublicAssetUrl('assets/aistudio/677576819031_4097bb19.jpg'),
    alt: 'White veined countertop over navy island cabinetry and custom integrated stone sink',
  },
  {
    id: 'kitchen-slate-peninsula',
    category: 'Kitchens',
    title: 'Grey Shaker Kitchen with Waterfall Return',
    detail: 'Kitchens · Full-wall stone backsplash & waterfall peninsula',
    image: getPublicAssetUrl('assets/aistudio/677576825031_93c81ebd.jpg'),
    alt: 'Grey cabinetry kitchen featuring white veined marble-look waterfall peninsula',
  },
  {
    id: 'kitchen-wave-vein',
    category: 'Kitchens',
    title: 'Dramatic Wave-Veined Kitchen Wall & Counter',
    detail: 'Kitchens · Full-height range wall & window return',
    image: getPublicAssetUrl('assets/aistudio/677576823031_d7e763f6.jpg'),
    alt: 'Deep swirled natural stone kitchen countertop and floor-to-ceiling backsplash',
  },

  // BATHROOMS & SHOWERS
  {
    id: 'bath-walkin-shower',
    category: 'Bathrooms',
    title: 'Full-Slab Veined Walk-In Shower Enclosure',
    detail: 'Showers & Baths · Floor-to-ceiling slab walls, recessed niche & curb',
    image: getPublicAssetUrl('assets/aistudio/677576824031_b9da5754.jpg'),
    alt: 'Walk-in glass shower clad in full-height white and grey veined stone slabs with niche',
    featuredInOverview: true,
  },
  {
    id: 'bath-triple-niche-bench',
    category: 'Bathrooms',
    title: 'White Veined Shower with Bench & Triple Niche',
    detail: 'Showers & Baths · Mitered bench seat & three built-in wall niches',
    image: getPublicAssetUrl('assets/aistudio/677577012031_8472f2d5.jpg'),
    alt: 'Vertical stone slab shower featuring built-in bench and three stacked recessed niches',
    objectPosition: 'center 35%',
  },

  // VANITIES
  {
    id: 'vanity-dual-espresso',
    category: 'Vanities',
    title: 'Dual Espresso Bathroom Vanities',
    detail: 'Bathroom Vanities · Matched double vanity tops with undermount sink cutouts',
    image: getPublicAssetUrl('assets/aistudio/677576824031_b9da5754.jpg'),
    alt: 'Pair of dark wood bathroom vanities fitted with veined white stone countertops',
    objectPosition: 'right bottom',
    featuredInOverview: true,
  },
  {
    id: 'vanity-mitered-gold-splash',
    category: 'Vanities',
    title: 'Cream & Gold Mitered Edge Cabinet Counter & Splash',
    detail: 'Bathroom Vanities & Built-Ins · Thick mitered edge & full-height splash',
    image: getPublicAssetUrl('assets/aistudio/677577148031_1807b935.jpg'),
    alt: 'White cabinetry fitted with cream gold-veined mitered countertop and stone backsplash',
    featuredInOverview: true,
  },
  {
    id: 'vanity-oak-bath-suite',
    category: 'Vanities',
    title: 'Natural Oak Bath Vanity Countertop',
    detail: 'Bathroom Vanities · Veined stone vanity top coordinated with adjoining shower slabs',
    image: getPublicAssetUrl('assets/aistudio/677577012031_8472f2d5.jpg'),
    alt: 'Oak vanity cabinet topped with white veined stone beside custom shower surround',
    objectPosition: 'left bottom',
  },

  // HOME BARS
  {
    id: 'bar-curved-dark',
    category: 'Home Bars',
    title: 'Custom Radius Matte Dark Bar Countertop',
    detail: 'Home Bars · Continuous curved edge & bar overhang',
    image: getPublicAssetUrl('assets/aistudio/677576828031_cd66a3c7.jpg'),
    alt: 'Sweeping curved matte grey home bar peninsula countertop',
    featuredInOverview: true,
  },
  {
    id: 'bar-two-tier-angled',
    category: 'Home Bars',
    title: 'Two-Level Gold-Veined Angled Bar Island',
    detail: 'Home Bars · Custom raised bar return, sink cutout & angled seating',
    image: getPublicAssetUrl('assets/aistudio/677576829031_9d8324c7.jpg'),
    alt: 'Angled two-tier cream and gold veined stone home bar countertop',
  },
  {
    id: 'bar-beverage-l-island',
    category: 'Home Bars',
    title: 'L-Shaped Entertaining Bar & Wine Station',
    detail: 'Home Bars · Extended seating counter & coordinating beverage station',
    image: getPublicAssetUrl('assets/aistudio/677576822031_d622db31.jpg'),
    alt: 'White veined L-shaped entertaining bar island alongside matching wet bar counter',
  },
];

export const FAQ_ITEMS: FaqEntry[] = [
  {
    id: 'faq-services',
    question: 'What core services does DL Countertops LLC offer?',
    answer:
      'We provide Fabrication & Installation, Demolition (careful removal of existing countertops), and Remnant Sales for smaller projects and practical material options.',
  },
  {
    id: 'faq-spaces',
    question: 'What areas of a home or property do you fabricate for?',
    answer:
      'We fabricate and install stone countertops and surrounds for kitchens, showers, bathroom vanities, fireplaces, laundry rooms, home bars, window sills, outdoor BBQ areas, and outdoor fire pits.',
  },
  {
    id: 'faq-materials',
    question: 'What stone materials do you work with?',
    answer:
      'We fabricate granite, quartz, marble, porcelain, quartzite, and travertine.',
  },
  {
    id: 'faq-area',
    question: 'Where is DL Countertops LLC located and which areas do you serve?',
    answer:
      'We are based in Concord, CA and serve three Bay Area counties: Contra Costa, Marin, and Alameda.',
  },
  {
    id: 'faq-availability',
    question: 'How quickly can I reach you for a quote or estimate?',
    answer:
      'We maintain 24/7 availability for project inquiries. Call (925) 207-5796 anytime or submit the estimate form below for a prompt response.',
  },
];
