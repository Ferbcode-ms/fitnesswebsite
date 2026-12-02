"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";

/**
 * Full-screen GSAP brand preloader featuring Judy Yamout's emblem.
 * Runs once on initial public site mount while keeping admin routes instant.
 */
export function SitePreloader() {
  const [isDone, setIsDone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const primaryCurtainRef = useRef<HTMLDivElement>(null);
  const secondaryCurtainRef = useRef<HTMLDivElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const progressTrackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (isDone) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const mm = gsap.matchMedia();
    let fallbackTimer: ReturnType<typeof setTimeout> | undefined;

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          onComplete: () => {
            document.body.style.overflow = prevOverflow;
            setIsDone(true);
          },
        });

        tl.fromTo(
          logoWrapRef.current,
          { opacity: 0, scale: 0.92, y: 18 },
          { opacity: 1, scale: 1, y: 0, duration: 1.1, ease: "power3.out" }
        )
          .fromTo(
            captionRef.current,
            { opacity: 0, y: 8 },
            { opacity: 0.7, y: 0, duration: 0.7, ease: "power2.out" },
            "-=0.55"
          )
          .fromTo(
            progressBarRef.current,
            { scaleX: 0 },
            { scaleX: 1, duration: 1.65, ease: "power2.inOut" },
            "-=0.65"
          )
          .to(
            [logoWrapRef.current, captionRef.current, progressTrackRef.current],
            {
              opacity: 0,
              y: -18,
              duration: 0.5,
              ease: "power2.in",
            },
            "+=0.45"
          )
          .to(
            primaryCurtainRef.current,
            {
              yPercent: -100,
              duration: 0.95,
              ease: "power4.inOut",
            },
            "-=0.15"
          )
          .to(
            secondaryCurtainRef.current,
            {
              yPercent: -100,
              duration: 0.95,
              ease: "power4.inOut",
            },
            "-=0.75"
          );
      }, rootRef);

      return () => ctx.revert();
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      fallbackTimer = setTimeout(() => {
        document.body.style.overflow = prevOverflow;
        setIsDone(true);
      }, 250);
    });

    return () => {
      if (fallbackTimer) clearTimeout(fallbackTimer);
      document.body.style.overflow = prevOverflow;
      mm.revert();
    };
  }, [isDone]);

  if (isDone) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] pointer-events-auto"
    >
      {/* Trailing Deep Burgundy Curtain */}
      <div
        ref={secondaryCurtainRef}
        className="absolute inset-0 bg-[var(--color-burgundy)]"
      />

      {/* Primary Warm Cream Curtain matching #F8F5EC logo background */}
      <div
        ref={primaryCurtainRef}
        className="relative flex h-full w-full flex-col items-center justify-center bg-[#F8F5EC] px-6"
      >
        <div
          ref={logoWrapRef}
          className="flex flex-col items-center opacity-0"
        >
          <Image
            src="/images/logo-preloader.png"
            alt="Judy Yamout Personal Fitness Coach"
            width={573}
            height={354}
            priority
            className="w-[240px] sm:w-[300px] md:w-[340px] h-auto select-none"
          />
        </div>

        {/* Minimalist Hairline Progress Indicator */}
        <div
          ref={progressTrackRef}
          className="mt-6 h-[2px] w-36 sm:w-44 overflow-hidden rounded-full bg-[var(--color-burgundy)]/15"
        >
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left scale-x-0 bg-[var(--color-burgundy)]"
          />
        </div>

        <p
          ref={captionRef}
          className="mt-4 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.2em] text-[var(--color-burgundy)] opacity-0"
        >
          In-Home Training &bull; Doha
        </p>
      </div>
    </div>
  );
}
