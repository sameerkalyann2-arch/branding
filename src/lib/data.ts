import { Product } from "./types";

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    slug: "aluminum-task-lamp",
    name: "Aluminum Task Lamp",
    subtitle: "Industrial Desk Light",
    price: 420,
    currency: "USD",
    description:
      "A sculptural task lamp machined from solid aluminum. The articulated arm allows precise positioning while maintaining visual balance. Finished in matte black powder coat.",
    details:
      "Designed for focused work. The weighted base provides stability without bulk. Pivot joints are fitted with silicone gaskets for smooth, silent adjustment. Integrated dimmer with warm 2700K LED.",
    category: "Lighting",
    images: [
      "https://images.unsplash.com/photo-1513506003011-3b03c860ad80?w=800&q=80",
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80",
    ],
    metadata: {
      year: "2024",
      material: "Anodized Aluminum, Silicone",
      dimensions: "42 × 12 × 56 cm",
      origin: "Germany",
    },
  },
  {
    id: "p2",
    slug: "oak-dining-chair",
    name: "Oak Dining Chair",
    subtitle: "Solid Wood Seating",
    price: 890,
    currency: "USD",
    description:
      "A single piece of white oak, carved to cradle the human form. The absence of upholstery emphasizes the warmth and grain of the material. Finished with natural oil.",
    details:
      "Each chair is carved from a single plank of sustainably sourced European oak. The seat is hand-shaped using traditional tools, creating a subtle organic contour. No two are identical.",
    category: "Furniture",
    images: [
      "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=800&q=80",
      "https://images.unsplash.com/photo-1503602642458-232111445657?w=800&q=80",
    ],
    metadata: {
      year: "2024",
      material: "European White Oak",
      dimensions: "48 × 52 × 82 cm",
      origin: "Denmark",
    },
  },
  {
    id: "p3",
    slug: "concrete-planter-xl",
    name: "Concrete Planter XL",
    subtitle: "Architectural Vessel",
    price: 180,
    currency: "USD",
    description:
      "A monolithic planter cast from high-performance concrete. The raw surface bears the marks of its making — subtle imperfections that speak to its handcrafted origin.",
    details:
      "Hand-poured in small batches using a custom concrete mix with added polymers for strength. The interior is sealed with a food-safe coating. Suitable for indoor or outdoor use.",
    category: "Objects",
    images: [
      "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=800&q=80",
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800&q=80",
    ],
    metadata: {
      year: "2024",
      material: "Polymer Concrete",
      dimensions: "30 × 30 × 32 cm",
      origin: "Japan",
    },
  },
  {
    id: "p4",
    slug: "brass-candle-holder",
    name: "Brass Candle Holder",
    subtitle: "Solid Brass Object",
    price: 145,
    currency: "USD",
    description:
      "A study in weight and balance. Turned from a solid brass billet, this candle holder develops a rich patina over time — a living surface that records its environment.",
    details:
      "Machined from C360 brass on a manual lathe. The base is weighted with a concealed steel insert for stability. Will develop a unique patina based on humidity and handling.",
    category: "Objects",
    images: [
      "https://images.unsplash.com/photo-1612196808214-b7e239e5a96b?w=800&q=80",
      "https://images.unsplash.com/photo-1602028915047-37269d1a73f7?w=800&q=80",
    ],
    metadata: {
      year: "2024",
      material: "C360 Brass, Steel",
      dimensions: "8 × 8 × 12 cm",
      origin: "Sweden",
    },
  },
  {
    id: "p5",
    slug: "linen-throw-blanket",
    name: "Linen Throw Blanket",
    subtitle: "Washed Belgian Linen",
    price: 260,
    currency: "USD",
    description:
      "Woven from the finest Belgian flax and washed for softness. The irregular weave structure creates subtle variation in texture — a quiet luxury that improves with age.",
    details:
      "Sourced from a family-owned mill operating since 1850. Pre-washed and garment-dyed in small batches. The edges are hand-finished with a simple hem. Natural color variations are intentional.",
    category: "Textiles",
    images: [
      "https://images.unsplash.com/photo-1629948618343-0d33f97a3091?w=800&q=80",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80",
    ],
    metadata: {
      year: "2024",
      material: "100% Belgian Linen",
      dimensions: "140 × 200 cm",
      origin: "Belgium",
    },
  },
  {
    id: "p6",
    slug: "ceramic-vase-narrow",
    name: "Ceramic Vase — Narrow",
    subtitle: "Hand-thrown Stoneware",
    price: 175,
    currency: "USD",
    description:
      "Thrown on a wheel by a single artisan. The tall, narrow form is designed to hold a single stem or branch. The matte glaze has the depth of aged stone.",
    details:
      "Each vase is thrown and trimmed by hand in a small studio in Kyoto. The glaze is mixed from local materials and fired at 1280°C. Slight variations in form and glaze are expected.",
    category: "Objects",
    images: [
      "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=800&q=80",
      "https://images.unsplash.com/photo-1612196808214-b7e239e5a96b?w=800&q=80",
    ],
    metadata: {
      year: "2024",
      material: "Kyoto Stoneware",
      dimensions: "10 × 10 × 45 cm",
      origin: "Japan",
    },
  },
  {
    id: "p7",
    slug: "walnut-side-table",
    name: "Walnut Side Table",
    subtitle: "Solid Wood Surface",
    price: 1200,
    currency: "USD",
    description:
      "A single plane of American black walnut, bookmatched and finished with hand-rubbed oil. The steel frame is powder-coated to recede into shadow, letting the wood dominate.",
    details:
      "The tabletop is cut from a single slab, preserving natural edges. Sanded to 400 grit and finished with three coats of Danish oil. The frame is TIG-welded from 12mm steel tubing.",
    category: "Furniture",
    images: [
      "https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=800&q=80",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    ],
    metadata: {
      year: "2024",
      material: "Black Walnut, Steel",
      dimensions: "55 × 45 × 50 cm",
      origin: "USA",
    },
  },
  {
    id: "p8",
    slug: "wool-area-rug",
    name: "Wool Area Rug",
    subtitle: "Hand-tufted New Zealand Wool",
    price: 1850,
    currency: "USD",
    description:
      "A monolithic rug hand-tufted from undyed New Zealand wool. The subtle variation in fiber tone creates depth without pattern. The pile is cut by hand for an irregular, organic surface.",
    details:
      "Hand-tufted by skilled artisans using a custom-blended wool that includes both short and long staple fibers for texture. The backing is natural cotton. Every rug signed and dated by the weaver.",
    category: "Textiles",
    images: [
      "https://images.unsplash.com/photo-1558603668-6570496b66f8?w=800&q=80",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    ],
    metadata: {
      year: "2024",
      material: "100% New Zealand Wool",
      dimensions: "200 × 300 cm",
      origin: "Nepal",
    },
  },
];
