export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  emoji: string;
  accent: string;
  description: string;
  specs: string[];
}

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    tagline: "Everyday running sneakers built for long miles.",
    price: 129,
    category: "Sneakers",
    emoji: "👟",
    accent: "#dce8df",
    description:
      "A lightweight daily trainer with a springy foam midsole and a breathable knit upper.",
    specs: ["Knit upper", "Foam midsole", "320g per shoe", "Unisex sizing"],
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    tagline: "Wireless earbuds with deep, clean bass.",
    price: 89,
    category: "Audio",
    emoji: "🎧",
    accent: "#e9dff0",
    description:
      "Compact earbuds with active noise cancellation and an eight-hour battery.",
    specs: ["Active noise cancel", "8h battery", "USB-C case", "IPX4 sweatproof"],
  },
  {
    id: "orbit-watch",
    name: "Orbit Watch",
    tagline: "A focused fitness watch for everyday movement.",
    price: 199,
    category: "Wearables",
    emoji: "⌚",
    accent: "#dce5ef",
    description:
      "Track your routes, recovery, and daily activity with a bright display and a week-long battery.",
    specs: ["GPS tracking", "7-day battery", "AMOLED display", "Water resistant"],
  },
  {
    id: "pocket-projector",
    name: "Pocket Projector",
    tagline: "Bring movie night wherever you go.",
    price: 249,
    category: "Gadgets",
    emoji: "📽️",
    accent: "#efe4d4",
    description:
      "A compact projector that turns a blank wall into a bright, easy-to-set-up screen.",
    specs: ["1080p resolution", "Built-in speaker", "USB-C charging", "Auto keystone"],
  },
  {
    id: "trail-blazer",
    name: "Trail Blazer",
    tagline: "Grippy, dependable shoes for the path ahead.",
    price: 145,
    category: "Sneakers",
    emoji: "🥾",
    accent: "#e8dfd3",
    description:
      "A durable trail shoe with confident grip and a cushioned ride for uneven terrain.",
    specs: ["All-terrain outsole", "Reinforced toe", "Cushioned heel", "Water resistant"],
  },
  {
    id: "studio-speaker",
    name: "Studio Speaker",
    tagline: "Room-filling sound in a thoughtful little package.",
    price: 159,
    category: "Audio",
    emoji: "🔊",
    accent: "#e8e4d7",
    description:
      "A versatile wireless speaker tuned for clear vocals, rich detail, and easy listening.",
    specs: ["Bluetooth 5.3", "12h playtime", "USB-C input", "Stereo pairing"],
  },
  {
    id: "daylight-band",
    name: "Daylight Band",
    tagline: "A simple band that keeps your routine in view.",
    price: 79,
    category: "Wearables",
    emoji: "💫",
    accent: "#f0dfd9",
    description:
      "A lightweight activity band for checking your movement, sleep, and notifications at a glance.",
    specs: ["Activity tracking", "10-day battery", "Sleep insights", "Waterproof design"],
  },
  {
    id: "field-notes-camera",
    name: "Field Notes Camera",
    tagline: "Capture the little details along the way.",
    price: 319,
    category: "Gadgets",
    emoji: "📷",
    accent: "#dbe6e8",
    description:
      "A pocket-sized digital camera with intuitive controls and a lens made for everyday exploring.",
    specs: ["24 MP sensor", "Optical stabilization", "USB-C transfer", "Compact body"],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
