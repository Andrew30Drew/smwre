export interface MenuItem {
  name: string;
  detail: string;
}

export interface MenuCategory {
  title: string;
  items: MenuItem[];
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    title: "Coffee",
    items: [
      { name: "Latte / Flat White", detail: "Reverence Coffee Roasters" },
      { name: "Long Black", detail: "Rotating single origin" },
      { name: "Café Turco", detail: "Spiced, slow and strong" },
      { name: "Iced Latte", detail: "Over clear ice" },
      { name: "Pineapple Cold Brew", detail: "With sweet cream" },
    ],
  },
  {
    title: "Matcha & Signatures",
    items: [
      { name: "Matcha Latte", detail: "Hot or iced" },
      { name: "Vanilla Cream Matcha", detail: "House vanilla cream" },
      { name: "Blueberry Matcha", detail: "Layered compote" },
      { name: "Forest Fire", detail: "Peanut espresso, hazelnut cream" },
      { name: "Peak Nut", detail: "Espresso, peanut & rich hazelnut cream" },
      { name: "Sunrise", detail: "Clarified lemon milk, black tea & citrus foam" },
      { name: "Mont Blanc", detail: "Specialty coffee creation" },
      { name: "Mint Bloom", detail: "Mint-inspired specialty beverage" },
      { name: "Premium Matcha Cream", detail: "Ask the bar" },
    ],
  },
  {
    title: "From the Counter",
    items: [
      { name: "Butter Croissant", detail: "Baked fresh each morning" },
      { name: "Tuna Mayo Sandwich", detail: "On seeded bread" },
      { name: "Seasonal Pastries", detail: "Changes daily" },
      { name: "Tea", detail: "Selection of loose leaf" },
    ],
  },
];
