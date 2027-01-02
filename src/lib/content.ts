// All site copy and portfolio data. Edit here; components read from this file.
// Project names, cities and photos are samples until the studio's own renders are added.

export type ProjectCategory = "Residential";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  city: string;
  meta: string;
  image: string;
  alt: string;
  story: string;
  /** CSS object-position for the card crop. */
  focus?: string;
};

export const projects: Project[] = [
  {
    slug: "kesara-entry",
    title: "Kesara Entry",
    category: "Residential",
    city: "City",
    meta: "Residence · Entrance & living · Lighting design",
    image: "/images/hero-living.jpg",
    alt: "Double-height living room with tall windows, a staircase and a sculptural chandelier",
    story: "A double-height room in limestone and fluted walnut, planned around how the afternoon sun moves.",
    focus: "32% 50%",
  },
  {
    slug: "kesara-kitchen",
    title: "Kesara Kitchen",
    category: "Residential",
    city: "City",
    meta: "Residence · Kitchen & dining · Turnkey",
    image: "/images/kitchen.jpg",
    alt: "Kitchen with a grey stone island, tall wooden cabinets and a large window",
    story: "Handle-less smoked oak, a waterfall island in honed stone and pendants hung low for warmth.",
  },
  {
    slug: "dining-room",
    title: "Dining room",
    category: "Residential",
    city: "City",
    meta: "Residence · Dining · Lighting design",
    image: "/images/dining.jpg",
    alt: "Dining room with a dark table, pale upholstered chairs and a ring chandelier",
    story: "Soft plaster walls, a round walnut table and a sculptural chandelier for long dinners.",
  },
  {
    slug: "stone-bath",
    title: "Stone bath",
    category: "Residential",
    city: "City",
    meta: "Villa · Primary bath · Stone work",
    image: "/images/bath.jpg",
    alt: "Bathroom with a copper freestanding tub, a stone floor and an open skylight",
    story: "A freestanding tub on crazy-paved stone under an open skylight.",
  },
  {
    slug: "study",
    title: "Study",
    category: "Residential",
    city: "City",
    meta: "Residence · Study · Bespoke joinery",
    image: "/images/study.jpg",
    alt: "Study with built-in shelves and deep green walls, seen through a dark doorway",
    story: "Built-in shelving, a stone desk and deep olive walls for focused work at home.",
  },
];

/** Project shown as a placeholder tile until its image is ready. */
export const placeholderProject = { title: "Hampi Elevation", city: "City", note: "Hampi elevation image goes here" };

export const projectFilters = ["All", "Residential"] as const;
export type ProjectFilter = (typeof projectFilters)[number];

export type Service = {
  id: string;
  title: string;
  body: string;
  points: string[];
  image: string;
  alt: string;
};

export const services: Service[] = [
  {
    id: "design",
    title: "Design",
    body: "Architectural and spatial design, worked out before site work begins.",
    points: ["Concept and layouts", "3D visualisation", "Working drawings", "Material palettes"],
    image: "/images/materials.jpg",
    alt: "Stone, fabric and veneer samples laid out on a table",
  },
  {
    id: "construction",
    title: "Construction",
    body: "One accountable site team from the first day to the keys.",
    points: ["Civil work", "Renovation", "Site management", "Handover"],
    image: "/images/foyer.jpg",
    alt: "Arched opening onto a curved white staircase",
  },
  {
    id: "interiors",
    title: "Interiors",
    body: "Complete interiors for homes and workspaces, delivered turnkey.",
    points: ["Space planning", "Bespoke joinery", "Lighting and materials", "Furniture and styling"],
    image: "/images/lounge.jpg",
    alt: "Wood-panelled lounge with curved teal velvet sofas and table lamps",
  },
];

export const processSteps = [
  { title: "Listen", body: "A site visit and an unhurried conversation about your needs and your budget." },
  { title: "Proposal", body: "What suits you and your space, along with our fees." },
  { title: "Concept and materials", body: "Layouts, 3D views and a physical material palette you can hold." },
  { title: "Detail and estimate", body: "Working drawings and a transparent, itemised budget." },
  { title: "Build and handover", body: "Our team builds, finishes and hands you the keys." },
] as const;

export const projectTypes = ["Design", "Construction", "Interiors", "Design, construction and interiors (all three)"] as const;
