"use client";

import Image from "next/image";
import { MENU_CATEGORIES } from "@/data/menu";
import { Reveal } from "./Reveal";

export function MenuSection() {
  return (
    <section id="menu" className="scroll-mt-24 py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
              04 — Menu
            </p>
            <h2 className="font-serif text-5xl leading-[0.95] tracking-tight md:text-7xl">
              Simple,
              <br />
              <em className="text-accent">done well.</em>
            </h2>
            <p className="max-w-sm text-muted-foreground">
              Most things land between $5 and $20. Ask the bar about
              today&apos;s pastries and seasonal specials.
            </p>
            <div className="relative aspect-[4/3] w-full max-w-md overflow-hidden rounded-[2rem] shadow-xl">
              <Image
                src="/images/croissant-tuna-sandwich.jpg"
                alt="Butter croissant and tuna mayo sandwich"
                fill
                sizes="(max-width: 1024px) 90vw, 448px"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div className="space-y-14">
            {MENU_CATEGORIES.map((category, index) => (
              <Reveal key={category.title} delay={index * 0.05}>
                <h3 className="border-b border-foreground pb-4 font-serif text-3xl italic">
                  {category.title}
                </h3>
                <ul>
                  {category.items.map((item) => (
                    <li
                      key={item.name}
                      className="group flex items-baseline justify-between gap-4 border-b border-border py-5 transition-colors hover:bg-card/60"
                    >
                      <span className="text-lg font-medium transition-transform duration-300 group-hover:translate-x-2">
                        {item.name}
                      </span>
                      <span className="text-right text-sm text-muted-foreground">
                        {item.detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

