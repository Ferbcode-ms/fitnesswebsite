"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { cn } from "@/lib/utils";

export interface StorySlideItem {
  id: string;
  quote: string;
  client_name: string;
  client_role: string;
  location: string;
  image_url: string;
  variant: "text" | "photo";
  cardTheme?: "white" | "blush" | "cream";
}

interface ClientStoriesSliderSectionProps {
  slides: StorySlideItem[];
}

const textCardThemes = {
  white: "bg-white text-[var(--color-espresso)]",
  blush: "bg-[var(--color-blush)] text-[var(--color-espresso)]",
  cream: "bg-[var(--color-cream)] text-[var(--color-espresso)]",
};

export function ClientStoriesSliderSection({ slides }: ClientStoriesSliderSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [expandedPhotoId, setExpandedPhotoId] = useState<string | null>(null);

  const scrollTrack = (direction: "prev" | "next") => {
    if (!trackRef.current) return;
    const distance = direction === "next" ? 395 : -395;
    trackRef.current.scrollBy({ left: distance, behavior: "smooth" });
  };

  return (
    <section className="relative w-full bg-[var(--color-burgundy)] text-white border-t border-[var(--color-blush)]/15 py-16 md:py-24 overflow-hidden">
      <Container>
        {/* Top Row: Clean Two-Line Heading Left + Circular White Arrows Right */}
        <div className="flex items-end justify-between gap-6 mb-10 md:mb-12">
          <div>
            <span className="font-[family-name:var(--font-mono)] text-[12px] uppercase tracking-[var(--tracking-nav)] text-[var(--color-blush)]/80 block mb-2">
              Real In-Home Transformations
            </span>
            <EditorialHeading
              as="h2"
              size="h2"
              className="text-[var(--color-blush)] leading-[1.05]"
            >
              WHAT DOHA <em>Women</em>
              <br />
              SAY ABOUT TRAINING.
            </EditorialHeading>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => scrollTrack("prev")}
              aria-label="Scroll stories left"
              className="flex h-10 w-10 md:h-11 md:w-11 items-center justify-center rounded-full bg-white text-[var(--color-burgundy)] transition-opacity duration-100 hover:opacity-85 cursor-pointer"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 md:h-5 md:w-5" aria-hidden="true">
                <path d="M19 12H5" />
                <path d="m12 19-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scrollTrack("next")}
              aria-label="Scroll stories right"
              className="flex h-10 w-10 md:h-11 md:w-11 items-center justify-center rounded-full bg-white text-[var(--color-burgundy)] transition-opacity duration-100 hover:opacity-85 cursor-pointer"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 md:h-5 md:w-5" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </Container>

      {/* Horizontal Card Deck (~3.5 cards visible on desktop) */}
      <div
        ref={trackRef}
        className="flex gap-4 md:gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar px-[var(--site-gutter)] lg:pl-[max(var(--site-gutter),calc((100vw-var(--site-max-width))/2+var(--site-gutter)))] pr-[var(--site-gutter)]"
      >
        {slides.map((item) => {
          if (item.variant === "photo") {
            const isExpanded = expandedPhotoId === item.id;
            return (
              <article
                key={item.id}
                className="relative w-[82vw] sm:w-[320px] lg:w-[355px] xl:w-[375px] h-[420px] md:h-[460px] shrink-0 snap-start rounded-[20px] overflow-hidden bg-[var(--color-sand)] group"
              >
                <Image
                  src={item.image_url}
                  alt={`${item.client_name} — ${item.client_role} in ${item.location}`}
                  fill
                  sizes="(max-width: 640px) 82vw, 375px"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />

                {/* Center Soft Pink Circle Button to Read Client Story */}
                {!isExpanded && (
                  <button
                    type="button"
                    onClick={() => setExpandedPhotoId(item.id)}
                    aria-label={`Read story from ${item.client_name}`}
                    className="absolute inset-0 flex items-center justify-center cursor-pointer"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-blush)] text-[var(--color-burgundy)] shadow-md transition-transform duration-200 group-hover:scale-110">
                      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 ml-0.5" aria-hidden="true">
                        <polygon points="6 3 20 12 6 21 6 3" />
                      </svg>
                    </span>
                  </button>
                )}

                {/* Expanded Quote Overlay */}
                {isExpanded && (
                  <div className="absolute inset-0 z-20 bg-[var(--color-burgundy)]/95 p-7 flex flex-col justify-between text-[var(--color-cream)]">
                    <div className="flex items-center justify-between">
                      <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[var(--tracking-nav)] text-[var(--color-blush)]">
                        Client Reflection
                      </span>
                      <button
                        type="button"
                        onClick={() => setExpandedPhotoId(null)}
                        aria-label="Close story"
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white hover:text-[var(--color-burgundy)] transition-colors cursor-pointer"
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                          <path d="M18 6 6 18" />
                          <path d="m6 6 12 12" />
                        </svg>
                      </button>
                    </div>
                    <p className="font-[family-name:var(--font-body)] text-[15px] leading-[1.6] text-[var(--color-cream)]/95">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                    <div>
                      <p className="font-[family-name:var(--font-display)] text-[20px] uppercase tracking-[var(--tracking-display)] text-[var(--color-blush)] leading-tight">
                        {item.client_name}
                      </p>
                      <p className="mt-1 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[var(--tracking-nav)] text-[var(--color-cream)]/80">
                        {item.client_role} &bull; {item.location}
                      </p>
                    </div>
                  </div>
                )}

                {/* Bottom Overlay Identity */}
                <div className="absolute bottom-6 left-6 right-6 z-10 pointer-events-none">
                  <h3 className="font-[family-name:var(--font-display)] text-[20px] md:text-[22px] uppercase tracking-[var(--tracking-display)] text-[var(--color-cream)] leading-tight">
                    {item.client_name}
                  </h3>
                  <p className="mt-1 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[var(--tracking-nav)] text-[var(--color-blush)]">
                    {item.client_role} &bull; {item.location}
                  </p>
                </div>
              </article>
            );
          }

          const themeClass = textCardThemes[item.cardTheme || "white"];

              return (
                <article
                  key={item.id}
                  className={cn(
                    "w-[82vw] sm:w-[320px] lg:w-[355px] xl:w-[375px] h-[420px] md:h-[460px] shrink-0 snap-start rounded-[20px] p-7 md:p-8 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1",
                    themeClass
                  )}
                >
                  {/* Top Row: Circular Portrait Avatar + 5-Star Rating */}
                  <div className="flex items-center justify-between gap-3 shrink-0">
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-[var(--color-sand)] ring-2 ring-[var(--color-burgundy)]/10">
                      <Image
                        src={item.image_url}
                        alt={item.client_name}
                        fill
                        sizes="48px"
                        className="object-cover object-top"
                      />
                    </div>
                    <span
                      aria-label="5 out of 5 stars"
                      className="text-[14px] tracking-[0.15em] text-[var(--color-burgundy)] select-none font-bold"
                    >
                      ★★★★★
                    </span>
                  </div>

                  {/* Centered Quote Body */}
                  <div className="my-auto py-4">
                    <p className="font-[family-name:var(--font-body)] text-[14.5px] md:text-[15.5px] leading-[1.6] text-[var(--color-burgundy)]/90">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  {/* Bottom Client Name & Role */}
                  <div className="pt-3 border-t border-[var(--color-burgundy)]/15">
                    <h3 className="font-[family-name:var(--font-display)] text-[19px] md:text-[21px] uppercase tracking-[var(--tracking-display)] text-[var(--color-burgundy)] leading-tight">
                      {item.client_name}
                    </h3>
                    <p className="mt-1 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[var(--tracking-nav)] text-[var(--color-burgundy)]/75">
                      {item.client_role} &bull; {item.location}
                    </p>
                  </div>
                </article>
              );
        })}
      </div>
    </section>
  );
}
