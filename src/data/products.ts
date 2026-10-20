import bag1 from "@/assets/bag-1.jpg";
import bag2 from "@/assets/bag-2.jpg";
import bag3 from "@/assets/bag-3.jpg";
import bag4 from "@/assets/bag-4.jpg";
import bag5 from "@/assets/bag-5.jpg";
import bag6 from "@/assets/bag-6.jpg";
import bag7 from "@/assets/bag-7.jpg";
import bag8 from "@/assets/bag-8.jpg";
import detail from "@/assets/detail.jpg";
import craft from "@/assets/craft.jpg";
import about from "@/assets/about.jpg";

export type BagType = "Crossbody" | "Tote" | "Shoulder" | "Clutch" | "Mini" | "Handbag";
export type Material = "Genuine Leather" | "Vegan Leather" | "Suede" | "Saffiano" | "Canvas & Leather";
export type Badge = "New" | "Bestseller" | "Limited";

export interface Product {
  id: string;
  slug: string;
  name: string;
  type: BagType;
  material: Material;
  colors: { name: string; hex: string }[];
  price: number;
  compareAtPrice?: number;
  description: string;
  details: string[];
  dimensions: string;
  careInstructions: string;
  sku: string;
  stock: number;
  rating: number;
  reviewCount: number;
  badges: Badge[];
  images: string[];
}

const care = {
  leather:
    "Store in the dust bag provided, stuffed lightly to hold its shape. Keep away from direct sunlight and moisture. Condition with a neutral leather cream every three to four months.",
  suede:
    "Brush gently with a soft suede brush in one direction. Avoid water and oils; treat with a suede protector before first use. Store upright in the dust bag.",
  saffiano:
    "Wipe with a soft, dry cloth. The cross-hatched finish resists scratches and light moisture. Avoid solvents and alcohol-based cleaners.",
  vegan:
    "Wipe clean with a damp cloth and mild soap, then dry naturally. Do not expose to heat sources. Store away from sharp objects.",
  canvas:
    "Spot clean canvas with a damp cloth. Condition leather trims sparingly. Allow to air dry fully before storing in the dust bag.",
};

export const products: Product[] = [
  {
    id: "p01", slug: "amara-top-handle", name: "Amara Top Handle", type: "Handbag", material: "Genuine Leather",
    colors: [{ name: "Cognac", hex: "#9A5B32" }, { name: "Noir", hex: "#1E1B19" }],
    price: 48500, description: "A sculpted top-handle bag with a softly trapezoid silhouette and our signature turn-lock. Composed enough for the boardroom, quietly striking at dinner.",
    details: ["Full-grain calf leather", "Brushed gold turn-lock closure", "Detachable shoulder strap", "Suede-lined interior with slip pocket"],
    dimensions: "W 27 × H 21 × D 11 cm. Handle drop 9 cm. Strap drop 52 cm.",
    careInstructions: care.leather, sku: "HNV-AMR-001", stock: 6, rating: 4.9, reviewCount: 48, badges: ["Bestseller"],
    images: [bag1, detail, about, craft],
  },
  {
    id: "p02", slug: "noor-crossbody", name: "Noor Crossbody", type: "Crossbody", material: "Genuine Leather",
    colors: [{ name: "Noir", hex: "#1E1B19" }, { name: "Cognac", hex: "#9A5B32" }],
    price: 32500, description: "A clean-lined flap crossbody sized for the essentials. The adjustable strap sits comfortably across the body or on the shoulder.",
    details: ["Smooth calf leather", "Polished clasp closure", "Adjustable strap", "Two interior compartments"],
    dimensions: "W 23 × H 16 × D 7 cm. Strap drop adjustable 50–60 cm.",
    careInstructions: care.leather, sku: "HNV-NOR-002", stock: 14, rating: 4.8, reviewCount: 72, badges: ["Bestseller"],
    images: [bag2, about, detail, bag1],
  },
  {
    id: "p03", slug: "seher-tote", name: "Seher Tote", type: "Tote", material: "Genuine Leather",
    colors: [{ name: "Ivory", hex: "#E9E0CF" }, { name: "Taupe", hex: "#8A7A6A" }],
    price: 54000, description: "An unstructured tote in supple pebbled leather that softens beautifully with wear. Room for a laptop, a scarf, and the day ahead.",
    details: ["Pebbled full-grain leather", "Open top with magnetic snap", "Removable zip pouch", "Fits a 13-inch laptop"],
    dimensions: "W 38 × H 30 × D 15 cm. Handle drop 24 cm.",
    careInstructions: care.leather, sku: "HNV-SHR-003", stock: 9, rating: 4.9, reviewCount: 39, badges: ["New"],
    images: [bag3, craft, detail, bag7],
  },
  {
    id: "p04", slug: "zoya-mini-chain", name: "Zoya Mini Chain", type: "Mini", material: "Suede",
    colors: [{ name: "Mushroom", hex: "#8F7E6E" }, { name: "Sand", hex: "#C8B08F" }],
    price: 27500, description: "A jewel-like mini in velvet suede, finished with a curb chain that converts from shoulder to crossbody.",
    details: ["Italian calf suede", "Push-lock closure", "Convertible curb chain", "Leather-lined interior"],
    dimensions: "W 17 × H 13 × D 7 cm. Chain drop 26 / 50 cm.",
    careInstructions: care.suede, sku: "HNV-ZYA-004", stock: 3, rating: 4.7, reviewCount: 26, badges: ["New", "Limited"],
    images: [bag4, detail, craft, bag2],
  },
  {
    id: "p05", slug: "inaya-envelope-clutch", name: "Inaya Envelope Clutch", type: "Clutch", material: "Saffiano",
    colors: [{ name: "Blush", hex: "#C9A48E" }, { name: "Noir", hex: "#1E1B19" }],
    price: 18500, description: "An elongated envelope clutch in scratch-resistant saffiano. Slim enough for an evening, generous enough for your phone and keys.",
    details: ["Cross-grain saffiano leather", "Magnetic flap closure", "Engraved H monogram", "Card slots inside"],
    dimensions: "W 28 × H 15 × D 3 cm.",
    careInstructions: care.saffiano, sku: "HNV-INY-005", stock: 18, rating: 4.8, reviewCount: 54, badges: ["Bestseller"],
    images: [bag5, detail, about, bag4],
  },
  {
    id: "p06", slug: "mehr-crescent-hobo", name: "Mehr Crescent Hobo", type: "Shoulder", material: "Genuine Leather",
    colors: [{ name: "Espresso", hex: "#4A3022" }, { name: "Cognac", hex: "#9A5B32" }],
    price: 42000, description: "A fluid crescent that curves gently against the body. Cut from a single hide panel for an uninterrupted line.",
    details: ["Nappa calf leather", "Top zip closure", "Adjustable knotted strap", "Interior zip pocket"],
    dimensions: "W 34 × H 22 × D 9 cm. Strap drop 22–26 cm.",
    careInstructions: care.leather, sku: "HNV-MHR-006", stock: 11, rating: 4.9, reviewCount: 61, badges: ["Bestseller"],
    images: [bag6, craft, detail, bag1],
  },
  {
    id: "p07", slug: "laila-canvas-tote", name: "Laila Canvas Tote", type: "Tote", material: "Canvas & Leather",
    colors: [{ name: "Natural / Tan", hex: "#D8CBB4" }],
    price: 29500, description: "Heavy cotton canvas framed in vegetable-tanned leather. A weekend tote built for Lahore farmers' markets and long drives north.",
    details: ["Coated cotton canvas", "Vegetable-tanned leather trims", "Contrast saddle stitching", "Interior zip pocket"],
    dimensions: "W 40 × H 30 × D 14 cm. Handle drop 25 cm.",
    careInstructions: care.canvas, sku: "HNV-LLA-007", stock: 20, rating: 4.7, reviewCount: 33, badges: ["New"],
    images: [bag7, craft, bag3, detail],
  },
  {
    id: "p08", slug: "rida-shoulder-bag", name: "Rida Shoulder Bag", type: "Shoulder", material: "Vegan Leather",
    colors: [{ name: "Olive", hex: "#6B6B43" }, { name: "Stone", hex: "#BDB2A2" }],
    price: 21500, description: "A structured shoulder bag in a plant-based leather alternative with a refined matte finish and a slim, comfortable strap.",
    details: ["Plant-based vegan leather", "Top zip closure", "Gold-tone hardware", "Microfibre lining"],
    dimensions: "W 26 × H 18 × D 8 cm. Strap drop 21 cm.",
    careInstructions: care.vegan, sku: "HNV-RDA-008", stock: 15, rating: 4.6, reviewCount: 22, badges: ["New"],
    images: [bag8, detail, craft, bag6],
  },
  {
    id: "p09", slug: "hira-saffiano-crossbody", name: "Hira Saffiano Crossbody", type: "Crossbody", material: "Saffiano",
    colors: [{ name: "Noir", hex: "#1E1B19" }, { name: "Blush", hex: "#C9A48E" }],
    price: 26500, compareAtPrice: 31000, description: "A compact camera-style crossbody in durable saffiano. Built for travel days and everything in between.",
    details: ["Saffiano calf leather", "Double zip compartments", "Webbed adjustable strap", "Protective metal feet"],
    dimensions: "W 21 × H 14 × D 7 cm. Strap drop 48–58 cm.",
    careInstructions: care.saffiano, sku: "HNV-HRA-009", stock: 8, rating: 4.7, reviewCount: 19, badges: [],
    images: [bag2, bag5, detail, about],
  },
  {
    id: "p10", slug: "sana-suede-shoulder", name: "Sana Suede Shoulder", type: "Shoulder", material: "Suede",
    colors: [{ name: "Sand", hex: "#C8B08F" }, { name: "Mushroom", hex: "#8F7E6E" }],
    price: 34500, description: "A softly slouched shoulder bag in brushed suede. Tactile, warm, and quietly confident.",
    details: ["Calf suede", "Magnetic closure", "Leather-wrapped handle", "Interior slip pocket"],
    dimensions: "W 30 × H 20 × D 10 cm. Strap drop 23 cm.",
    careInstructions: care.suede, sku: "HNV-SNA-010", stock: 7, rating: 4.8, reviewCount: 17, badges: [],
    images: [bag4, bag6, craft, detail],
  },
  {
    id: "p11", slug: "alina-evening-clutch", name: "Alina Evening Clutch", type: "Clutch", material: "Genuine Leather",
    colors: [{ name: "Noir", hex: "#1E1B19" }, { name: "Cognac", hex: "#9A5B32" }],
    price: 22000, description: "A minimal frame clutch in polished calf with a concealed chain, for weddings, dinners, and the long evenings in between.",
    details: ["Polished calf leather", "Hidden magnetic frame", "Tuck-away chain strap", "Satin lining"],
    dimensions: "W 24 × H 13 × D 5 cm. Chain drop 55 cm.",
    careInstructions: care.leather, sku: "HNV-ALN-011", stock: 2, rating: 4.9, reviewCount: 28, badges: ["Limited"],
    images: [bag5, bag2, detail, about],
  },
  {
    id: "p12", slug: "mahnoor-mini-top-handle", name: "Mahnoor Mini Top Handle", type: "Mini", material: "Genuine Leather",
    colors: [{ name: "Cognac", hex: "#9A5B32" }, { name: "Ivory", hex: "#E9E0CF" }],
    price: 31500, description: "The Amara's smaller sibling. Every proportion carefully reduced, the same turn-lock and hand-painted edges.",
    details: ["Full-grain calf leather", "Turn-lock closure", "Detachable crossbody strap", "Hand-painted edges"],
    dimensions: "W 19 × H 15 × D 8 cm. Handle drop 7 cm.",
    careInstructions: care.leather, sku: "HNV-MHN-012", stock: 10, rating: 4.8, reviewCount: 35, badges: ["Bestseller"],
    images: [bag1, bag4, detail, craft],
  },
  {
    id: "p13", slug: "dua-vegan-tote", name: "Dua Vegan Tote", type: "Tote", material: "Vegan Leather",
    colors: [{ name: "Stone", hex: "#BDB2A2" }, { name: "Olive", hex: "#6B6B43" }],
    price: 24500, description: "A clean, everyday tote in plant-based leather. Light on the shoulder, generous inside.",
    details: ["Plant-based vegan leather", "Zip-top closure", "Detachable inner pouch", "Fits a 14-inch laptop"],
    dimensions: "W 36 × H 28 × D 13 cm. Handle drop 23 cm.",
    careInstructions: care.vegan, sku: "HNV-DUA-013", stock: 16, rating: 4.6, reviewCount: 14, badges: [],
    images: [bag3, bag8, bag7, detail],
  },
  {
    id: "p14", slug: "farah-canvas-crossbody", name: "Farah Canvas Crossbody", type: "Crossbody", material: "Canvas & Leather",
    colors: [{ name: "Natural / Tan", hex: "#D8CBB4" }],
    price: 19500, description: "A relaxed canvas messenger with leather trims. Hands-free ease with a polished finish.",
    details: ["Coated cotton canvas", "Leather flap and trims", "Adjustable leather strap", "Exterior slip pocket"],
    dimensions: "W 24 × H 18 × D 6 cm. Strap drop 52–62 cm.",
    careInstructions: care.canvas, sku: "HNV-FRH-014", stock: 12, rating: 4.7, reviewCount: 11, badges: ["New"],
    images: [bag7, bag2, craft, bag3],
  },
];

export const bagTypes: { slug: string; label: string; type: BagType }[] = [
  { slug: "crossbody", label: "Crossbody", type: "Crossbody" },
  { slug: "tote", label: "Tote", type: "Tote" },
  { slug: "shoulder", label: "Shoulder", type: "Shoulder" },
  { slug: "clutches", label: "Clutches", type: "Clutch" },
  { slug: "mini-bags", label: "Mini Bags", type: "Mini" },
  { slug: "handbags", label: "Handbags", type: "Handbag" },
];

export const materials: { slug: string; label: Material; descriptor: string }[] = [
  { slug: "genuine-leather", label: "Genuine Leather", descriptor: "Full-grain hides that deepen in character with every year." },
  { slug: "vegan-leather", label: "Vegan Leather", descriptor: "Plant-based alternatives with a refined, matte hand." },
  { slug: "suede", label: "Suede", descriptor: "Velvet-soft calf suede with a warm, tactile nap." },
  { slug: "saffiano", label: "Saffiano", descriptor: "Cross-grain leather that resists scratches and rain." },
  { slug: "canvas-leather", label: "Canvas & Leather", descriptor: "Woven cotton canvas framed in vegetable-tanned trims." },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export interface Collection { slug: string; title: string; intro: string; filter: (p: Product) => boolean; image: string }

export const collections: Collection[] = [
  { slug: "all", title: "All Bags", intro: "The complete Hanavelle edit: fourteen pieces designed to be carried for years.", filter: () => true, image: bag1 },
  { slug: "new-arrivals", title: "New Arrivals", intro: "The latest additions to the Launch Collection.", filter: (p) => p.badges.includes("New"), image: bag3 },
  { slug: "bestsellers", title: "Bestsellers", intro: "The pieces our clients return for, again and again.", filter: (p) => p.badges.includes("Bestseller"), image: bag6 },
  ...bagTypes.map((t, i) => ({
    slug: t.slug, title: t.label, intro: `Our ${t.label.toLowerCase()} edit, considered in every proportion.`,
    filter: (p: Product) => p.type === t.type, image: [bag2, bag3, bag6, bag5, bag4, bag1][i]!,
  })),
  ...materials.map((m, i) => ({
    slug: m.slug, title: m.label, intro: m.descriptor,
    filter: (p: Product) => p.material === m.label, image: [bag1, bag8, bag4, bag5, bag7][i]!,
  })),
];

export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);
