"use client";

import { Coffee } from "lucide-react";
import { MARQUEE_ITEMS } from "@/data/site";

export function Marquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="SMWRE Coffee highlights"
      className="relative -rotate-2 overflow-hidden bg-primary py-5 text-primary-foreground shadow-xl"
    >
      <div className="animate-marquee flex w-max gap-10 will-change-transform">
        {items.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="flex items-center gap-10 font-serif text-3xl italic md:text-5xl"
          >
            {item}
            <Coffee
              className="size-6 text-accent md:size-8"
              aria-hidden="true"
            />
          </span>
        ))}
      </div>
    </div>
  );
}
