// SAMPLE DATA for building the storefront. Replaced by the PostgreSQL database in Phase 3.
export type Category = "chargers" | "cables" | "earbuds" | "cases" | "mobiles";

export type Product = {
  slug: string;
  name: string;
  brand: string;
  category: Category;
  price: number;
  oldPrice?: number;
  inStock: boolean;
  description: string;
  specs: [label: string, value: string][];
};

export const categoryLabels: Record<Category, string> = {
  chargers: "Chargers",
  cables: "Cables",
  earbuds: "Earbuds and audio",
  cases: "Cases and protection",
  mobiles: "Mobiles",
};

type Section = { title: string; categories: Category[] };

export const shopSections: Record<string, Section> = {
  accessories: { title: "Accessories", categories: ["chargers", "cables", "earbuds", "cases"] },
  mobiles: { title: "Mobiles", categories: ["mobiles"] },
  chargers: { title: "Chargers", categories: ["chargers"] },
  cables: { title: "Cables", categories: ["cables"] },
  earbuds: { title: "Earbuds and audio", categories: ["earbuds"] },
  cases: { title: "Cases and protection", categories: ["cases"] },
};

export const products: Product[] = [
  { slug: "anker-20w-usb-c-charger", name: "20W USB-C Wall Charger", brand: "Anker", category: "chargers", price: 1800, oldPrice: 2200, inStock: true,
    description: "Compact fast charger for modern phones. Small enough to carry everywhere.",
    specs: [["Output", "20W"], ["Port", "USB-C"], ["Warranty", "6 months"]] },
  { slug: "baseus-65w-gan-charger", name: "65W GaN Fast Charger", brand: "Baseus", category: "chargers", price: 5500, inStock: true,
    description: "Charges a phone and a laptop from one small adapter.",
    specs: [["Output", "65W"], ["Ports", "2x USB-C, 1x USB-A"], ["Warranty", "6 months"]] },
  { slug: "samsung-25w-super-fast-charger", name: "25W Super Fast Charger", brand: "Samsung", category: "chargers", price: 3200, inStock: false,
    description: "Fast charging for Galaxy phones and other USB-C devices.",
    specs: [["Output", "25W"], ["Port", "USB-C"], ["Warranty", "6 months"]] },
  { slug: "anker-usb-c-cable-1m", name: "USB-C to USB-C Cable, 1m", brand: "Anker", category: "cables", price: 1200, inStock: true,
    description: "Braided cable that supports fast charging and data transfer.",
    specs: [["Length", "1 m"], ["Connectors", "USB-C to USB-C"], ["Power", "Up to 60W"]] },
  { slug: "baseus-lightning-cable-1-5m", name: "USB-C to Lightning Cable, 1.5m", brand: "Baseus", category: "cables", price: 1600, oldPrice: 1900, inStock: true,
    description: "Fast charging cable for iPhone with a tough braided finish.",
    specs: [["Length", "1.5 m"], ["Connectors", "USB-C to Lightning"], ["Power", "Up to 20W"]] },
  { slug: "ugreen-micro-usb-cable-1m", name: "Micro USB Cable, 1m", brand: "Ugreen", category: "cables", price: 450, inStock: true,
    description: "Everyday charging cable for older phones and accessories.",
    specs: [["Length", "1 m"], ["Connectors", "USB-A to Micro USB"], ["Power", "Up to 2.4A"]] },
  { slug: "xiaomi-redmi-buds-5", name: "Redmi Buds 5 Wireless Earbuds", brand: "Xiaomi", category: "earbuds", price: 4500, inStock: true,
    description: "Wireless earbuds with noise reduction and a pocket-size case.",
    specs: [["Connection", "Bluetooth 5.3"], ["Battery", "Up to 40 h with case"], ["Warranty", "6 months"]] },
  { slug: "baseus-bowie-wm02", name: "Bowie WM02 Wireless Earbuds", brand: "Baseus", category: "earbuds", price: 3800, oldPrice: 4500, inStock: true,
    description: "Light wireless earbuds for calls, music and gaming.",
    specs: [["Connection", "Bluetooth 5.3"], ["Battery", "Up to 25 h with case"], ["Warranty", "6 months"]] },
  { slug: "spigen-clear-shockproof-case", name: "Clear Shockproof Case", brand: "Spigen", category: "cases", price: 1500, inStock: true,
    description: "Slim clear case with reinforced corners for drop protection.",
    specs: [["Material", "TPU and polycarbonate"], ["Finish", "Clear"], ["Fits", "Select the model when ordering"]] },
  { slug: "baseus-tempered-glass-9h", name: "9H Tempered Glass Screen Protector", brand: "Baseus", category: "cases", price: 600, inStock: true,
    description: "Scratch-resistant glass with an easy alignment frame.",
    specs: [["Hardness", "9H"], ["Finish", "Clear"], ["Fits", "Select the model when ordering"]] },
  { slug: "infinix-hot-50", name: "Hot 50 (128 GB)", brand: "Infinix", category: "mobiles", price: 38000, inStock: true,
    description: "Large-battery everyday phone with a smooth display.",
    specs: [["Storage", "128 GB"], ["RAM", "8 GB"], ["Warranty", "1 year"]] },
  { slug: "samsung-galaxy-a16", name: "Galaxy A16 (128 GB)", brand: "Samsung", category: "mobiles", price: 52000, oldPrice: 55000, inStock: true,
    description: "Bright AMOLED screen and long software support.",
    specs: [["Storage", "128 GB"], ["RAM", "6 GB"], ["Warranty", "1 year"]] },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const productsForSection = (section: Section) =>
  products.filter((p) => section.categories.includes(p.category));

export const sectionOf = (p: Product) =>
  p.category === "mobiles"
    ? { slug: "mobiles", title: "Mobiles" }
    : { slug: "accessories", title: "Accessories" };

export const relatedProducts = (p: Product) =>
  products.filter((x) => x.category === p.category && x.slug !== p.slug).slice(0, 4);
