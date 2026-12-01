import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  inverted?: boolean;
}

export function BrandLogo({ className, inverted = false }: BrandLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "relative size-9 overflow-hidden rounded-full ring-1",
          inverted
            ? "bg-background ring-background/30"
            : "bg-card ring-border"
        )}
      >
        <Image
          src="/images/smwre-pup-mascot.jpg"
          alt="SMWRE Coffee hand-drawn puppy mascot"
          fill
          sizes="36px"
          className="scale-125 object-cover object-[50%_35%]"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-xl font-semibold tracking-[0.18em]">
          SMWRE
        </span>
        <span
          className={cn(
            "font-mono text-[9px] uppercase tracking-[0.35em]",
            inverted ? "text-primary-foreground/60" : "text-muted-foreground"
          )}
        >
          Coffee
        </span>
      </span>
    </span>
  );
}

