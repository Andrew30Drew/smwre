import type { Metadata, Viewport } from "next";
import { Fraunces, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { GOOGLE_RATING } from "@/data/reviews";
import { SITE_CONFIG } from "@/data/site";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  style: ["normal", "italic"],
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F4EDE1",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: SITE_CONFIG.title,
  description: SITE_CONFIG.tagline,
  keywords: [
    "SMWRE Coffee",
    "specialty coffee Melbourne CBD",
    "matcha Melbourne CBD",
    "Vanilla Cream Matcha Melbourne",
    "Korean cafe Melbourne",
    "380 La Trobe St coffee",
    "La Trobe and Queen cafe",
    "Reverence Coffee Roasters Melbourne",
    "puppy latte art Melbourne",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SITE_CONFIG.name,
    description: SITE_CONFIG.tagline,
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    locale: "en_AU",
    type: "website",
    images: [
      {
        url: SITE_CONFIG.ogImage,
        width: 864,
        height: 1152,
        alt: "Vanilla Cream Matcha at SMWRE Coffee, Melbourne CBD",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.tagline,
    images: [SITE_CONFIG.ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: SITE_CONFIG.name,
  description: SITE_CONFIG.tagline,
  url: SITE_CONFIG.url,
  telephone: SITE_CONFIG.phone,
  priceRange: "$1–20",
  servesCuisine: ["Coffee", "Matcha", "Pastries"],
  image: `${SITE_CONFIG.url}${SITE_CONFIG.ogImage}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "380 La Trobe St",
    addressLocality: "Melbourne",
    addressRegion: "VIC",
    postalCode: "3000",
    addressCountry: "AU",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -37.8116,
    longitude: 144.9568,
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: GOOGLE_RATING.numericScore,
    reviewCount: GOOGLE_RATING.reviewCount,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${instrumentSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}

