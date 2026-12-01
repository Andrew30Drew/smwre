export interface SignatureDrink {
  id: string;
  number: string;
  name: string;
  note: string;
  description: string;
  image: string;
  alt: string;
  tint: string;
}

export const SIGNATURE_DRINKS: SignatureDrink[] = [
  {
    id: "vanilla-cream-matcha",
    number: "01",
    name: "Vanilla Cream Matcha",
    note: "Our most loved",
    description:
      "Ceremonial-grade matcha over cold milk, crowned with a cloud of house vanilla cream.",
    image: "/images/vanilla-cream-matcha.jpg",
    alt: "Vanilla Cream Matcha — ceremonial-grade iced matcha latte topped with house vanilla cream",
    tint: "bg-[oklch(0.88_0.07_135)]",
  },
  {
    id: "blueberry-matcha",
    number: "02",
    name: "Blueberry Matcha",
    note: "Layered & bright",
    description:
      "Slow-cooked blueberry compote, milk and matcha in three distinct layers. Stir, sip, repeat.",
    image: "/images/blueberry-matcha.jpg",
    alt: "Blueberry Matcha — layered iced drink with blueberry compote, cold milk, and ceremonial matcha",
    tint: "bg-[oklch(0.85_0.06_300)]",
  },
  {
    id: "forest-fire",
    number: "03",
    name: "Forest Fire",
    note: "Peanut espresso",
    description:
      "Reverence espresso, roasted peanut and a thick hazelnut cream. Nutty, rich, a little dangerous.",
    image: "/images/forest-fire-espresso.jpg",
    alt: "Forest Fire — Reverence espresso with roasted peanut and thick hazelnut cream",
    tint: "bg-[oklch(0.84_0.06_60)]",
  },
  {
    id: "pineapple-cold-brew",
    number: "04",
    name: "Pineapple Cold Brew",
    note: "Summer in a glass",
    description:
      "Twelve-hour cold brew meets fresh pineapple and sweet cream. Tropical, clean, unexpected.",
    image: "/images/pineapple-cold-brew.jpg",
    alt: "Pineapple Cold Brew — twelve-hour cold brew coffee infused with fresh pineapple and sweet cream",
    tint: "bg-[oklch(0.9_0.08_90)]",
  },
  {
    id: "peak-nut",
    number: "05",
    name: "Peak Nut",
    note: "Nutty & velvety",
    description: "Espresso with peanut and rich hazelnut cream.",
    image: "/images/peak-nut.jpg",
    alt: "Peak Nut — espresso with peanut and rich hazelnut cream",
    tint: "bg-[oklch(0.86_0.055_68)]",
  },
  {
    id: "sunrise",
    number: "06",
    name: "Sunrise",
    note: "Tea & citrus",
    description:
      "Clarified lemon milk infusion, Chinese black tea and citrus foam.",
    image: "/images/sunrise.jpg",
    alt: "Sunrise — clarified lemon milk infusion, Chinese black tea and citrus foam",
    tint: "bg-[oklch(0.89_0.075_78)]",
  },
  {
    id: "mont-blanc",
    number: "07",
    name: "Mont Blanc",
    note: "House creation",
    description: "Specialty coffee creation.",
    image: "/images/mont-blanc.jpg",
    alt: "Mont Blanc — specialty coffee creation crowned with velvety cream",
    tint: "bg-[oklch(0.87_0.045_55)]",
  },
  {
    id: "mint-bloom",
    number: "08",
    name: "Mint Bloom",
    note: "Cool & botanical",
    description: "Mint-inspired specialty beverage.",
    image: "/images/mint-bloom.jpg",
    alt: "Mint Bloom — mint-inspired specialty beverage with fresh mint garnish",
    tint: "bg-[oklch(0.89_0.065_160)]",
  },
];
