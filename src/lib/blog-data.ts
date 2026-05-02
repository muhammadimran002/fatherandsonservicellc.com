import { BUSINESS_NAME } from "@/lib/site-config";

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  cardImage: string;
  heroImage: string;
  images: string[];
  content: string[];
}

/**
 * Blog media provided in `public/blogs` with exact filenames.
 * URL-encoded so spaces and punctuation resolve correctly in browser src attributes.
 */
const blogImage = {
  drywallMoisture: "/blogs/Drywall Moisture.jpg",
  exteriorPaintPrep: "/blogs/Exterior Paint Prep That Survives Florida Sun.jpg",
  bathroomRemodelSequence:
    "/blogs/Bathroom Remodel Sequence Drywall, Paint, Then Accessories.jpg",
} as const;

export const blogPosts: BlogPost[] = [
  {
    slug: "drywall-moisture-jacksonville",
    title: "Drywall Moisture in Jacksonville: What to Fix First",
    excerpt:
      "Humid air and quick storms can hide slow leaks behind paint. Learn what to inspect before mudding, taping, and repainting.",
    date: "January 8, 2026",
    author: BUSINESS_NAME,
    cardImage: blogImage.drywallMoisture,
    heroImage: blogImage.drywallMoisture,
    images: [],
    content: [
      "Jacksonville’s humidity keeps drywall paper receptive to moisture long after a leak appears “dry.” Before skim coating or painting, confirm the cavity is ventilated, the source is repaired, and stained facing paper is sealed or replaced.",
      "Blistered tape at seams often traces to bathroom exhaust run times that are too short or ducts that terminate in the attic. Fixing airflow is as important as re-taping.",
      "When mold is suspected, follow remediation guidance and do not simply paint over active growth. After clearance, use primers designed to lock residual stains.",
      "If you are unsure, schedule a walkthrough—we map repairs so finishes last the first time.",
    ],
  },
  {
    slug: "exterior-paint-prep-florida",
    title: "Exterior Paint Prep That Survives Florida Sun",
    excerpt:
      "Pressure washing, caulking, and primer choice matter more than the topcoat color. Here is the sequence pros use before rolling.",
    date: "February 2, 2026",
    author: BUSINESS_NAME,
    cardImage: blogImage.exteriorPaintPrep,
    heroImage: blogImage.exteriorPaintPrep,
    images: [],
    content: [
      "UV breaks down caulk lines first. Walk the perimeter and probe failing joints at windows, fascia, and penetrations. Replace sealant before washing so detergents do not soak open gaps.",
      "Wash with controlled pressure—soft wash on siding reduces the risk of etching and water intrusion. Let substrates dry to manufacturer guidance before primer.",
      "Spot-prime bare wood and repaired stucco; use bonding primers where chalky pigment remains after washing.",
      "Plan recoats early in the day when possible so films can level before intense afternoon heat.",
    ],
  },
  {
    slug: "bathroom-remodel-sequence",
    title: "Bathroom Remodel Sequence: Drywall, Paint, Then Accessories",
    excerpt:
      "Skipping steps costs time. Follow a trades-friendly order to protect finishes and keep your bathroom usable longer.",
    date: "March 18, 2026",
    author: BUSINESS_NAME,
    cardImage: blogImage.bathroomRemodelSequence,
    heroImage: blogImage.bathroomRemodelSequence,
    images: [],
    content: [
      "Rough-in plumbing and electrical first, then close walls with moisture-appropriate board in wet zones. Tape and mud to your paint sheen plan—higher sheen shows imperfections sooner.",
      "Prime and paint ceilings before walls when possible; mask fixtures once permanent lighting is stable.",
      "Install vanities and mirrors after protective paper is removed but before final hardware if walls need touch-ups.",
      "Final caulking at tubs and joints should use mold-resistant products and tooling that leaves smooth concave beads.",
    ],
  },
];
