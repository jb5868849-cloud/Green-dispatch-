import { Driver, WasteCategory } from '../types';

// Eco-friendly Ghana themes
export const COLORS = {
  primary: {
    light: '#10B981', // Emerald green
    dark: '#059669',  // Deep emerald
  },
  accent: {
    yellow: '#FBBF24', // Ghanaian Gold
    red: '#EF4444',    // Ghanaian Red
    blue: '#3B82F6',   // MoMo Blue / clean slate
  },
  background: {
    light: '#F9FAFB',
    dark: '#111827',
  },
  card: {
    light: '#FFFFFF',
    dark: '#1F2937',
  },
  text: {
    light: '#1F2937',
    dark: '#FAFAFA',
    mutedLight: '#6B7280',
    mutedDark: '#9CA3AF',
  }
};

// Waste category specifications
export interface WasteTypeDetail {
  id: WasteCategory;
  name: string;
  description: string;
  ghanaTerm: string; // Coloquial terms or descriptors
  basePrice: number; // in GH₵
  pricePerKg?: number; // incremental price
  icon: string;
  ecoTip: string;
}

export const WASTE_CATEGORIES: WasteTypeDetail[] = [
  {
    id: 'organic',
    name: 'Food & Organic Waste',
    description: 'Kitchen scraps, food remainders, and biodegradable backyard waste.',
    ghanaTerm: 'Biodegradables / Food waste',
    basePrice: 15.00,
    icon: 'Apple',
    ecoTip: 'Organic waste gets composted in local Accra community hubs rather than swelling landfills!'
  },
  {
    id: 'plastic_recycling',
    name: 'Plastic Recycling',
    description: 'Pure water sachets, plastic bottles (PET), containers and gallons.',
    ghanaTerm: 'Sachet bags & plastic bottles',
    basePrice: 8.00,
    icon: 'Recycle',
    ecoTip: 'Earn discount points! Pure water sachet bags are heavily recycled into Accra-made high-quality pavers.'
  },
  {
    id: 'general_household',
    name: 'General Waste',
    description: 'Mixed general household rubbish, soilings, wrappers, and items not eligible for recycling.',
    ghanaTerm: 'Borla (household garbage)',
    basePrice: 20.00,
    icon: 'Trash2',
    ecoTip: 'Separate plastics and organic peels to keep Accra clean and reduce your Borla collection bills!'
  },
  {
    id: 'bulky_waste',
    name: 'Bulky & Construction',
    description: 'Old furniture, mattresses, tree logs, metal scraps or small masonry clear-ups.',
    ghanaTerm: 'Heavy luggage / construction borla',
    basePrice: 75.00,
    icon: 'Footprints',
    ecoTip: 'Bulky collections are routed to eco-hubs which repair old wood items for local schools.'
  },
  {
    id: 'e_waste',
    name: 'Electronic Waste (E-Waste)',
    description: 'Dysfunctional TVs, phones, chargers, fridge parts, computer items.',
    ghanaTerm: 'Spoilt gadgets',
    basePrice: 30.00,
    icon: 'Cpu',
    ecoTip: 'Dispatched to specialized and safe Agbogbloshie e-cycling centres to prevent toxic soil poisoning.'
  }
];

// Ghana Neighborhood presets
export interface CityRegion {
  name: string;
  city: string;
  latitude: number;
  longitude: number;
}

export const GHANA_REGIONS: CityRegion[] = [
  { name: 'East Legon (Accra Mall)', city: 'Accra', latitude: 5.6148, longitude: -0.1685 },
  { name: 'Osu (Oxford Street)', city: 'Accra', latitude: 5.5574, longitude: -0.1834 },
  { name: 'Kwame Nkrumah Circle', city: 'Accra', latitude: 5.5694, longitude: -0.2104 },
  { name: 'Abelemkpe / Roman Ridge', city: 'Accra', latitude: 5.6022, longitude: -0.1983 },
  { name: 'Cantonments & Labone', city: 'Accra', latitude: 5.5786, longitude: -0.1632 },
  { name: 'Jamestown / Accra Central', city: 'Accra', latitude: 5.5391, longitude: -0.2078 },
  { name: 'Adum / Kumasi Central', city: 'Kumasi', latitude: 6.6908, longitude: -1.6214 },
  { name: 'KNUST Campus', city: 'Kumasi', latitude: 6.6744, longitude: -1.5719 },
];

// Vehicle details translations for riders
export const VEHICLE_DETAILS = {
  aboboyaa: {
    name: 'Aboboyaa (Motor Tricycle Box)',
    capacity: 'Up to 250 kg',
    desc: 'Local high-maneuverability motorized cart. Ideal for narrow streets, alleyways and quick household borla pickups.'
  },
  tricycle: {
    name: 'Eco-Tricycle (Pedal/Electric)',
    capacity: 'Up to 150 kg',
    desc: 'Whisper-quiet electric tricycle powered by solar-charged Accra batteries.'
  },
  truck: {
    name: 'Kia Bongo / Light Truck',
    capacity: 'Up to 1.5 Tons',
    desc: 'Medium flatbed truck. Highly recommended for complete estate, warehouse, or bulky house clearouts.'
  },
  compact_truck: {
    name: 'Municipal Compactor Truck',
    capacity: 'Up to 5 Tons',
    desc: 'Heavy industrial packer for large collective waste, estates or business cleanups.'
  }
};

// Ghana Mobile Money prefixes and properties
export const MOMO_PROVIDERS = [
  {
    id: 'MTN' as const,
    name: 'MTN Mobile Money (MoMo)',
    color: '#FBBF24',
    textColor: '#1F2937',
    prefixes: ['024', '054', '055', '059', '025', '053'],
    logoText: 'MTN MoMo'
  },
  {
    id: 'Telecel' as const,
    name: 'Telecel Cash (Vodafone)',
    color: '#EF4444',
    textColor: '#FFFFFF',
    prefixes: ['020', '050'],
    logoText: 'telecel cash'
  },
  {
    id: 'AirtelTigo' as const,
    name: 'AirtelTigo Money',
    color: '#3B82F6',
    textColor: '#FFFFFF',
    prefixes: ['026', '056', '027', '057'],
    logoText: 'airteltigo cash'
  }
];

// Seed Drivers near preset coordinates in Accra (Osu / East Legon / Circle)
// Drivers have coordinates slightly offset to show up on local maps
export const SEED_DRIVERS = (centerLat: number, centerLng: number): Driver[] => [
  {
    id: 'drv_001',
    fullName: 'Kofi Mensah',
    phoneNumber: '+233 24 411 2233',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    vehicleType: 'aboboyaa',
    vehiclePlate: 'M-26-AS-490',
    rating: 4.8,
    totalTrips: 342,
    latitude: centerLat + 0.0042,
    longitude: centerLng - 0.0031,
    isOnline: true,
    status: 'idle'
  },
  {
    id: 'drv_002',
    fullName: 'Kwame Boateng',
    phoneNumber: '+233 50 123 4567',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    vehicleType: 'truck',
    vehiclePlate: 'GE-4899-23',
    rating: 4.9,
    totalTrips: 189,
    latitude: centerLat - 0.0051,
    longitude: centerLng + 0.0063,
    isOnline: true,
    status: 'idle'
  },
  {
    id: 'drv_003',
    fullName: 'Emmanuel Lartey',
    phoneNumber: '+233 26 998 8877',
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150',
    vehicleType: 'aboboyaa',
    vehiclePlate: 'AS-8733-21',
    rating: 4.6,
    totalTrips: 520,
    latitude: centerLat + 0.0075,
    longitude: centerLng + 0.0015,
    isOnline: true,
    status: 'idle'
  },
  {
    id: 'drv_004',
    fullName: 'Sylvester Tetteh',
    phoneNumber: '+233 24 332 2110',
    avatarUrl: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=150',
    vehicleType: 'tricycle',
    vehiclePlate: 'M-22-ER-303',
    rating: 4.7,
    totalTrips: 94,
    latitude: centerLat - 0.0028,
    longitude: centerLng - 0.0049,
    isOnline: true,
    status: 'idle'
  }
];
