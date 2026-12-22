// All site copy and portfolio data. Edit here; components read from this file.

export type ProjectCategory = "Residential" | "Workplace & Hospitality";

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
  /** Landscape source photo (used for gallery widths). */
  landscape?: boolean;
};

export const projects: Project[] = [
  {
    slug: "travertine-kitchen",
    title: "The Travertine Kitchen",
    category: "Residential",
    city: "[CITY]",
    meta: "Residence · Kitchen & dining · Turnkey",
    image: "/images/kitchen.jpg",
    alt: "Smoked oak kitchen with a travertine island and brass pendants",
    story:
      "Handle-less smoked oak, a waterfall island in honed travertine and brass pendants hung low for warmth. [PROJECT STORY]",
  },
  {
    slug: "linen-walnut-suite",
    title: "Linen & Walnut Suite",
    category: "Residential",
    city: "[CITY]",
    meta: "Villa · Primary bedroom · Bespoke joinery",
    image: "/images/bedroom.jpg",
    alt: "Bedroom with a linen headboard wall and walnut niches",
    story:
      "An upholstered linen wall, walnut niches with concealed light and layered bedding in oat and olive. [PROJECT STORY]",
  },
  {
    slug: "house-of-light",
    title: "House of Light",
    category: "Residential",
    city: "[CITY]",
    meta: "Residence · Full interior · Lighting design",
    image: "/images/hero-living.jpg",
    alt: "Double-height living room with a fluted walnut wall and fireplace",
    story:
      "A double-height room in limestone and fluted walnut, planned around how the afternoon sun moves. [PROJECT STORY]",
    focus: "38% 50%",
    landscape: true,
  },
  {
    slug: "olive-dining-room",
    title: "The Olive Dining Room",
    category: "Residential",
    city: "[CITY]",
    meta: "Residence · Dining · Lighting design",
    image: "/images/dining.jpg",
    alt: "Dining room with olive plaster walls, a round walnut table and a brass chandelier",
    story:
      "Olive lime-plaster walls, a round walnut table and a sculptural brass chandelier for long dinners. [PROJECT STORY]",
  },
  {
    slug: "stone-bath-retreat",
    title: "Stone Bath Retreat",
    category: "Residential",
    city: "[CITY]",
    meta: "Villa · Primary bath · Stone work",
    image: "/images/bath.jpg",
    alt: "Bathroom with a freestanding stone tub and a lit arched niche",
    story:
      "A freestanding stone tub, travertine throughout and an arched niche washed in warm light. [PROJECT STORY]",
  },
  {
    slug: "arch-house-foyer",
    title: "Arch House Foyer",
    category: "Residential",
    city: "[CITY]",
    meta: "Residence · Entrance & stair · Joinery",
    image: "/images/foyer.jpg",
    alt: "Entrance foyer with a curved limestone staircase and arched door",
    story:
      "A curved limestone stair and a single walnut console — an entrance that slows you down. [PROJECT STORY]",
  },
  {
    slug: "walnut-study",
    title: "The Walnut Study",
    category: "Workplace & Hospitality",
    city: "[CITY]",
    meta: "Private office · Library · Bespoke joinery",
    image: "/images/study.jpg",
    alt: "Study with walnut bookshelves, a leather lounge chair and a stone desk",
    story:
      "Floor-to-ceiling walnut shelving, a stone desk and deep olive walls for focused work. [PROJECT STORY]",
    focus: "30% 50%",
    landscape: true,
  },
  {
    slug: "olive-lounge",
    title: "The Olive Lounge",
    category: "Workplace & Hospitality",
    city: "[CITY]",
    meta: "Boutique hotel · Lounge & bar",
    image: "/images/lounge.jpg",
    alt: "Hotel lounge with olive velvet sofas, walnut walls and a brass bar",
    story:
      "Olive velvet, walnut panelling and a brass-and-marble bar — a lounge with the calm of a home. [PROJECT STORY]",
    focus: "35% 50%",
    landscape: true,
  },
];

/** A run of text; accent runs are set in the serif italic. */
export const projectFilters = ["All", "Residential", "Workplace & Hospitality"] as const;
export type ProjectFilter = (typeof projectFilters)[number];

export type Segment = { text: string; accent?: boolean };

export type Service = {
  id: string;
  title: string;
  /** Two short lines shown in the service panel. */
  tagline: [string, string];
  statement: Segment[];
  body: string;
  points: string[];
  image: string;
  thumb: string;
};

export const services: Service[] = [
  {
    id: "interiors",
    title: "Interiors",
    tagline: ["Rooms made", "for everyday life"],
    statement: [
      { text: "Every room starts with how you live in it, then each surface and seam is drawn to " },
      { text: "fit.", accent: true },
    ],
    body: "Complete interiors for homes, workplaces and hospitality: space planning, bespoke joinery, lighting, materials, furniture and styling, delivered turnkey.",
    points: ["Residences & villas", "Kitchens & joinery", "Offices & lounges", "Lighting & styling"],
    image: "/images/lounge.jpg",
    thumb: "/images/kitchen.jpg",
  },
  {
    id: "design",
    title: "Design",
    tagline: ["Drawings you", "can build from"],
    statement: [
      { text: "A brief becomes layouts, 3D views and drawings you can " },
      { text: "build from.", accent: true },
    ],
    body: "Architectural and spatial design: concept, layouts, 3D visualisation and detailed working drawings.",
    points: ["Concept & layouts", "3D visualisation", "Working drawings", "Material palettes"],
    image: "/images/study.jpg",
    thumb: "/images/materials.jpg",
  },
  {
    id: "construction",
    title: "Construction",
    tagline: ["One site team,", "foundation to keys"],
    statement: [
      { text: "One site team from foundation to " },
      { text: "handover", accent: true },
      { text: ", so the finished space matches the " },
      { text: "drawing.", accent: true },
    ],
    body: "Civil work, renovation and build, with one accountable site team from the first day on site to the keys.",
    points: ["Civil work", "Renovation", "Site management", "Handover"],
    image: "/images/foyer.jpg",
    thumb: "/images/bath.jpg",
  },
];

export const projectsStatement: Segment[] = [
  { text: "Homes, workplaces and hospitality, " },
  { text: "drawn and built", accent: true },
  { text: " by one " },
  { text: "studio.", accent: true },
];

export const processSteps = [
  { numeral: "I", title: "Listen", body: "A site visit and an unhurried conversation about how you live, work and host." },
  { numeral: "II", title: "Concept & materials", body: "Layouts, 3D views and a physical material palette you can hold." },
  { numeral: "III", title: "Detail & estimate", body: "Working drawings and a transparent, itemised budget — no surprises later." },
  { numeral: "IV", title: "Build & handover", body: "Our site team delivers, styles every shelf and hands you the keys." },
] as const;

export const projectTypes = [
  "Interiors",
  "Design",
  "Construction",
  "Design + build (all three)",
] as const;
