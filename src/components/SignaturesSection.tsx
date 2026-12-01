"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { SIGNATURE_DRINKS, type SignatureDrink } from "@/data/signatures";
import { cn } from "@/lib/utils";

interface SignatureCardProps {
  drink: SignatureDrink;
}

function SignatureCard({ drink }: SignatureCardProps) {
  return (
    <article
      className={cn(
        "group relative flex h-[540px] w-[78vw] max-w-[360px] shrink-0 flex-col justify-between overflow-hidden rounded-[2rem] p-6 sm:w-[340px] md:h-[600px] md:w-[360px]",
        drink.tint
      )}
    >
      <div className="relative z-10 flex items-start justify-between text-[oklch(0.25_0.03_55)]">
        <span className="rounded-full bg-white/80 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.25em] md:bg-white/60 md:backdrop-blur">
          {drink.note}
        </span>
        <span className="font-serif text-4xl italic opacity-40 md:text-5xl">
          {drink.number}
        </span>
      </div>

      <div className="absolute inset-x-4 top-4 bottom-[23%] overflow-hidden rounded-[1.5rem]">
        <Image
          src={drink.image}
          alt={drink.alt}
          fill
          sizes="(max-width: 640px) 78vw, 360px"
          className="object-cover object-center transition-transform duration-700 ease-out md:group-hover:scale-105"
        />
      </div>

      <div className="relative z-10 space-y-2 text-[oklch(0.25_0.03_55)]">
        <h3 className="font-serif text-2xl leading-none md:text-3xl">
          {drink.name}
        </h3>
        <p className="max-w-xs text-sm leading-snug opacity-75">
          {drink.description}
        </p>
      </div>
    </article>
  );
}

export function SignaturesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [maxScroll, setMaxScroll] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, (progress) => -progress * maxScroll);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const updateMaxScroll = () => {
      const viewportWidth =
        document.documentElement.clientWidth || window.innerWidth;
      setMaxScroll(Math.max(0, track.scrollWidth - viewportWidth));
    };

    updateMaxScroll();
    const observer = new ResizeObserver(updateMaxScroll);
    observer.observe(track);
    window.addEventListener("resize", updateMaxScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateMaxScroll);
    };
  }, []);

  return (
    <section
      id="signatures"
      ref={sectionRef}
      className="relative h-[340vh] scroll-mt-0 md:h-[420vh]"
    >
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <div className="mx-auto mb-6 flex w-full max-w-7xl items-end justify-between gap-6 px-6 md:mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
              01 — Signatures
            </p>
            <h2 className="pt-3 font-serif text-[2.6rem] leading-[0.9] tracking-tight sm:text-6xl lg:text-7xl">
              Drinks with
              <br />
              <em className="whitespace-nowrap text-accent">a personality.</em>
            </h2>
          </div>
          <p className="hidden max-w-xs text-muted-foreground md:block">
            Every cup arrives with its own little pup card, telling you
            what&apos;s inside and how to drink it properly.
          </p>
        </div>

        <motion.div
          ref={trackRef}
          style={{ x }}
          className="flex w-max gap-4 px-6 will-change-transform md:gap-6 md:px-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]"
        >
          {SIGNATURE_DRINKS.map((drink) => (
            <SignatureCard key={drink.id} drink={drink} />
          ))}
        </motion.div>

        <div className="mx-auto mt-10 h-px w-full max-w-7xl px-6">
          <div className="h-px w-full bg-border">
            <motion.div
              style={{ scaleX: scrollYProgress }}
              className="h-px origin-left bg-foreground will-change-transform"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
