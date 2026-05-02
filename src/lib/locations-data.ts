export interface LocationData {
  slug: string;
  name: string;
  state: string;
  region: string;
  description: string;
  highlights: string[];
  content: string[];
  isPrimary: boolean;
  lat: number;
  lng: number;
  /** Named neighborhoods or cross-streets for context (text only). */
  nearbyAreas: string[];
}

export const locations: LocationData[] = [
  {
    slug: "jacksonville",
    name: "Jacksonville",
    state: "FL",
    region: "Duval County",
    isPrimary: true,
    lat: 30.3322,
    lng: -81.6557,
    description:
      "Our home base for drywall, paint, bathroom updates, flooring, and pressure washing across the River City. We plan routes efficiently for Northside, Southside, Mandarin, Arlington, and the urban core.",
    highlights: [
      "Rapid scheduling for in-town projects",
      "Full remodeling support: drywall through paint",
      "Clear estimates with line-item scope",
      "24-hour availability for urgent requests",
    ],
    content: [
      "Jacksonville properties deal with humidity, afternoon storms, and coastal air—surfaces and coatings need prep that lasts. We specify primers, fasteners, and drying sequences suited to Florida conditions.",
      "Whether you are refreshing a rental, updating a primary bath, or repainting before a sale, we keep dust controlled and communicate daily progress.",
      "Call for a walkthrough; we will map phasing so kitchens and baths return to service as quickly as practical.",
    ],
    nearbyAreas: ["Riverside", "San Marco", "Mandarin", "Arlington", "Northside", "Southside"],
  },
  {
    slug: "jacksonville-beach",
    name: "Jacksonville Beach",
    state: "FL",
    region: "Duval County",
    isPrimary: false,
    lat: 30.2841,
    lng: -81.3961,
    description:
      "Coastal homes need corrosion-aware fasteners, mildew-conscious prep, and exterior washes that protect siding. We coordinate interior finishes with salt-air realities.",
    highlights: [
      "Exterior wash and paint prep expertise",
      "Moisture-smart bathroom detailing",
      "Respect for HOA appearance guidelines",
      "Weekend-friendly scheduling when available",
    ],
    content: [
      "Beachside trim and metal hardware can show rust early if coatings fail. We inspect failing caulk, flashing hints, and recommend repairs before repainting.",
      "Interior drywall repairs from moving or rental turnover are common—expect seamless patches and paint that matches existing sheen.",
    ],
    nearbyAreas: ["Beach Marine", "Pablo Plaza", "Oceanfront condo corridors"],
  },
  {
    slug: "neptune-beach",
    name: "Neptune Beach",
    state: "FL",
    region: "Duval County",
    isPrimary: false,
    lat: 30.3119,
    lng: -81.3956,
    description:
      "Smaller-footprint homes and tight lots mean efficient crews and tidy jobsites. We protect landscaping and keep noise considerate for neighbors.",
    highlights: [
      "Neighbor-friendly jobsite habits",
      "Detail-oriented trim and paint",
      "Fast drywall repairs for seasonal residents",
    ],
    content: [
      "Neptune Beach properties often combine wood siding, stucco, and composite trim. We adjust wash pressure and detergents per substrate.",
      "Interior projects emphasize clean transitions at door casings and base—important in open floor plans popular near the coast.",
    ],
    nearbyAreas: ["Atlantic Blvd corridor", "Oceanwood", "Near Beaches Town Center"],
  },
  {
    slug: "atlantic-beach",
    name: "Atlantic Beach",
    state: "FL",
    region: "Duval County",
    isPrimary: false,
    lat: 30.3344,
    lng: -81.3987,
    description:
      "We serve Atlantic Beach homeowners with full finishing trades—especially bathrooms, exterior refreshes, and rental turnovers near the ocean.",
    highlights: [
      "Moisture management in baths",
      "Exterior cleaning before paint",
      "Premium finish levels available",
    ],
    content: [
      "Salt spray and wind-driven rain stress caulk lines and soffits. We replace failed sealant and prep exteriors methodically.",
      "Interior color updates benefit from samples viewed in natural coastal light—we help test swatches on multiple walls.",
    ],
    nearbyAreas: ["Selva Marina", "Ocean Boulevard", "Dutton Island approaches"],
  },
  {
    slug: "orange-park",
    name: "Orange Park",
    state: "FL",
    region: "Clay County",
    isPrimary: false,
    lat: 30.1661,
    lng: -81.7065,
    description:
      "Clay County families count on us for phased remodels that keep households functional—especially kitchens, baths, and kid-durable paint systems.",
    highlights: [
      "Family-friendly project phasing",
      "Scuff-resistant interior coatings",
      "Garage and driveway washing",
    ],
    content: [
      "Older ranch homes often need drywall updates after roof leaks. We map insulation exposure and recommend repairs before closing walls.",
      "LVP and laminate remain popular here; we verify subfloor moisture before locking planks.",
    ],
    nearbyAreas: ["Lakeside", "Bellair-Meadowbrook", "Ridgecrest"],
  },
  {
    slug: "lakeside",
    name: "Lakeside",
    state: "FL",
    region: "Clay County",
    isPrimary: false,
    lat: 30.1296,
    lng: -81.7681,
    description:
      "Residential streets with mature trees mean extra prep before exterior work. We cover landscaping and rinse responsibly.",
    highlights: [
      "Careful exterior prep around landscaping",
      "Interior repaint packages",
      "Drywall repair after plumbing or electrical",
    ],
    content: [
      "Shade keeps siding damp longer—mildew can return quickly without proper wash chemistry. We treat organic growth at the source.",
      "Interior open layouts need consistent sheen planning so artificial and natural light read evenly.",
    ],
    nearbyAreas: ["Orange Park South", "Campus Colony", "Bear Run"],
  },
  {
    slug: "fleming-island",
    name: "Fleming Island",
    state: "FL",
    region: "Clay County",
    isPrimary: false,
    lat: 30.0933,
    lng: -81.7189,
    description:
      "Waterfront and golf-community homes demand polished finishes. We align schedules with gate access and HOA rules.",
    highlights: [
      "HOA-conscious exterior work",
      "Detailed bathroom upgrades",
      "Pressure washing for driveways and entries",
    ],
    content: [
      "Estate-style trim profiles require patient caulking and sanding—rushing shows under raking light.",
      "We coordinate flooring transitions at tile-to-LVP thresholds to avoid trip hazards.",
    ],
    nearbyAreas: ["Eagle Harbor", "Harbor Island", "Black Creek Park area"],
  },
  {
    slug: "middleburg",
    name: "Middleburg",
    state: "FL",
    region: "Clay County",
    isPrimary: false,
    lat: 30.0686,
    lng: -81.8804,
    description:
      "Larger lots and rural roads are part of our regular routing. We bring the same finishing standards with trailers stocked for longer travel days.",
    highlights: [
      "Travel-efficient crew routing",
      "Durable exterior coatings",
      "Shop-ready drywall for additions",
    ],
    content: [
      "Metal buildings and mixed-material homes need coating systems matched to expansion and rust risk.",
      "Interior projects often include ceiling texture updates—plan masking carefully with open great rooms.",
    ],
    nearbyAreas: ["Asbury Lake", "Doctors Inlet", "Camp Blanding approaches"],
  },
  {
    slug: "ponte-vedra-beach",
    name: "Ponte Vedra Beach",
    state: "FL",
    region: "St. Johns County",
    isPrimary: false,
    lat: 30.2391,
    lng: -81.3856,
    description:
      "Premium expectations meet golf-course humidity. We deliver crisp lines, protected surfaces, and discreet crews for executive homes.",
    highlights: [
      "High-finish drywall and paint",
      "Careful protection of millwork",
      "Exterior wash programs before events or listings",
    ],
    content: [
      "Homes near fairways see pollen loads and irrigation mist on siding—wash schedules matter before paint.",
      "Interior palettes often favor low-contrast neutrals; we test under LED and daylight before locking color.",
    ],
    nearbyAreas: ["TPC corridor", "Sawgrass", "Marsh Landing approaches"],
  },
  {
    slug: "st-johns",
    name: "St. Johns",
    state: "FL",
    region: "St. Johns County",
    isPrimary: false,
    lat: 30.0819,
    lng: -81.5473,
    description:
      "Fast-growing St. Johns communities need reliable trades for move-in upgrades, warranty repairs, and whole-home paint.",
    highlights: [
      "New-home punch list support",
      "Whole-house color updates",
      "Garage floor and driveway cleaning",
    ],
    content: [
      "Builders sometimes leave nail pops and seam telegraphing— we flatten and retexture to builder standards or better.",
      "Open-concept homes need consistent roller technique to avoid hatbanding at long wall runs.",
    ],
    nearbyAreas: ["Durbin", "Julington Creek", "Rivertown approaches"],
  },
  {
    slug: "green-cove-springs",
    name: "Green Cove Springs",
    state: "FL",
    region: "Clay County",
    isPrimary: false,
    lat: 29.9919,
    lng: -81.6782,
    description:
      "Historic homes and river breezes mean varied substrates. We balance preservation goals with modern paint systems.",
    highlights: [
      "Sensitive prep on older siding",
      "Interior updates for historic floor plans",
      "Concrete cleaning for river-adjacent properties",
    ],
    content: [
      "Lead-safe practices may apply on pre-1978 trim—ask during estimate if disturbance is planned.",
      "Pressure washing helps lifting mildew from shaded north faces before repainting.",
    ],
    nearbyAreas: ["Spring Park", "Historic downtown", "Penney Farms approaches"],
  },
  {
    slug: "baldwin",
    name: "Baldwin",
    state: "FL",
    region: "Duval County",
    isPrimary: false,
    lat: 30.0741,
    lng: -81.9754,
    description:
      "Western Duval projects often include metal shops, outbuildings, and homes on larger parcels. We plan water access and power for equipment.",
    highlights: [
      "Outbuilding washes and coatings",
      "Dust-conscious interior sanding",
      "Flexible scheduling for rural driveways",
    ],
    content: [
      "Gravel drives kick dust—masking and daily cleanup keep interiors protected.",
      "Accessory structures may need rust-inhibitive primers before topcoats.",
    ],
    nearbyAreas: ["US-90 corridor", "Maxville", "Macclenny approaches"],
  },
];

export const primaryLocation = locations.find((l) => l.isPrimary) ?? locations[0];
