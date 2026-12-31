import type { ServiceId } from '../utils/pricing';

export const BRAND_IMAGES = {
  hero: '/src/assets/images/hero_spotless_home_1798689957772.jpg',
  kitchen: '/src/assets/images/before_after_kitchen_1798689958230.jpg',
  bathroom: '/src/assets/images/before_after_bathroom_1798689958789.jpg',
  carpetSofa: '/src/assets/images/before_after_carpet_sofa_1798689959286.jpg',
  moveInOut: '/src/assets/images/service_move_in_out_1798689958863.jpg',
  airbnb: '/src/assets/images/service_airbnb_turn_1798689959865.jpg',
};

export interface TransformationItem {
  id: 'kitchen' | 'bathroom' | 'carpet';
  tabLabel: string;
  title: string;
  duration: string;
  serviceUsed: string;
  summary: string;
  image: string;
  altBefore: string;
  altAfter: string;
  beforeFilter: string;
  highlights: string[];
}

export const TRANSFORMATIONS: TransformationItem[] = [
  {
    id: 'kitchen',
    tabLabel: 'Kitchen Deep Clean',
    title: 'Grease-free range, gleaming quartz & spotless stainless steel',
    duration: '3.5 hrs',
    serviceUsed: 'Deep Cleaning',
    summary:
      'Built-up cooking film, sink spots, and fingerprints stripped back to a crisp, sanitized finish using plant-based degreasers.',
    image: BRAND_IMAGES.kitchen,
    altBefore: 'Modern kitchen before SparklePure deep cleaning with dull smudged surfaces and grease marks',
    altAfter: 'Sparkling clean modern kitchen with gleaming quartz counters and stainless steel appliances',
    beforeFilter: 'sepia(0.32) brightness(0.80) contrast(0.90) saturate(0.68)',
    highlights: [
      'Degreased hood, burners & backsplash',
      'Descaled farmhouse sink & faucet',
      'Streak-free stainless refrigerator polish',
    ],
  },
  {
    id: 'bathroom',
    tabLabel: 'Bathroom & Tile',
    title: 'Crystal-clear shower glass & brightened white grout lines',
    duration: '2.5 hrs',
    serviceUsed: 'Deep Cleaning',
    summary:
      'Hard-water haze, soap scum, and mirror streaks removed completely so every chrome fixture and porcelain surface shines.',
    image: BRAND_IMAGES.bathroom,
    altBefore: 'Modern bathroom before cleaning showing foggy soap scum on shower glass and dull mirror haze',
    altAfter: 'Spotless modern bathroom with clear glass shower enclosure and bright white tile',
    beforeFilter: 'sepia(0.24) brightness(0.81) contrast(0.85) saturate(0.55) hue-rotate(-6deg)',
    highlights: [
      'Soap scum lifted from frameless glass',
      'Sanitized vanity, sink & mirror edges',
      'Deep-scrubbed floor & shower tile grout',
    ],
  },
  {
    id: 'carpet',
    tabLabel: 'Carpet & Sofa',
    title: 'Stain-extracted wool rug & refreshed linen upholstery',
    duration: '3 hrs',
    serviceUsed: 'Deep Clean + Pet Hair',
    summary:
      'Embedded dust, pet hair, and everyday coffee or footprint dullness extracted with low-moisture steam leaving crisp vacuum lines.',
    image: BRAND_IMAGES.carpetSofa,
    altBefore: 'Living room sofa and cream area rug before extraction showing dull tones, scuffs, and surface stains',
    altAfter: 'Bright living room with refreshed oatmeal linen sofa and spotless vacuumed cream rug',
    beforeFilter: 'sepia(0.36) brightness(0.79) contrast(0.89) saturate(0.62)',
    highlights: [
      'Spot treatment for beverage & traffic marks',
      'Fine pet hair & allergen HEPA extraction',
      'Low-moisture drying in under 2 hours',
    ],
  },
];

export interface ServiceCardItem {
  id: string;
  calculatorServiceId: ServiceId;
  isRentalNote?: boolean;
  title: string;
  startingPrice: number;
  image: string;
  imageAlt: string;
  summary: string;
  included: string[];
}

export const SERVICE_CARDS: ServiceCardItem[] = [
  {
    id: 'standard',
    calculatorServiceId: 'standard',
    title: 'Standard Cleaning',
    startingPrice: 90,
    image: BRAND_IMAGES.hero,
    imageAlt: 'Bright freshly cleaned living room and dining space',
    summary: 'Reliable weekly, bi-weekly, or monthly upkeep that keeps your home effortlessly fresh.',
    included: [
      'Vacuuming & mopping of all floors',
      'Kitchen counters, sink & stovetop wipe-down',
      'Bathroom toilets, mirrors, sinks & tubs',
      'Dusting reachable furniture & shelving',
    ],
  },
  {
    id: 'deep',
    calculatorServiceId: 'deep',
    title: 'Deep Cleaning',
    startingPrice: 150,
    image: BRAND_IMAGES.kitchen,
    imageAlt: 'Spotless modern kitchen after a detailed deep clean',
    summary: 'Top-to-bottom reset recommended for first-time visits or seasonal refreshes.',
    included: [
      'Everything included in Standard Cleaning',
      'Hand-wiped baseboards, doors & trim',
      'Heavy grease & soap-scum detailing',
      'Cabinet exteriors, light switches & vents',
    ],
  },
  {
    id: 'move',
    calculatorServiceId: 'move',
    title: 'Move-In / Move-Out Cleaning',
    startingPrice: 200,
    image: BRAND_IMAGES.moveInOut,
    imageAlt: 'Empty sunlit apartment with polished hardwood floors ready for move-in',
    summary: 'Designed for tenants, landlords, and home sellers handing over keys with confidence.',
    included: [
      'Inside & outside of empty cabinets & drawers',
      'Deep closet, pantry & shelving wipe-down',
      'Full baseboard, window sill & ledge scrub',
      'Sanitized appliances & move-in ready floors',
    ],
  },
  {
    id: 'airbnb',
    calculatorServiceId: 'standard',
    isRentalNote: true,
    title: 'Airbnb / Short-Term Rental',
    startingPrice: 90,
    image: BRAND_IMAGES.airbnb,
    imageAlt: 'Crisp boutique guest bedroom styled with fresh white linens and folded towels',
    summary: 'Fast, hotel-standard turnovers timed to your check-out and check-in calendar.',
    included: [
      'Fresh linen change & crisp bed staging',
      'Bathroom sanitizing & folded towel setup',
      'Kitchenette reset & trash removal',
      'Quick photo check & restock alerts',
    ],
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Instant Quote & Book Online',
    description:
      'Choose your service, home size, and preferred arrival window in under 60 seconds. No card is charged today.',
  },
  {
    number: '02',
    title: 'We Match You With a Trusted Pro',
    description:
      'We assign a background-checked, insured SparklePure team equipped with eco-friendly supplies and checklist standards.',
  },
  {
    number: '03',
    title: 'Come Home to a Sparkling Clean Space',
    description:
      'Relax while we handle the scrubbing, dusting, and shining — backed by our 24-hour 100% satisfaction guarantee.',
  },
];

export const TESTIMONIALS = [
  {
    id: 'sarah',
    name: 'Sarah M.',
    location: 'Austin, TX',
    service: 'Bi-Weekly Deep Clean',
    quote:
      'Coming home after a SparklePure visit feels like stepping into a boutique hotel. They got hard-water spots off our shower glass that I had given up on for months.',
  },
  {
    id: 'david',
    name: 'David R.',
    location: 'Seattle, WA',
    service: 'Move-Out Cleaning',
    quote:
      'Booked online in two minutes before turning in our apartment keys. Every cabinet and baseboard was spotless, and our landlord refunded 100% of our deposit without a single note.',
  },
  {
    id: 'emily',
    name: 'Emily K.',
    location: 'Boston, MA',
    service: 'Standard Cleaning',
    quote:
      'The team arrives right on time, brings gentle supplies that are safe around our golden retriever, and never cuts corners. Easily the most dependable home service we use.',
  },
];

export const SERVICE_AREAS = [
  { city: 'Austin & Central TX', neighborhoods: 'Downtown, Hyde Park, Mueller, South Congress, Westlake' },
  { city: 'Boston Metro', neighborhoods: 'Back Bay, Beacon Hill, Cambridge, Brookline, Somerville' },
  { city: 'Chicago North & Loop', neighborhoods: 'Lincoln Park, River North, Wicker Park, Lakeview, Evanston' },
  { city: 'Denver Front Range', neighborhoods: 'LoDo, Cherry Creek, Wash Park, Highlands, Boulder' },
  { city: 'San Francisco Bay', neighborhoods: 'Pacific Heights, Marina, SoMa, Mission, Oakland, Palo Alto' },
  { city: 'Seattle & Eastside', neighborhoods: 'Capitol Hill, Ballard, Queen Anne, Bellevue, Kirkland' },
];

export const FAQ_ITEMS = [
  {
    id: 'home',
    question: 'Do I need to be home during the cleaning?',
    answer:
      'Not at all. Most clients leave a lockbox code, smart lock PIN, or spare key with our team. You will receive an SMS when your cleaner arrives and another notification as soon as the job is complete.',
  },
  {
    id: 'insured',
    question: 'Are your cleaners insured and background-checked?',
    answer:
      'Yes. Every SparklePure professional completes a multi-step background check, reference review, and hands-on training program. We are fully licensed, bonded, and carry comprehensive liability insurance.',
  },
  {
    id: 'supplies',
    question: 'Do you bring your own cleaning supplies and equipment?',
    answer:
      'Yes, our teams arrive fully stocked with HEPA vacuums, fresh color-coded microfiber cloths, and eco-friendly, pet-safe cleaning solutions. If you have a preferred specialty product for delicate stone or wood, we are happy to use it.',
  },
  {
    id: 'cancellation',
    question: 'What is your cancellation or rescheduling policy?',
    answer:
      'Plans change — you can reschedule or cancel free of charge up to 24 hours before your scheduled arrival window via SMS or email. Cancellations within 24 hours may incur a modest $45 late-notice fee to protect our cleaners’ schedules.',
  },
];
