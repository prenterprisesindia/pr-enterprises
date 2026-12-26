export interface SiteConfig {
  companyName: string;
  tagline: string;
  country: string;
  phone: string | null;
  email: string | null;
  whatsappNumber: string | null;
  registeredOffice: string | null;
  factoryAddress: string | null;
  businessHours: string | null;
  social: {
    instagram: string | null;
    linkedin: string | null;
    facebook: string | null;
    youtube: string | null;
  };
}

/**
 * Verified company contact details are intentionally kept null until confirmed
 * by PR Enterprises. Unconfigured channels are cleanly handled without inventing
 * addresses, phone numbers, coordinates, or fake credentials.
 */
export const siteConfig: SiteConfig = {
  companyName: 'PR Enterprises',
  tagline: 'Agricultural Products & Spices Exporter — India',
  country: 'India',
  phone: null,
  email: null,
  whatsappNumber: null,
  registeredOffice: null,
  factoryAddress: null,
  businessHours: null,
  social: {
    instagram: null,
    linkedin: null,
    facebook: null,
    youtube: null,
  },
};

export const images = {
  heroVineyard:
    'https://images.unsplash.com/photo-1768113802208-199e43f42fc5?auto=format&fit=crop&w=2000&q=85',
  heroOnions:
    'https://images.pexels.com/photos/38088072/pexels-photo-38088072/free-photo-of-piles-of-fresh-red-and-brown-onions.jpeg?auto=compress&cs=tinysrgb&w=1800',
  heroSpices:
    'https://upload.wikimedia.org/wikipedia/commons/8/86/Green_chillies.jpg',
  vineyardClassic:
    'https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?auto=format&fit=crop&w=1800&q=85',
  aboutFarm:
    'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1800&q=85',
  grapes:
    'https://images.unsplash.com/photo-1767416901084-59b701942448?auto=format&fit=crop&w=1400&q=85',
  pomegranate:
    'https://images.unsplash.com/photo-1664369957668-ebb2e54840ca?auto=format&fit=crop&w=1400&q=85',
  onions:
    'https://images.pexels.com/photos/38088072/pexels-photo-38088072/free-photo-of-piles-of-fresh-red-and-brown-onions.jpeg?auto=compress&cs=tinysrgb&w=1400',
  turmeric:
    'https://images.pexels.com/photos/39479939/pexels-photo-39479939.jpeg?auto=compress&cs=tinysrgb&w=1600',
  chillies:
    'https://upload.wikimedia.org/wikipedia/commons/8/86/Green_chillies.jpg',
  spicesMix:
    'https://images.pexels.com/photos/39479939/pexels-photo-39479939.jpeg?auto=compress&cs=tinysrgb&w=1200',
  spicesContainers:
    'https://upload.wikimedia.org/wikipedia/commons/8/86/Green_chillies.jpg',
  warehousePallets:
    'https://images.unsplash.com/photo-1672552226380-486fe900b322?auto=format&fit=crop&w=1600&q=85',
  warehouseInterior:
    'https://images.unsplash.com/photo-1721937127582-ed331de95a04?auto=format&fit=crop&w=1400&q=85',
  bannerFarmland:
    'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2000&q=85',
  vegetablesHarvest:
    'https://images.pexels.com/photos/38088072/pexels-photo-38088072/free-photo-of-piles-of-fresh-red-and-brown-onions.jpeg?auto=compress&cs=tinysrgb&w=1200',
  redPepperDark:
    'https://upload.wikimedia.org/wikipedia/commons/8/86/Green_chillies.jpg',
};

export interface HeroSlide {
  id: string;
  eyebrow: string;
  headline: string;
  description: string;
  image: string;
  imageAlt: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export const heroSlides: HeroSlide[] = [
  {
    id: 'grapes',
    eyebrow: '01 · Fresh Fruits Export — India',
    headline: 'Fresh Green Grapes.\nFor Global Markets.',
    description:
      'Export-grade green table grapes from Maharashtra vineyards, prepared for international and domestic B2B supply.',
    image: images.grapes,
    imageAlt: 'Fresh clusters of ripe green grapes hanging on a vineyard vine',
    primaryCta: { label: 'Explore Green Grapes', href: '/products/grapes' },
    secondaryCta: { label: 'Request a Quote', href: '/quote?product=Fresh%20Green%20Grapes' },
  },
  {
    id: 'pomegranates',
    eyebrow: '02 · Fresh Fruits Export — India',
    headline: 'Fresh Pomegranates.\nSelected for Trade.',
    description:
      'Ruby-red graded Indian pomegranates aligned with commercial importer and wholesale buyer specifications.',
    image: images.pomegranate,
    imageAlt: 'Fresh ruby-red Indian pomegranates prepared for export',
    primaryCta: { label: 'Explore Pomegranates', href: '/products/pomegranates' },
    secondaryCta: { label: 'Request a Quote', href: '/quote?product=Fresh%20Pomegranates' },
  },
  {
    id: 'onions',
    eyebrow: '03 · Fresh Vegetables — India',
    headline: 'Fresh Red Onions.\nBulk Export Ready.',
    description:
      'Crisp commercial red onions sourced across Nashik and Manmad hubs for domestic and international wholesale buyers.',
    image: images.heroOnions,
    imageAlt: 'Fresh crisp piles of red onions prepared for bulk trade',
    primaryCta: { label: 'Explore Onions', href: '/products/onions' },
    secondaryCta: { label: 'Request a Quote', href: '/quote?product=Fresh%20Onions' },
  },
  {
    id: 'turmeric',
    eyebrow: '04 · Indian Spices — Sangli Belt',
    headline: 'Golden Indian Turmeric.\nBeyond Borders.',
    description:
      'Authentic Indian turmeric supplied for food processors, importers, and bulk agricultural trading partners.',
    image: images.turmeric,
    imageAlt: 'Vibrant golden Indian turmeric prepared for export trade',
    primaryCta: { label: 'Explore Turmeric', href: '/products/turmeric' },
    secondaryCta: { label: 'Request a Quote', href: '/quote?product=Turmeric' },
  },
  {
    id: 'chillies',
    eyebrow: '05 · Fresh Spices — India',
    headline: 'Fresh Green Chillies.\nQuality Assured.',
    description:
      'Fresh Indian green chillies sorted in bulk to match commercial export and domestic buyer requirements.',
    image: images.chillies,
    imageAlt: 'Fresh Indian green chillies piled in bulk for commercial supply',
    primaryCta: { label: 'Explore Green Chillies', href: '/products/chillies' },
    secondaryCta: { label: 'Request a Quote', href: '/quote?product=Green%20Chillies' },
  },
];

export type ProductCategoryId = 'fresh-fruits' | 'fresh-vegetables' | 'spices';

export interface ProductCategory {
  id: ProductCategoryId;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  itemsSummary: string;
}

export const productCategories: ProductCategory[] = [
  {
    id: 'fresh-fruits',
    name: 'Fresh Fruits',
    description:
      'Selected export-oriented fresh grapes and pomegranates prepared for commercial trade.',
    image: images.pomegranate,
    imageAlt: 'Fresh ruby-red Indian pomegranates prepared for commercial supply',
    itemsSummary: 'Grapes · Pomegranates',
  },
  {
    id: 'fresh-vegetables',
    name: 'Fresh Vegetables',
    description:
      'Commercial-grade Indian onions sourced to match importer and bulk buyer requirements.',
    image: images.onions,
    imageAlt: 'Freshly harvested Indian red onions prepared for wholesale supply',
    itemsSummary: 'Onions',
  },
  {
    id: 'spices',
    name: 'Spices',
    description:
      'Distinctive Indian turmeric and chillies prepared with careful attention to quality and buyer specifications.',
    image: images.turmeric,
    imageAlt: 'Vibrant Indian turmeric prepared for commercial export',
    itemsSummary: 'Turmeric · Chillies',
  },
];

export interface ProductItem {
  id: string;
  name: string;
  category: ProductCategoryId;
  categoryLabel: string;
  origin: string;
  description: string;
  image: string;
  imageAlt: string;
  formsNote: string;
}

export const featuredProducts: ProductItem[] = [
  {
    id: 'grapes',
    name: 'Fresh Green Grapes',
    category: 'fresh-fruits',
    categoryLabel: 'Fresh Fruits',
    origin: 'India',
    description:
      'Selected green table grapes aligned with commercial grading and export packaging specifications.',
    image: images.grapes,
    imageAlt: 'Fresh clusters of ripe green grapes hanging on a vineyard vine',
    formsNote: 'Fresh export-grade green bunches',
  },
  {
    id: 'pomegranates',
    name: 'Fresh Pomegranates',
    category: 'fresh-fruits',
    categoryLabel: 'Fresh Fruits',
    origin: 'India',
    description:
      'Carefully sorted pomegranates tailored for international importers and wholesale distributors.',
    image: images.pomegranate,
    imageAlt: 'Whole fresh pomegranates with deep red skin',
    formsNote: 'Fresh graded whole fruit',
  },
  {
    id: 'onions',
    name: 'Fresh Onions',
    category: 'fresh-vegetables',
    categoryLabel: 'Fresh Vegetables',
    origin: 'India',
    description:
      'Commercial bulk onions supplied in accordance with buyer sizing, curing, and packing preferences.',
    image: images.onions,
    imageAlt: 'Freshly harvested red onions arranged on natural wood',
    formsNote: 'Bulk commercial sizing on enquiry',
  },
  {
    id: 'turmeric',
    name: 'Turmeric',
    category: 'spices',
    categoryLabel: 'Spices',
    origin: 'India',
    description:
      'Vibrant Indian turmeric prepared for commercial food processors, importers, and bulk traders.',
    image: images.turmeric,
    imageAlt: 'Golden Indian turmeric powder and whole rhizomes',
    formsNote: 'Forms confirmed per buyer enquiry',
  },
  {
    id: 'chillies',
    name: 'Green Chillies',
    category: 'spices',
    categoryLabel: 'Spices',
    origin: 'India',
    description:
      'Fresh Indian green chillies sourced and sorted in bulk to match diverse commercial market needs.',
    image: images.chillies,
    imageAlt: 'Bulk pile of fresh Indian green chillies ready for commercial trade',
    formsNote: 'Fresh bulk green chillies',
  },
];

export interface WorkflowStage {
  step: string;
  id: string;
  title: string;
  description: string;
}

export const workflowStages: WorkflowStage[] = [
  {
    step: '01',
    id: 'requirement',
    title: 'Buyer Requirement',
    description:
      'Understanding product type, desired grade, packaging preference, volume, and destination port.',
  },
  {
    step: '02',
    id: 'sourcing',
    title: 'Product Sourcing',
    description:
      'Coordinating procurement from established agricultural growing regions across India.',
  },
  {
    step: '03',
    id: 'inspection',
    title: 'Selection & Quality Inspection',
    description:
      'Careful sorting, visual grading, and specification verification prior to packing.',
  },
  {
    step: '04',
    id: 'packaging',
    title: 'Processing & Packaging',
    description:
      'Product-appropriate export cartons, bulk sacks, or custom buyer-specified packaging.',
  },
  {
    step: '05',
    id: 'documentation',
    title: 'Export Documentation',
    description:
      'Preparing applicable trade, commercial, and phytosanitary documentation required for transit.',
  },
  {
    step: '06',
    id: 'shipment',
    title: 'Shipment Coordination',
    description:
      'Structured dispatch planning and logistics coordination from India to your destination.',
  },
];

export const infrastructureCapabilities = [
  { title: 'Sorting & Grading', desc: 'Visual selection and sizing aligned to buyer specifications.' },
  { title: 'Packaging Unit', desc: 'Export-oriented carton and bulk agricultural packing support.' },
  { title: 'Warehouse & Storage', desc: 'Organized holding space prior to commercial dispatch.' },
  { title: 'Quality Inspection', desc: 'Stage-wise checks during handling and pre-shipment.' },
  { title: 'Spice Handling', desc: 'Dedicated care for turmeric and chillies.' },
  { title: 'Dispatch Operations', desc: 'Coordinated loading and handover to freight partners.' },
];

export const complianceStandards = [
  { code: 'IEC', label: 'Import Export Code', status: 'Verification pending' },
  { code: 'APEDA', label: 'APEDA Registration', status: 'Verification pending' },
  { code: 'FSSAI', label: 'Food Safety License', status: 'Verification pending' },
  { code: 'PHYTO', label: 'Phytosanitary Documentation', status: 'Per shipment basis' },
  { code: 'SPICES', label: 'Spices Board Registration', status: 'Where applicable' },
];

export const galleryItems = [
  {
    id: 'g1',
    title: 'Vineyard Cultivation',
    category: 'Fruits',
    image: images.heroVineyard,
    alt: 'Lush green vineyard rows under natural daylight',
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'g2',
    title: 'Fresh Pomegranates',
    category: 'Fruits',
    image: images.pomegranate,
    alt: 'Ruby-red pomegranates selected for commercial trade',
    span: '',
  },
  {
    id: 'g3',
    title: 'Turmeric Portfolio',
    category: 'Spices',
    image: images.turmeric,
    alt: 'Golden Indian turmeric spice close-up',
    span: '',
  },
  {
    id: 'g4',
    title: 'Fresh Red Onions',
    category: 'Vegetables',
    image: images.onions,
    alt: 'Fresh harvested red onions ready for bulk packing',
    span: '',
  },
  {
    id: 'g5',
    title: 'Palletized Warehouse',
    category: 'Logistics',
    image: images.warehousePallets,
    alt: 'Export cartons arranged neatly on warehouse pallets',
    span: 'md:col-span-2',
  },
  {
    id: 'g6',
    title: 'Fresh Green Chillies',
    category: 'Spices',
    image: images.chillies,
    alt: 'Fresh Indian green chillies piled in bulk for trade',
    span: '',
  },
  {
    id: 'g7',
    title: 'Agricultural Estate',
    category: 'Infrastructure',
    image: images.aboutFarm,
    alt: 'Organized agricultural farmland rows in daylight',
    span: 'md:col-span-2',
  },
];

export const faqs = [
  {
    q: 'What products does PR Enterprises export?',
    a: 'PR Enterprises focuses strictly on five core agricultural products from India: Grapes and Pomegranates (Fresh Fruits), Onions (Fresh Vegetables), and Turmeric and Chillies (Spices).',
  },
  {
    q: 'Do you supply international and domestic buyers?',
    a: 'Yes. PR Enterprises welcomes commercial B2B enquiries from both international importers and domestic bulk buyers, wholesale distributors, supermarket chains, and food processing companies.',
  },
  {
    q: 'What is your minimum order quantity?',
    a: 'Minimum order quantities depend on the specific product, variety, packaging format, and shipment mode. Please share your requirement through the enquiry form so our team can confirm applicable commercial quantities.',
  },
  {
    q: 'Which grape varieties are available?',
    a: 'Available grape varieties vary by harvest season and buyer specification. Contact our team with your preferred variety, berry size, and destination requirements for current availability.',
  },
  {
    q: 'Which types of onions do you supply?',
    a: 'Onion availability, bulb sizing, and curing standards are confirmed based on the active agricultural season and your market requirements. Submit an enquiry for current crop specifications.',
  },
  {
    q: 'What turmeric varieties and forms are available?',
    a: 'Turmeric varieties and product forms (such as whole, dried, or powdered) are confirmed individually against buyer enquiries and current stock availability.',
  },
  {
    q: 'Which types of chillies are available?',
    a: 'Chilli types, pungency levels, colour requirements, and forms are discussed and confirmed directly with buyers during the quotation stage.',
  },
  {
    q: 'Can packaging be customized?',
    a: 'Yes, product-specific and buyer-customized packaging requirements can be discussed at the time of enquiry, subject to product handling needs and order volume.',
  },
  {
    q: 'How can I request a quotation?',
    a: 'Use the Commercial Buyer Enquiry form on this page with your product category, required quantity, packaging preference, and destination details. Our team responds with tailored details once verified.',
  },
  {
    q: 'Which countries do you export to?',
    a: 'We welcome export enquiries from international buyers globally. Specific destination eligibility, transit requirements, and documentation are verified for each country prior to order confirmation.',
  },
  {
    q: 'Do you provide export documentation support?',
    a: 'Applicable export and trade documentation—including commercial and phytosanitary paperwork where required—is coordinated as part of our export process for confirmed shipments.',
  },
  {
    q: 'How is shipping coordinated?',
    a: 'Logistics and freight coordination are planned around product perishability, packaging format, order volume, and destination port requirements, including temperature-controlled options where applicable.',
  },
  {
    q: 'What are your payment terms?',
    a: 'Commercial payment terms are finalized directly between PR Enterprises and the buyer in the official quotation and sales agreement, based on order scope and destination.',
  },
  {
    q: 'Can buyers request samples?',
    a: 'Sample availability and dispatch arrangements depend on the specific product category and destination regulations. Please mention sample interest in your enquiry message.',
  },
];

export const whyChoosePoints = [
  {
    id: 'selection',
    title: 'Quality-Focused Selection',
    description:
      'Every product lot is reviewed against agreed visual, sizing, and trade standards before moving forward.',
  },
  {
    id: 'portfolio',
    title: 'Diverse Agricultural Portfolio',
    description:
      'Access fresh fruits, fresh vegetables, and Indian spices through a single commercial export partner.',
  },
  {
    id: 'buyer',
    title: 'Buyer-Specific Requirements',
    description:
      'Grading, packaging, and documentation are aligned around the distinct needs of each market and buyer.',
  },
  {
    id: 'coordination',
    title: 'Professional Export Coordination',
    description:
      'Structured communication from initial enquiry and sourcing through packing and dispatch.',
  },
  {
    id: 'transparency',
    title: 'Transparent Communication',
    description:
      'Clear updates on product availability, specifications, documentation, and logistics timelines.',
  },
  {
    id: 'relationships',
    title: 'Long-Term Partnerships',
    description:
      'Built for repeat B2B supply relationships with importers, wholesalers, and commercial buyers.',
  },
];

export interface BusinessLocation {
  id: string;
  city: string;
  state: string;
  hubType: string;
  focus: string;
  description: string;
  image: string;
  addressNote: string;
  mapQuery: string;
}

export const businessLocations: BusinessLocation[] = [
  {
    id: 'nashik',
    city: 'Nashik',
    state: 'Maharashtra, India',
    hubType: 'Agricultural & Export Hub',
    focus: 'Green Grapes · Pomegranates · Onions',
    description:
      "Located in India's leading grape and onion belt, supporting farm-level sourcing, grading, and export-ready packing.",
    image: images.vineyardClassic,
    addressNote: 'Exact street address shared on direct commercial enquiry.',
    mapQuery: 'Nashik, Maharashtra, India',
  },
  {
    id: 'sangli',
    city: 'Sangli',
    state: 'Maharashtra, India',
    hubType: 'Spices & Regional Hub',
    focus: 'Turmeric · Green Chillies · Green Grapes',
    description:
      "A major turmeric and agricultural trading center connecting bulk buyers with authentic regional spice origins.",
    image: images.turmeric,
    addressNote: 'Exact street address shared on direct commercial enquiry.',
    mapQuery: 'Sangli, Maharashtra, India',
  },
  {
    id: 'manmad',
    city: 'Manmad',
    state: 'Maharashtra, India',
    hubType: 'Trade & Logistics Hub',
    focus: 'Onions · Regional Dispatch',
    description:
      "Strategic rail and road junction enabling smooth bulk onion aggregation and timely coordination toward export ports.",
    image: images.onions,
    addressNote: 'Exact street address shared on direct commercial enquiry.',
    mapQuery: 'Manmad, Maharashtra, India',
  },
];

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Our Products', href: '/products', hasMega: true },
  { label: 'Infrastructure', href: '/infrastructure' },
  { label: 'Export Solutions', href: '/export-solutions', hasDropdown: true },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact Us', href: '/locations' },
];

export const exportDropdownLinks = [
  { label: 'Export Process', href: '/export-solutions' },
  { label: 'Quality & Compliance', href: '/export-solutions' },
  { label: 'Packaging & Logistics', href: '/export-solutions' },
  { label: 'Global Markets', href: '/export-solutions' },
  { label: 'Buyer FAQ', href: '/faq' },
];
