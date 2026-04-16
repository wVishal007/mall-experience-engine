export const MALL_INFO = {
  name: "DUBAI MALL",
  tagline: "Where Worlds Converge",
  location: "Dubai, United Arab Emirates",
  address: "Financial Centre Road, Dubai, UAE",
  phone: "+971 4 362 7500",
  email: "partnerships@dubaimall.ae",
};

export const HERO_CONFIG = {
  backgroundImage:
    "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1920&q=80",
  ctas: [
    { label: "Explore Retail", section: "retail" },
    { label: "Host an Event", section: "events" },
    { label: "Partner With Us", section: "why-property" },
  ],
};

export const KEY_STATS = [
  {
    value: 105_000_000,
    suffix: "+",
    label: "Annual Visitors",
    description: "Globally recognized destination",
  },
  {
    value: 502_000,
    suffix: " m²",
    label: "Total Area",
    description: "One of the largest malls globally",
  },
  {
    value: 1_200,
    suffix: "+",
    label: "Retail Stores",
    description: "Curated shopping experience",
  },
  {
    value: 1,
    suffix: "st",
    label: "Most Visited",
    description: "World's #1 shopping destination",
  },
];

export const DEMOGRAPHICS = [
  { label: "Tourists", percentage: 40 },
  { label: "Residents", percentage: 35 },
  { label: "Expatriates", percentage: 25 },
];

export const PROPERTY_INSIGHTS = [
  {
    title: "Global Connectivity",
    description:
      "Direct access from Sheikh Zayed Road and Dubai Metro connection",
  },
  {
    title: "Diverse Demographics",
    description: "45-minute catchment area spans 4.5 million residents",
  },
  {
    title: "Year-Round Footfall",
    description: "Climate-controlled environment ensures consistent traffic",
  },
  {
    title: "Premium Tenant Mix",
    description: "70% international brands, 30% regional favorites",
  },
];

export const FOOTFALL_INSIGHTS = {
  peakHour: "15K+",
  peakHourLabel: "Peak Hour Visitors",
  avgDwell: "4.2hrs",
  avgDwellLabel: "Avg. Dwell Time",
  repeatVisitors: "68%",
  repeatVisitorsLabel: "Repeat Visitors",
};

export const BRAND_CATEGORIES = [
  "All",
  "Fashion",
  "Electronics",
  "Sports",
  "Home",
] as const;

export const RETAIL_BRANDS = [
  { name: "Zara", category: "Fashion" },
  { name: "H&M", category: "Fashion" },
  { name: "Nike", category: "Sports" },
  { name: "Apple", category: "Electronics" },
  { name: "Samsung", category: "Electronics" },
  { name: "Adidas", category: "Sports" },
  { name: "IKEA", category: "Home" },
  { name: "Decathlon", category: "Sports" },
  { name: "Puma", category: "Sports" },
  { name: "UNIQLO", category: "Fashion" },
  { name: "Mango", category: "Fashion" },
  { name: "Sephora", category: "Fashion" },
];

export const LUXURY_BRANDS = [
  { name: "Louis Vuitton", category: "Fashion" },
  { name: "Gucci", category: "Fashion" },
  { name: "Prada", category: "Fashion" },
  { name: "Chanel", category: "Fashion" },
  { name: "Hermès", category: "Fashion" },
  { name: "Cartier", category: "Jewelry" },
  { name: "Bulgari", category: "Jewelry" },
  { name: "Rolex", category: "Watches" },
];

export const LUXURY_STATS = [
  { value: "$2.5B+", label: "Luxury Retail Value" },
  { value: "85+", label: "Luxury Brands" },
  { value: "15K+", label: "VIP Members" },
];

export const CUISINE_CATEGORIES = [
  "All",
  "Asian",
  "Italian",
  "American",
  "Middle Eastern",
  "International",
] as const;

export const RESTAURANTS = [
  { name: "The Meat Co.", cuisine: "Steakhouse" },
  { name: "Din Tai Fung", cuisine: "Asian" },
  { name: "Eataly", cuisine: "Italian" },
  { name: "Texas Roadhouse", cuisine: "American" },
  { name: "Nando's", cuisine: "Portuguese" },
  { name: "PF Chang's", cuisine: "Asian" },
];

export const DINING_TAGS = [
  "Fine Dining",
  "Fast Casual",
  "Food Court",
  "Rooftop Bars",
  "Coffee Shops",
];

export const ATTRACTIONS = [
  {
    name: "Dubai Aquarium",
    description: "One of the largest suspended aquariums in the world",
    image:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80",
  },
  {
    name: "Underwater Zoo",
    description: "Home to over 33,000 aquatic animals",
    image:
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80",
  },
  {
    name: "Ice Rink",
    description: "Olympic-sized ice skating rink",
    image:
      "https://images.unsplash.com/photo-1516734116542-1b89d6c4a429?w=800&q=80",
  },
  {
    name: "SEGA Republic",
    description: "Indoor theme park with thrilling rides",
    image:
      "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?w=800&q=80",
  },
];

export const ENTERTAINMENT_STATS = [
  { value: "50M+", label: "Annual Visitors" },
  { value: "10+", label: "Attractions" },
  { value: "365", label: "Days Open" },
  { value: "#1", label: "Global Destination" },
];

export const EVENT_TYPES = [
  "Product Launch",
  "Corporate Event",
  "Concert",
  "Fashion Show",
  "Brand Activation",
  "Private Gala",
  "Exhibition",
  "Conference",
] as const;

export const EVENT_CATEGORIES = [
  {
    icon: "Music",
    title: "Live Concerts",
    description: "World-class performances in our 10,000-seat venue",
  },
  {
    icon: "Mic",
    title: "Fashion Shows",
    description: "Runway events with international designers",
  },
  {
    icon: "Trophy",
    title: "Brand Activations",
    description: "Immersive brand experiences and launches",
  },
  {
    icon: "Briefcase",
    title: "Corporate Events",
    description: "Conferences, galas, and corporate gatherings",
  },
];

export const VENUE_SPECS = {
  capacity: "10,000+",
  type: "Indoor & Outdoor",
};

export const NAVIGATION_ITEMS = [
  { id: "hero", label: "Home" },
  { id: "overview", label: "Overview" },
  { id: "why-property", label: "Why This Property" },
  { id: "retail", label: "Retail" },
  { id: "luxury", label: "Luxury" },
  { id: "dining", label: "Dining" },
  { id: "entertainment", label: "Entertainment" },
  { id: "events", label: "Events" },
] as const;

export type BrandCategory = (typeof BRAND_CATEGORIES)[number];
export type CuisineCategory = (typeof CUISINE_CATEGORIES)[number];
export type EventType = (typeof EVENT_TYPES)[number];
export type NavItem = (typeof NAVIGATION_ITEMS)[number];
