"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { Reveal } from "./Reveal";

const VISIT_DETAILS = [
  {
    icon: MapPin,
    label: "Address",
    value: SITE_CONFIG.address,
    href: SITE_CONFIG.mapsUrl,
  },
  {
    icon: Phone,
    label: "Phone",
    value: SITE_CONFIG.phone,
    href: SITE_CONFIG.phoneHref,
  },
  {
    icon: Clock,
    label: "Hours",
    value: SITE_CONFIG.hoursSummary,
    href: SITE_CONFIG.mapsUrl,
  },
] as const;

export function VisitSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="visit"
      className="relative scroll-mt-24 overflow-hidden py-28 md:py-40"
    >
      <div className="pointer-events-none absolute top-1/2 left-1/2 size-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,oklch(0.88_0.08_135/0.45),transparent_65%)]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
        <Reveal className="space-y-8">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
            05 — Visit
          </p>
          <h2 className="font-serif text-6xl leading-[0.9] tracking-tight md:text-8xl">
            Come say
            <br />
            <em className="text-accent">hello.</em>
          </h2>
          <p className="max-w-md text-lg text-muted-foreground">
            Find us tucked on the corner of La Trobe and Queen. Grab a window
            seat or sink into the couch by the door.
          </p>

          <div className="space-y-3">
            {VISIT_DETAILS.map(({ icon: Icon, label, value, href }) => {
              const isPhone = href.startsWith("tel:");
              return (
                <a
                  key={label}
                  href={href}
                  target={isPhone ? undefined : "_blank"}
                  rel={isPhone ? undefined : "noreferrer"}
                  className="group flex cursor-pointer items-center gap-4 rounded-2xl bg-card/90 p-4 ring-1 ring-border transition-all hover:bg-card hover:ring-accent md:bg-card/70 md:backdrop-blur"
                >
                  <span className="grid size-11 place-items-center rounded-full bg-secondary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                      {label}
                    </span>
                    <span className="block font-medium">{value}</span>
                  </span>
                  <ArrowUpRight
                    className="size-5 opacity-40 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </div>

          <a
            href={SITE_CONFIG.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-14 shrink-0 items-center justify-center gap-1.5 rounded-full border border-transparent bg-primary px-8 text-base font-medium whitespace-nowrap text-primary-foreground transition-all select-none hover:bg-primary/80 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            Get directions
          </a>
        </Reveal>

        <div className="relative mx-auto aspect-square w-full max-w-lg">
          <div className="absolute inset-0 overflow-hidden rounded-[2.5rem] ring-1 ring-border">
            <iframe
              title="SMWRE Coffee on the map"
              src={SITE_CONFIG.mapsEmbedUrl}
              className="size-full grayscale-[60%] sepia-[25%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -12, 0] }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -bottom-10 -left-6 aspect-square w-36 overflow-hidden rounded-full shadow-2xl ring-8 ring-background will-change-transform md:w-44"
          >
            <Image
              src="/images/smwre-pup-mascot.jpg"
              alt="SMWRE Coffee puppy illustration badge"
              fill
              sizes="(max-width: 768px) 144px, 176px"
              className="object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

