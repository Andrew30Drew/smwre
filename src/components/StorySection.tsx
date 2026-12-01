"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { STORY_STATS } from "@/data/site";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { Reveal } from "./Reveal";

export function StorySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 768px)");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const clipPath = useTransform(
    scrollYProgress,
    [0, 0.4],
    ["inset(18% 12% round 2rem)", "inset(0% 0% round 2rem)"]
  );

  const enableScrollEffects = !prefersReducedMotion && isDesktop;

  return (
    <section
      id="story"
      ref={sectionRef}
      className="scroll-mt-24 py-28 md:py-40"
    >
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="grid gap-10 md:grid-cols-[auto_1fr]">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
            02 — Our story
          </p>
          <h2 className="font-serif text-3xl leading-[1.15] font-normal tracking-tight text-balance md:text-5xl">
            We believe great coffee is about more than what&apos;s in the cup.
            It&apos;s about creating{" "}
            <em className="text-accent">somewhere people can pause</em>,
            connect, and enjoy life&apos;s simple moments.
          </h2>
        </Reveal>

        <motion.div
          style={
            enableScrollEffects
              ? { clipPath }
              : { clipPath: "inset(0% 0% round 2rem)" }
          }
          className="relative mt-16 aspect-[16/10] overflow-hidden rounded-[2rem] md:aspect-[16/8]"
        >
          <motion.div
            style={enableScrollEffects ? { y: parallaxY } : undefined}
            className="absolute inset-0 h-full w-full md:h-[124%] md:-translate-y-[12%] md:will-change-transform"
          >
            <Image
              src="/images/smwre-cafe-interior.jpg"
              alt="Inside SMWRE Coffee: oak tables, cream walls and morning light"
              fill
              sizes="(max-width: 1280px) 95vw, 1200px"
              className="object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          <p className="absolute bottom-6 left-6 max-w-sm font-serif text-xl text-white italic md:bottom-10 md:left-10 md:text-3xl">
            &ldquo;It kind of felt like being in a café in South Korea.&rdquo;
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {STORY_STATS.map((stat, index) => (
            <Reveal
              key={stat.label}
              delay={index * 0.1}
              className="border-t border-foreground/20 pt-6"
            >
              <p className="font-serif text-6xl tracking-tight md:text-7xl">
                {stat.value}
              </p>
              <p className="pt-2 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
                {stat.label}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
