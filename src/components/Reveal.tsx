"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 40,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 768px)");

  const effectiveY = isDesktop ? y : Math.min(y, 18);
  const effectiveDuration = isDesktop ? 0.85 : 0.5;
  const effectiveDelay = isDesktop ? delay : Math.min(delay, 0.08);

  return (
    <motion.div
      className={cn(className)}
      initial={
        prefersReducedMotion
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: effectiveY }
      }
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: prefersReducedMotion ? 0 : effectiveDuration,
        delay: prefersReducedMotion ? 0 : effectiveDelay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
