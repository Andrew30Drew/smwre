"use client";

import { Quote, Star } from "lucide-react";
import { CUSTOMER_REVIEWS, GOOGLE_RATING } from "@/data/reviews";
import { Reveal } from "./Reveal";

export function TestimonialsSection() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="bg-primary py-28 text-primary-foreground md:py-36"
    >
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <h2
            id="testimonials-heading"
            className="font-serif text-5xl leading-[0.95] tracking-tight md:text-7xl"
          >
            Loved on
            <br />
            <em className="text-accent">La Trobe.</em>
          </h2>

          <div className="flex items-center gap-4">
            <span className="font-serif text-7xl md:text-8xl">
              {GOOGLE_RATING.score}
            </span>
            <div>
              <div
                className="flex gap-0.5 text-[oklch(0.8_0.15_80)]"
                aria-label="4.8 out of 5 stars on Google"
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="size-5 fill-current"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="pt-1 text-sm text-primary-foreground/60">
                {GOOGLE_RATING.label}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {CUSTOMER_REVIEWS.map((review, index) => (
            <Reveal
              key={review.author}
              delay={index * 0.12}
              className="flex flex-col justify-between gap-8 rounded-[2rem] bg-primary-foreground/[0.06] p-8 ring-1 ring-primary-foreground/10 transition-transform duration-500 hover:-translate-y-2"
            >
              <Quote className="size-8 text-accent" aria-hidden="true" />
              <blockquote className="font-serif text-2xl leading-snug">
                {review.quote}
              </blockquote>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary-foreground/60">
                {review.author}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

