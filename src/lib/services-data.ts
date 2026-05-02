import { PRESSURE_WASH_PROMO } from "@/lib/site-config";

export interface ServiceData {
  slug: string;
  title: string;
  subtitle: string;
  price: string;
  image: string;
  description: string;
  features: string[];
  process: { step: string; desc: string }[];
}

/**
 * Service media provided in `public/services` with exact filenames.
 * URL-encoded so spaces and ampersands resolve correctly in browser src attributes.
 */
const serviceImage = {
  drywall: "/services/Drywall.jpg",
  drywallFinish: "/services/Drywall Finish.jpg",
  interiorExteriorPainting: "/services/Interior & Exterior Paint.jpg",
  bathroomRemodeling: "/services/Bathroom Remodeling.jpg",
  flooring: "/services/flooring installations.jpg",
  pressureWashing: "/services/Pressure Washing.jpg",
} as const;

export const services: ServiceData[] = [
  {
    slug: "drywall",
    title: "Drywall",
    subtitle: "Install, repair, and smooth walls & ceilings",
    price: "Free estimate",
    image: serviceImage.drywall,
    description:
      "We hang, tape, and finish drywall for new construction, additions, and repairs across Jacksonville. Our crew focuses on flat seams, crisp corners, and surfaces that are ready for primer and paint—without callbacks.",
    features: [
      "New drywall installation and patching",
      "Taping, mudding, and sanding to a paint-ready finish",
      "Texture matching and skim coating",
      "Water damage and crack repairs",
      "Protection of floors and furnishings while we work",
      "Clear walkthrough before we call the job complete",
    ],
    process: [
      { step: "On-site assessment", desc: "We review scope, moisture issues, and the finish level you need." },
      { step: "Prep & protection", desc: "Floors and adjacent rooms are protected; dust is controlled." },
      { step: "Install & finish", desc: "Boards, tape, mud, and sand—built to a uniform surface." },
      { step: "Final detail", desc: "Touch-ups, primer readiness check, and handoff for paint or trim." },
    ],
  },
  {
    slug: "drywall-finish",
    title: "Drywall Finish",
    subtitle: "Level-five ready surfaces for premium paint",
    price: "Free estimate",
    image: serviceImage.drywallFinish,
    description:
      "When walls need to look flawless under natural light, finish work matters. We build up coats, feather edges, and sand to consistent smoothness so your color and sheen look even from every angle.",
    features: [
      "Skim coating and high-end finishing",
      "Sanding for uniform sheen under bright light",
      "Corner and outlet precision",
      "Spot repairs that blend with existing work",
      "Coordination with painters on schedule",
      "Quality check before turnover",
    ],
    process: [
      { step: "Surface audit", desc: "Identify high-light walls, imperfections, and client expectations." },
      { step: "Build coats", desc: "Layer compound strategically to erase seams and bumps." },
      { step: "Sand & refine", desc: "Progressive sanding for a uniform plane." },
      { step: "Painter-ready sign-off", desc: "We confirm the substrate matches your paint plan." },
    ],
  },
  {
    slug: "interior-exterior-painting",
    title: "Interior & Exterior Paint",
    subtitle: "Clean lines, durable coatings, curb appeal",
    price: "Free estimate",
    image: serviceImage.interiorExteriorPainting,
    description:
      "Interior and exterior painting that holds up to Florida humidity and sun. We prep properly—washing, caulking, priming where needed—then apply coatings suited to each surface for lasting color and protection.",
    features: [
      "Full interior repaints and accent walls",
      "Exterior pressure wash prep (see pressure washing service)",
      "Cabinet and trim detailing available",
      "Product guidance for kitchens, baths, and exteriors",
      "Neat jobsites and daily cleanup",
      "Final inspection with you",
    ],
    process: [
      { step: "Color & product plan", desc: "Sheen, primer, and coating system matched to each area." },
      { step: "Prep", desc: "Wash, scrape, sand, mask, and protect—prep drives longevity." },
      { step: "Application", desc: "Even coats, sharp cut lines, and manufacturer-correct recoat times." },
      { step: "Walkthrough", desc: "Touch-ups addressed before we close the project." },
    ],
  },
  {
    slug: "bathroom-remodeling",
    title: "Bathroom Remodeling",
    subtitle: "Functional layouts with water-tight finishes",
    price: "Free estimate",
    image: serviceImage.bathroomRemodeling,
    description:
      "From refresh to full gut-and-rebuild, we coordinate drywall, paint, flooring transitions, and fixture placements so your bathroom performs as well as it looks. We prioritize moisture management and clean detailing.",
    features: [
      "Demo, framing, and drywall as needed",
      "Water-resistant backer and finish systems",
      "Tile-ready substrates coordinated with your tile pro",
      "Vanity, lighting, and accessory layout support",
      "Ventilation and caulking details",
      "Phased scheduling to restore usability quickly",
    ],
    process: [
      { step: "Design & scope", desc: "Fixture locations, finishes, and timeline aligned to your budget." },
      { step: "Protection & demo", desc: "Contain dust; remove only what the plan requires." },
      { step: "Build & finish", desc: "Structure, surfaces, and paint path in the right order." },
      { step: "Punch list", desc: "Hardware, sealant, and operation checks before completion." },
    ],
  },
  {
    slug: "flooring",
    title: "Flooring",
    subtitle: "Installations that sit flat and stay quiet",
    price: "Free estimate",
    image: serviceImage.flooring,
    description:
      "We install and replace flooring with attention to subfloor flatness, transitions, and expansion—whether you choose LVP, laminate, or other materials suited to your space. The goal is a stable floor that looks intentional at every doorway.",
    features: [
      "Subfloor assessment and minor prep",
      "Plank layout for best visual flow",
      "Transitions and trim pieces installed neatly",
      "Moisture considerations for Florida climates",
      "Furniture move coordination by request",
      "Care instructions at project end",
    ],
    process: [
      { step: "Measure & acclimate", desc: "Materials acclimate; layout is planned for minimal waste." },
      { step: "Prep the substrate", desc: "Leveling and repairs so planks perform long-term." },
      { step: "Install", desc: "Manufacturer-stagger patterns and secure locking or adhesion." },
      { step: "Details", desc: "Base, quarter-round, and transition strips finished cleanly." },
    ],
  },
  {
    slug: "pressure-washing",
    title: "Pressure Washing",
    subtitle: "Safer, brighter exteriors and walkways",
    price: "Free estimate",
    image: serviceImage.pressureWashing,
    description:
      "Remove mildew, pollen, and grime from siding, concrete, and entryways. Correct pressure and detergents help protect surfaces while restoring curb appeal before paint or listing photos.",
    features: [
      "House washing and driveway cleaning",
      "Decks, patios, and pool enclosures",
      "Soft-wash techniques where appropriate",
      "Prep for exterior painting projects",
      PRESSURE_WASH_PROMO,
      "Post-clean walkthrough",
    ],
    process: [
      { step: "Surface review", desc: "We identify delicate areas, plants, and drainage." },
      { step: "Prep", desc: "Plants and fixtures protected; detergents chosen for the substrate." },
      { step: "Wash", desc: "Controlled pressure and technique to lift buildup safely." },
      { step: "Rinse & inspect", desc: "Even results verified before we pack up." },
    ],
  },
];
