"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, Star } from "lucide-react";
import { GOOGLE_RATING } from "@/data/reviews";
import { SITE_CONFIG } from "@/data/site";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1];
const HERO_WORDS = ["Pause.", "Sip.", "Stay."] as const;

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const isFinePointer = useMediaQuery("(pointer: fine)");

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-14, 14]), {
    stiffness: 120,
    damping: 18,
  });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 120,
    damping: 18,
  });
  const sheenLeft = useTransform(mouseX, [-0.5, 0.5], ["0%", "100%"]);

  const { scrollY } = useScroll();
  const imageParallaxY = useTransform(scrollY, [0, 800], [0, 180]);
  const copyParallaxY = useTransform(scrollY, [0, 800], [0, -120]);

  const enableParallax = !prefersReducedMotion && isDesktop;
  const enableTilt = !prefersReducedMotion && isFinePointer;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!enableTilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    if (!enableTilt) return;
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[100svh] overflow-hidden"
    >
      {/* Ambient background radials and subtle architectural grid */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 size-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,oklch(0.88_0.08_135/0.55),transparent_65%)]" />
        <div className="absolute right-[-200px] bottom-[-200px] size-[700px] rounded-full bg-[radial-gradient(circle,oklch(0.85_0.07_60/0.6),transparent_65%)]" />
        <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent_0,transparent_119px,oklch(0.3_0.035_55/0.05)_120px)]" />
      </div>

      <div className="relative mx-auto grid min-h-[100svh] max-w-7xl items-center gap-6 px-6 pt-28 pb-16 lg:grid-cols-[1.1fr_1fr]">
        {/* Editorial Typography Column */}
        <motion.div
          style={enableParallax ? { y: copyParallaxY } : undefined}
          className="relative z-10 space-y-8"
        >
          <motion.p
            initial={prefersReducedMotion ? false : { y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: isDesktop ? 0.8 : 0.5,
              ease: EASE_EDITORIAL,
            }}
            className="inline-flex items-center gap-2 rounded-full bg-card/90 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.25em] ring-1 ring-border md:bg-card/70 md:backdrop-blur"
          >
            <span className="size-1.5 rounded-full bg-accent" />
            La Trobe &amp; Queen · Melbourne
          </motion.p>

          <h1 className="font-serif text-[clamp(4rem,11vw,9.5rem)] leading-[0.85] font-medium tracking-[-0.04em] text-balance">
            {HERO_WORDS.map((word, index) => (
              <span key={word} className="block pb-2 [perspective:800px]">
                <motion.span
                  className={
                    index === 1
                      ? "block origin-bottom italic text-accent"
                      : "block origin-bottom"
                  }
                  initial={
                    prefersReducedMotion
                      ? false
                      : isDesktop
                        ? { y: 40, rotateX: -35, opacity: 0 }
                        : { y: 20, opacity: 0 }
                  }
                  animate={{ y: 0, rotateX: 0, opacity: 1 }}
                  transition={{
                    duration: isDesktop ? 1.1 : 0.6,
                    delay: (isDesktop ? 0.15 : 0.08) + index * 0.09,
                    ease: EASE_EDITORIAL,
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={prefersReducedMotion ? false : { y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: isDesktop ? 0.9 : 0.55,
              delay: isDesktop ? 0.5 : 0.3,
              ease: EASE_EDITORIAL,
            }}
            className="max-w-md text-lg text-muted-foreground"
          >
            Specialty coffee and Korean-inspired signature drinks, poured in a
            warm, refined little corner of the city.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: isDesktop ? 0.9 : 0.55,
              delay: isDesktop ? 0.6 : 0.38,
              ease: EASE_EDITORIAL,
            }}
            className="flex flex-wrap items-center gap-4"
          >
            <a
              href="#signatures"
              className="inline-flex h-14 shrink-0 items-center justify-center gap-1.5 rounded-full border border-transparent bg-primary px-8 text-base font-medium whitespace-nowrap text-primary-foreground transition-all select-none hover:bg-primary/80 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              Explore signatures
            </a>

            <a
              href={SITE_CONFIG.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="flex cursor-pointer items-center gap-3 text-sm"
            >
              <span
                className="flex gap-0.5 text-[oklch(0.75_0.15_75)]"
                aria-label="4.8 out of 5 stars"
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="size-4 fill-current"
                    aria-hidden="true"
                  />
                ))}
              </span>
              <span>
                <strong className="font-semibold">{GOOGLE_RATING.score}</strong>
                <span className="text-muted-foreground">
                  {" "}
                  · {GOOGLE_RATING.label}
                </span>
              </span>
            </a>
          </motion.div>
        </motion.div>

        {/* Floating Vanilla Cream Matcha Visual Column */}
        <motion.div
          style={enableParallax ? { y: imageParallaxY } : undefined}
          className="relative mx-auto aspect-[3/4] w-full max-w-[520px] [perspective:1200px]"
        >
          <motion.div
            className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle,oklch(0.8_0.1_135/0.5),transparent_70%)] md:blur-2xl"
            animate={
              !prefersReducedMotion && isDesktop
                ? { scale: [1, 1.08, 1] }
                : undefined
            }
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />

          <motion.div
            style={enableTilt ? { rotateX, rotateY } : undefined}
            initial={
              prefersReducedMotion
                ? false
                : isDesktop
                  ? { scale: 0.85, y: 60 }
                  : { scale: 0.95, y: 24 }
            }
            animate={{ scale: 1, y: 0 }}
            transition={{
              duration: isDesktop ? 1.4 : 0.7,
              ease: EASE_EDITORIAL,
            }}
            className="relative size-full [transform-style:preserve-3d]"
          >
            <motion.div
              animate={
                !prefersReducedMotion && isDesktop
                  ? { y: [0, -16, 0] }
                  : undefined
              }
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="relative size-full overflow-hidden rounded-[3rem] shadow-2xl ring-1 ring-white/40 md:shadow-[0_60px_120px_-40px_oklch(0.3_0.05_60/0.55)]"
            >
              <Image
                src="/images/vanilla-cream-matcha.jpg"
                alt="Iced matcha latte topped with vanilla cream"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 520px"
                className="size-full scale-110 object-cover"
              />
              {enableTilt && (
                <motion.div
                  style={{ left: sheenLeft }}
                  className="pointer-events-none absolute top-0 h-full w-1/2 -translate-x-1/2 bg-[linear-gradient(105deg,transparent,oklch(1_0_0/0.35),transparent)]"
                />
              )}
            </motion.div>
          </motion.div>

          <motion.div
            initial={
              prefersReducedMotion ? false : { scale: 0.75, rotate: -16 }
            }
            animate={{ scale: 1, rotate: -8 }}
            transition={{
              duration: isDesktop ? 1 : 0.6,
              delay: isDesktop ? 0.9 : 0.4,
              ease: EASE_EDITORIAL,
            }}
            className="absolute top-[6%] -left-1 grid size-24 place-items-center rounded-full bg-primary text-center text-primary-foreground shadow-xl md:-left-8 md:size-32 md:shadow-2xl"
          >
            <span className="font-serif text-sm leading-tight italic">
              Vanilla
              <br />
              Cream
              <br />
              Matcha
            </span>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#signatures"
        aria-label="Scroll to signatures"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 cursor-pointer flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground md:flex"
        animate={prefersReducedMotion ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        Scroll
        <ArrowDown className="size-4" aria-hidden="true" />
      </motion.a>
    </section>
  );
}
