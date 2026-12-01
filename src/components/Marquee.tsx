"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Coffee } from "lucide-react";
import { MARQUEE_ITEMS } from "@/data/site";

export function Marquee() {
  const prefersReducedMotion = useReducedMotion();
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="SMWRE Coffee highlights"
      className="relative -rotate-2 overflow-hidden bg-primary py-5 text-primary-foreground shadow-xl"
    >
      <motion.div
        className="flex w-max gap-10"
        animate={prefersReducedMotion ? undefined : { x: ["0%", "-50%"] }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
      >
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
      </motion.div>
    </div>
  );
}

