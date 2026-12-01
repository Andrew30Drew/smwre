"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { cn } from "@/lib/utils";
import { BrandLogo } from "./BrandLogo";

export function Header() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);
  });

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-4">
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 md:px-6",
          scrolled
            ? "bg-card/95 shadow-[0_10px_40px_-15px_oklch(0.3_0.035_55/0.35)] ring-1 ring-border md:bg-card/80 md:backdrop-blur-xl"
            : "bg-transparent"
        )}
      >
        <Link
          href="/"
          className="cursor-pointer"
          aria-label="SMWRE Coffee home"
        >
          <BrandLogo />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {SITE_CONFIG.nav.map((item) => (
            <a
              key={item.hash}
              href={item.href}
              className="group relative cursor-pointer text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={SITE_CONFIG.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden h-9 shrink-0 items-center justify-center gap-1.5 rounded-full border border-transparent bg-primary px-5 text-sm font-medium whitespace-nowrap text-primary-foreground transition-all select-none hover:bg-primary/80 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 sm:inline-flex"
          >
            Find us
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="grid size-10 cursor-pointer place-items-center rounded-full bg-card ring-1 ring-border md:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="mx-auto mt-2 flex max-w-7xl flex-col gap-1 rounded-3xl bg-card/98 p-3 shadow-xl ring-1 ring-border md:hidden"
          >
            {SITE_CONFIG.nav.map((item) => (
              <a
                key={item.hash}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="cursor-pointer rounded-2xl px-4 py-3 font-serif text-2xl transition-colors hover:bg-muted"
              >
                {item.label}
              </a>
            ))}
            <a
              href={SITE_CONFIG.mapsUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex h-12 items-center justify-center rounded-2xl bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 sm:hidden"
            >
              Find us
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

