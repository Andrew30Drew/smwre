export interface CustomerReview {
  quote: string;
  author: string;
}

export const GOOGLE_RATING = {
  score: "4.8",
  numericScore: 4.8,
  reviewCount: 110,
  label: "110 Google reviews",
} as const;

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    quote:
      "Lovely light fresh atmosphere, wonderful staff and excellent food and coffee.",
    author: "Kellie Hayes",
  },
  {
    quote:
      "Had their premium matcha cream drink and really enjoyed the flavour combination.",
    author: "Suzy Tran",
  },
  {
    quote:
      "Every single cup comes with its own little dog card explaining the ingredients. You can tell the owner put real thought into it.",
    author: "Polly, School Holidays Australia",
  },
];

