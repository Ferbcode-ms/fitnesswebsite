"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CarouselSlide {
  id: string;
  quote: string;
  author: string;
  role: string;
  rating?: number;
  avatarUrl?: string;
}

export interface TestimonialCarouselProps {
  slides: CarouselSlide[];
  className?: string;
}

/**
 * Interactive testimonial carousel using a stacked CSS grid (locked steady height)
 * and pure CSS fade/slide transitions between reviews.
 */
export function TestimonialCarousel({
  slides,
  className,
}: TestimonialCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (slides.length === 0) return null;

  const prev = () => {
    setActiveIndex((current) => (current === 0 ? slides.length - 1 : current - 1));
  };

  const next = () => {
    setActiveIndex((current) => (current === slides.length - 1 ? 0 : current + 1));
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Client Testimonials Carousel"
      className={cn("relative w-full overflow-hidden", className)}
    >
      <div className="mx-auto max-w-4xl px-4 py-8 text-center">
        {/* Stacked Grid keeps container height steady across short and long quotes */}
        <div className="grid grid-cols-1 grid-rows-1 items-center">
          {slides.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={cn(
                  "col-start-1 row-start-1 flex flex-col items-center justify-center transition-all duration-300 ease-out",
                  isActive
                    ? "opacity-100 translate-y-0 visible"
                    : "opacity-0 translate-y-2 invisible pointer-events-none"
                )}
              >
                {/* Star Rating */}
                <div
                  role="img"
                  className="flex items-center justify-center gap-1.5 text-[var(--color-burgundy)]"
                  aria-label={`${slide.rating ?? 5} star rating`}
                >
                  {Array.from({ length: slide.rating ?? 5 }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-[var(--color-burgundy)]" aria-hidden="true" />
                  ))}
                </div>

                {/* Big Quote Heading */}
                <div className="mt-8 flex items-center justify-center">
                  <blockquote className="font-[family-name:var(--font-display)] text-[24px] sm:text-[32px] md:text-[40px] uppercase leading-[1.15] tracking-[var(--tracking-display)] text-[var(--color-burgundy)] max-w-3xl">
                    &ldquo;{slide.quote}&rdquo;
                  </blockquote>
                </div>

                {/* Author Details with optional Avatar */}
                <div className="mt-6 flex flex-col items-center justify-center gap-2">
                  {slide.avatarUrl && (
                    <div className="relative h-14 w-14 overflow-hidden rounded-full border-2 border-[var(--color-burgundy)]">
                      <Image
                        src={slide.avatarUrl}
                        alt={slide.author}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="font-[family-name:var(--font-mono)] text-[15px] font-semibold tracking-wide text-[var(--color-burgundy)] uppercase">
                    {slide.author}
                  </div>
                  <div className="text-[13px] text-[var(--color-burgundy)]/75">
                    {slide.role}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigation Controls */}
        <div className="mt-10 flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--color-burgundy)] text-[var(--color-burgundy)] transition-colors hover:bg-[var(--color-burgundy)] hover:text-[var(--color-cream)] focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Dots */}
          <div className="flex items-center gap-1">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={activeIndex === index}
                className="flex h-6 min-w-6 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-[var(--color-burgundy)]"
              >
                <span
                  className={cn(
                    "block h-2.5 rounded-full transition-all duration-200",
                    activeIndex === index
                      ? "w-8 bg-[var(--color-burgundy)]"
                      : "w-2.5 bg-[var(--color-burgundy)]/30 hover:bg-[var(--color-burgundy)]/50"
                  )}
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--color-burgundy)] text-[var(--color-burgundy)] transition-colors hover:bg-[var(--color-burgundy)] hover:text-[var(--color-cream)] focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
