export interface NavItem {
  label: string;
  href: string;
  hash: string;
}

export interface StoryStat {
  value: string;
  label: string;
}

export const SITE_CONFIG = {
  name: "SMWRE Coffee",
  title: "SMWRE Coffee · Specialty Coffee & Matcha in Melbourne CBD",
  tagline:
    "Specialty coffee and Korean-inspired signature drinks on the corner of La Trobe & Queen, Melbourne.",
  url: "https://smwre.onhercules.app",
  address: "380 La Trobe St, Melbourne VIC 3000",
  fullAddress: "380 La Trobe St, Melbourne VIC 3000, Australia",
  phone: "+61 402 592 373",
  phoneHref: "tel:+61402592373",
  hoursSummary: "From 7am · Check Google for today",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=SMWRE+Coffee+380+La+Trobe+St+Melbourne",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=380+La+Trobe+St,+Melbourne+VIC+3000&z=16&output=embed",
  instagramUrl:
    "https://www.instagram.com/explore/search/keyword/?q=smwre%20coffee",
  ogImage: "/images/vanilla-cream-matcha.jpg",
  nav: [
    { label: "Signatures", href: "#signatures", hash: "signatures" },
    { label: "Story", href: "#story", hash: "story" },
    { label: "Menu", href: "#menu", hash: "menu" },
    { label: "Visit", href: "#visit", hash: "visit" },
  ] satisfies NavItem[],
} as const;

export const MARQUEE_ITEMS = [
  "Specialty Coffee",
  "Ceremonial Matcha",
  "Pause",
  "Connect",
  "Reverence Roasters",
  "Fresh Pastries",
  "La Trobe & Queen",
] as const;

export const STORY_STATS: StoryStat[] = [
  { value: "4.8", label: "Google rating" },
  { value: "7am", label: "Doors open" },
  { value: "100%", label: "Reverence beans" },
];

export const PUP_DETAILS = [
  "Dog latte art",
  "Drink guide cards",
  "Cosy corner couch",
  "Window seats",
] as const;

