import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 pt-20 pb-10">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="space-y-5">
            <BrandLogo inverted />
            <p className="max-w-sm text-primary-foreground/70">
              Somewhere to pause, connect, and enjoy life&apos;s simple moments.
            </p>
          </div>

          <div className="space-y-3 text-sm">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary-foreground/50">
              Find us
            </p>
            <a
              href={SITE_CONFIG.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="block cursor-pointer transition-colors hover:text-accent"
            >
              {SITE_CONFIG.address}
            </a>
            <a
              href={SITE_CONFIG.phoneHref}
              className="block cursor-pointer transition-colors hover:text-accent"
            >
              {SITE_CONFIG.phone}
            </a>
          </div>

          <div className="space-y-3 text-sm">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary-foreground/50">
              Follow
            </p>
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex cursor-pointer items-center gap-1 transition-colors hover:text-accent"
            >
              Instagram{" "}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="pt-20 text-center font-serif text-[22vw] leading-[0.8] font-semibold tracking-tight text-primary-foreground/10 select-none md:text-[18vw]"
        >
          SMWRE
        </p>

        <div className="flex flex-col justify-between gap-2 border-t border-primary-foreground/15 pt-6 text-xs text-primary-foreground/50 sm:flex-row">
          <p>© {currentYear} SMWRE Coffee. Melbourne, Australia.</p>
          <p>Proudly pouring Reverence Coffee Roasters</p>
        </div>
      </div>
    </footer>
  );
}

