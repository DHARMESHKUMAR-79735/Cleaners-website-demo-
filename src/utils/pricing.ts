export type ServiceId = 'standard' | 'deep' | 'move';
export type FrequencyId = 'one_time' | 'monthly' | 'bi_weekly' | 'weekly';
export type AddOnId = 'fridge' | 'oven' | 'windows' | 'pet_hair';

export interface ServiceOption {
  id: ServiceId;
  label: string;
  shortLabel: string;
  basePrice: number;
  estimatedHours: string;
  description: string;
}

export interface FrequencyOption {
  id: FrequencyId;
  label: string;
  discountRate: number;
  badge?: string;
}

export interface AddOnOption {
  id: AddOnId;
  label: string;
  price: number;
  description: string;
}

export interface QuoteInput {
  serviceId: ServiceId;
  bedrooms: number;
  bathrooms: number;
  frequencyId: FrequencyId;
  addOns: AddOnId[];
}

export interface QuoteBreakdown {
  service: ServiceOption;
  bedrooms: number;
  bathrooms: number;
  bedroomsTotal: number;
  bathroomsTotal: number;
  addOnItems: AddOnOption[];
  addOnsTotal: number;
  subtotal: number;
  frequency: FrequencyOption;
  discountAmount: number;
  total: number;
}

export interface BookingFormData {
  date: string;
  timeSlot: string;
  name: string;
  email: string;
  phone: string;
  address: string;
}

export type BookingFormErrors = Partial<Record<keyof BookingFormData, string>>;

export const BEDROOM_RATE = 25;
export const BATHROOM_RATE = 30;
export const MIN_ROOMS = 1;
export const MAX_ROOMS = 8;

export const SERVICE_OPTIONS: ServiceOption[] = [
  {
    id: 'standard',
    label: 'Standard Cleaning',
    shortLabel: 'Standard',
    basePrice: 90,
    estimatedHours: '2–3 hrs',
    description: 'Routine upkeep for bedrooms, bathrooms, kitchen surfaces, and floors.',
  },
  {
    id: 'deep',
    label: 'Deep Cleaning',
    shortLabel: 'Deep Clean',
    basePrice: 150,
    estimatedHours: '4–5 hrs',
    description: 'Detailed scrubbing of baseboards, grout, vents, and built-up grease.',
  },
  {
    id: 'move',
    label: 'Move-In / Move-Out',
    shortLabel: 'Move-In/Out',
    basePrice: 200,
    estimatedHours: '5–7 hrs',
    description: 'Empty-home turnover including inside cabinets, drawers, and closets.',
  },
];

export const FREQUENCY_OPTIONS: FrequencyOption[] = [
  {
    id: 'one_time',
    label: 'One-Time',
    discountRate: 0,
  },
  {
    id: 'monthly',
    label: 'Monthly',
    discountRate: 0.1,
  },
  {
    id: 'bi_weekly',
    label: 'Bi-Weekly',
    discountRate: 0.15,
    badge: 'Most Popular',
  },
  {
    id: 'weekly',
    label: 'Weekly',
    discountRate: 0.2,
  },
];

export const ADDON_OPTIONS: AddOnOption[] = [
  {
    id: 'fridge',
    label: 'Inside Fridge',
    price: 30,
    description: 'Shelves, drawers, and door seals wiped and sanitized.',
  },
  {
    id: 'oven',
    label: 'Inside Oven',
    price: 30,
    description: 'Degreased racks, interior walls, and oven glass door.',
  },
  {
    id: 'windows',
    label: 'Interior Windows',
    price: 45,
    description: 'Streak-free glass, sills, and tracks on main-floor windows.',
  },
  {
    id: 'pet_hair',
    label: 'Pet Hair Removal',
    price: 25,
    description: 'Deep upholstery and rug extraction for shedding pets.',
  },
];

export const TIME_SLOTS = [
  '8:00 AM – 10:00 AM',
  '10:00 AM – 12:00 PM',
  '12:00 PM – 2:00 PM',
  '2:00 PM – 4:00 PM',
  '4:00 PM – 6:00 PM',
];

export function clampRooms(count: number): number {
  if (!Number.isFinite(count)) {
    return MIN_ROOMS;
  }
  return Math.min(MAX_ROOMS, Math.max(MIN_ROOMS, Math.round(count)));
}

export function roundCurrency(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function formatUSD(amount: number): string {
  const rounded = roundCurrency(amount);
  const isWhole = Number.isInteger(rounded);
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: isWhole ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(rounded);
}

export function calculateQuote(input: QuoteInput): QuoteBreakdown {
  const service =
    SERVICE_OPTIONS.find((item) => item.id === input.serviceId) ?? SERVICE_OPTIONS[0];
  const frequency =
    FREQUENCY_OPTIONS.find((item) => item.id === input.frequencyId) ?? FREQUENCY_OPTIONS[0];

  const bedrooms = clampRooms(input.bedrooms);
  const bathrooms = clampRooms(input.bathrooms);
  const bedroomsTotal = bedrooms * BEDROOM_RATE;
  const bathroomsTotal = bathrooms * BATHROOM_RATE;

  const uniqueAddOns = Array.from(new Set(input.addOns));
  const addOnItems = ADDON_OPTIONS.filter((addon) => uniqueAddOns.includes(addon.id));
  const addOnsTotal = addOnItems.reduce((sum, item) => sum + item.price, 0);

  const subtotal = roundCurrency(
    service.basePrice + bedroomsTotal + bathroomsTotal + addOnsTotal
  );
  const discountAmount = roundCurrency(subtotal * frequency.discountRate);
  const total = roundCurrency(subtotal - discountAmount);

  return {
    service,
    bedrooms,
    bathrooms,
    bedroomsTotal,
    bathroomsTotal,
    addOnItems,
    addOnsTotal,
    subtotal,
    frequency,
    discountAmount,
    total,
  };
}

export function validateZipCode(raw: string): { valid: boolean; cleaned: string; message: string } {
  const cleaned = raw.trim();
  if (!cleaned) {
    return {
      valid: false,
      cleaned,
      message: 'Please enter your 5-digit ZIP code to check availability.',
    };
  }
  if (!/^\d{5}(-\d{4})?$/.test(cleaned)) {
    return {
      valid: false,
      cleaned,
      message: 'Enter a valid 5-digit US ZIP code (e.g., 10001 or 94107).',
    };
  }
  return {
    valid: true,
    cleaned: cleaned.slice(0, 5),
    message: 'Great news! We serve your area.',
  };
}

export function validateBookingForm(form: BookingFormData): BookingFormErrors {
  const errors: BookingFormErrors = {};

  if (!form.date.trim()) {
    errors.date = 'Please choose a preferred cleaning date.';
  }
  if (!form.timeSlot.trim()) {
    errors.timeSlot = 'Please select an arrival window.';
  }
  if (form.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  const phoneDigits = form.phone.replace(/\D/g, '');
  if (phoneDigits.length < 10) {
    errors.phone = 'Please enter a 10-digit phone number for SMS updates.';
  }
  if (form.address.trim().length < 6) {
    errors.address = 'Please enter your street address and ZIP code.';
  }

  return errors;
}

export function generateBookingReference(seed?: number): string {
  const value = seed ?? Date.now() + Math.floor(Math.random() * 90000);
  const code = Math.abs(Math.floor(value)) % 900000;
  return `SP-${String(code + 100000).slice(0, 6)}`;
}

export function getTomorrowIsoDate(now: Date = new Date()): string {
  const next = new Date(now);
  next.setDate(next.getDate() + 1);
  const year = next.getFullYear();
  const month = String(next.getMonth() + 1).padStart(2, '0');
  const day = String(next.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
