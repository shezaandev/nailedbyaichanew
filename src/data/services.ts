export interface Service {
  id: string;
  name: string;
  duration: string;
  price: number;
  badge: string; // e.g. SIGNATURE, CLASSIC, POPULAR
  category: string; // e.g. NATURAL NAILS, CREATIVE, LUXURY
  description: string;
  tags: string[]; // for filtering: 'Sets & Extensions', 'Infills & Maintenance', 'Builder Gel', 'Design Sets'
  includes: string[];
}

export interface AddOn {
  id: string;
  name: string;
  duration: string;
  price: number;
  description: string;
}

export const services: Service[] = [
  {
    id: "gel-x-infills",
    name: "Gel X Infills",
    duration: "1 hr",
    price: 70,
    badge: "SIGNATURE",
    category: "MAINTENANCE",
    description: "Expertly filled extensions keeping your Gel-X sets looking seamless, durable, and perfectly shaped.",
    tags: ["Infills & Maintenance"],
    includes: ["File prep & shaping", "Cuticle prep", "Gel top coat"]
  },
  {
    id: "acrylic-full-set",
    name: "Acrylic Full Set",
    duration: "1 hr 30 min",
    price: 60,
    badge: "CLASSIC",
    category: "EXTENSIONS",
    description: "Classic premium acrylic extensions tailored to your desired length and shape. Sleek, strong, and stunning.",
    tags: ["Sets & Extensions"],
    includes: ["File prep & shaping", "Cuticle prep", "Choice of Gel polish"]
  },
  {
    id: "acrylic-infill",
    name: "Acrylic Infill",
    duration: "1 hr 30 min",
    price: 55,
    badge: "MAINTENANCE",
    category: "MAINTENANCE",
    description: "Recommended every 2-3 weeks to fill growth, restore structure, and maintain flawless strength.",
    tags: ["Infills & Maintenance"],
    includes: ["File prep & shaping", "Cuticle prep", "Fresh Gel color"]
  },
  {
    id: "rebalance",
    name: "Rebalance",
    duration: "1 hr 45 min",
    price: 60,
    badge: "RECOMMENDED",
    category: "MAINTENANCE",
    description: "Complete re-centering of your nail's apex and structure. Perfect for long acrylic sets with extended growth.",
    tags: ["Infills & Maintenance"],
    includes: ["Structure adjustment", "Apex correction", "Cuticle tidy", "Gel finish"]
  },
  {
    id: "biab-builder-gel",
    name: "BIAB – Builder Gel",
    duration: "1 hr",
    price: 55,
    badge: "NATURAL NAILS",
    category: "STRENGTHENING",
    description: "Builder in a Bottle. Ideal for growing out strong natural nails. Extremely durable structure gel.",
    tags: ["Builder Gel"],
    includes: ["Cuticle care", "BIAB application", "Nail strengthening treatment"]
  },
  {
    id: "biab-infill",
    name: "BIAB – Builder Gel Infill",
    duration: "50 min",
    price: 45,
    badge: "MAINTENANCE",
    category: "MAINTENANCE",
    description: "Quick and beautiful re-fill of builder gel to maintain natural nail strength and curve.",
    tags: ["Infills & Maintenance", "Builder Gel"],
    includes: ["Outgrowth leveling", "Cuticle tidy", "BIAB re-fill"]
  },
  {
    id: "gel-x-set",
    name: "Gel X Set",
    duration: "1 hr 30 min",
    price: 80,
    badge: "POPULAR",
    category: "EXTENSIONS",
    description: "Full set of premium soft-gel extension tips. Feels lightweight, looks naturally thin, and offers incredible strength.",
    tags: ["Sets & Extensions"],
    includes: ["Gentle surface prep", "Full-cover tip application", "Gel color overlay"]
  },
  {
    id: "full-set-basic",
    name: "Full Set – Basic Designs",
    duration: "2 hr",
    price: 80,
    badge: "CREATIVE",
    category: "DESIGN SET",
    description: "A complete set featuring beautiful elegant basic art like French tips, simple flowers, aura, or subtle glitters.",
    tags: ["Sets & Extensions", "Design Sets"],
    includes: ["Full nail prep", "Acrylic or Gel-X full set", "Minimalist custom nail art"]
  },
  {
    id: "full-set-boujee",
    name: "Full Set – Boujee Designs",
    duration: "2 hr",
    price: 100,
    badge: "LUXURY",
    category: "DESIGN SET",
    description: "The ultimate showstopper. Intricate hand-painted nail art, multi-texture designs, 3D elements, and statement charms.",
    tags: ["Sets & Extensions", "Design Sets"],
    includes: ["Full bespoke prep", "Extensions", "Advanced hand-painted art & charms"]
  }
];

export const addOns: AddOn[] = [
  {
    id: "builder-gel-design",
    name: "Builder Gel with Design Set",
    duration: "5 min",
    price: 0,
    description: "Complementary custom basic nail art session when choosing a brand new BIAB builder set."
  },
  {
    id: "gel-x-design",
    name: "Gel X with Design Set",
    duration: "5 min",
    price: 0,
    description: "Complementary basic accent art or glitter overlay included with your brand new Gel-X full set booking."
  },
  {
    id: "soak-off",
    name: "Soak Off Old/Current Set",
    duration: "35 min",
    price: 20,
    description: "Safe, healthy, non-destructive removal of your current set to prepare for fresh, clean nails."
  }
];
