"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { PUP_DETAILS } from "@/data/site";
import { Reveal } from "./Reveal";

export function PupSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-secondary py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 md:grid-cols-2 lg:gap-20">
          {/* Left Visual Column — flush with container left edge */}
          <div className="relative w-full pr-4 pb-8 sm:pr-6 sm:pb-10 md:pr-8 md:pb-10">
            <Reveal className="w-full">
              <div className="relative aspect-square w-full overflow-hidden rounded-[2.5rem] shadow-2xl ring-1 ring-border/40">
                <Image
                  src="/images/puppy-latte-art.jpg"
                  alt="Latte with puppy face latte art"
                  fill
                  sizes="(max-width: 768px) 92vw, 560px"
                  className="object-cover object-center"
                />
              </div>
            </Reveal>

            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1, scale: 1, rotate: 4 }
                  : { opacity: 0, scale: 0.75, rotate: 8 }
              }
              whileInView={{ opacity: 1, scale: 1, rotate: 4 }}
              viewport={{ once: true }}
              transition={{
                type: "spring",
                stiffness: 120,
                damping: 14,
                delay: 0.25,
              }}
              className="absolute right-0 bottom-0 z-10 w-40 rounded-3xl bg-card p-3 shadow-2xl ring-1 ring-border sm:w-48 md:w-52"
            >
              <motion.div
                animate={
                  prefersReducedMotion ? undefined : { rotate: [-2.5, 2.5, -2.5] }
                }
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative aspect-square w-full overflow-hidden rounded-2xl bg-secondary/40 will-change-transform"
              >
                <Image
                  src="/images/smwre-pup-mascot.jpg"
                  alt="SMWRE pup mascot illustration"
                  fill
                  sizes="(max-width: 768px) 160px, 208px"
                  className="object-cover object-center"
                />
              </motion.div>
              <p className="px-1 pt-3 font-serif text-base leading-tight">
                Hi, I&apos;m your barista.
              </p>
              <p className="px-1 pt-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Stir gently · Sip slowly
              </p>
            </motion.div>
          </div>

          {/* Right Editorial Copy Column — spans full column width to container right edge */}
          <Reveal className="w-full space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
              03 — The little details
            </p>
            <h2 className="font-serif text-5xl leading-[0.95] tracking-tight md:text-6xl lg:text-7xl">
              A pup in every cup.
            </h2>
            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
              From the cups to the sandwich wrapping, everything is made with
              care. Your latte might arrive with a dog&apos;s face poured on
              top, and every drink comes with a little card explaining
              what&apos;s inside and how to enjoy it.
            </p>
            <ul className="grid w-full grid-cols-2 gap-3.5 pt-2">
              {PUP_DETAILS.map((detail) => (
                <li
                  key={detail}
                  className="rounded-2xl bg-card px-5 py-3.5 text-sm font-medium ring-1 ring-border"
                >
                  {detail}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
