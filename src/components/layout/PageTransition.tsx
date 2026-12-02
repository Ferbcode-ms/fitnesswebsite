"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { navigationConfig } from "@/config/navigation";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface PageTransitionProps {
  children: React.ReactNode;
}

type TransitionPhase = "idle" | "entering" | "waiting-route" | "exiting";

const routeLabels = new Map<string, string>([
  ...navigationConfig.mainNav.map((item) => [item.href, item.label] as const),
  [navigationConfig.bookingCta.href, navigationConfig.bookingCta.label],
  ...(navigationConfig.legalNav ?? []).map((item) => [item.href, item.label] as const),
]);

function getRouteLabel(targetPathname: string): string {
  const exact = routeLabels.get(targetPathname);
  if (exact) return exact;

  const segment = targetPathname.replace(/^\/+|\/+$/g, "").split("/").pop();
  return segment ? segment.replace(/-/g, " ") : "Home";
}

/**
 * Two-phase GSAP route transition for public pages (no logo).
 * On internal link click, sweeps a Blush-rimmed Burgundy ribbon upward, reveals the
 * destination page title centered on the curtain, then lifts off as the new route renders.
 */
export function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const router = useRouter();

  const [transitionLabel, setTransitionLabel] = useState("");

  const isFirstMount = useRef(true);
  const pathnameRef = useRef(pathname);
  const phaseRef = useRef<TransitionPhase>("idle");
  const activeTlRef = useRef<gsap.core.Timeline | null>(null);
  const safetyTimerRef = useRef<number | null>(null);

  pathnameRef.current = pathname;

  const contentRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const primaryRef = useRef<HTMLDivElement>(null);
  const secondaryRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const clearSafetyTimer = () => {
      if (safetyTimerRef.current !== null) {
        window.clearTimeout(safetyTimerRef.current);
        safetyTimerRef.current = null;
      }
    };

    const handleClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (
        !anchor ||
        anchor.target === "_blank" ||
        anchor.hasAttribute("download") ||
        anchor.dataset.noTransition === "true"
      ) {
        return;
      }

      const rawHref = anchor.getAttribute("href");
      if (!rawHref || rawHref.startsWith("#")) {
        return;
      }

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (
        !overlayRef.current ||
        url.origin !== window.location.origin ||
        url.pathname.startsWith("/admin") ||
        url.pathname === pathnameRef.current
      ) {
        return;
      }

      e.preventDefault();

      if (phaseRef.current !== "idle") {
        return;
      }

      const nextUrl = `${url.pathname}${url.search}${url.hash}`;
      phaseRef.current = "entering";
      setTransitionLabel(getRouteLabel(url.pathname));
      router.prefetch(nextUrl);

      activeTlRef.current?.kill();
      clearSafetyTimer();

      gsap.set(overlayRef.current, { display: "block", pointerEvents: "auto" });
      gsap.set([secondaryRef.current, primaryRef.current], { yPercent: 100 });
      gsap.set(labelRef.current, { yPercent: 110, opacity: 0, y: 0 });

      const tl = gsap.timeline({
        onComplete: () => {
          phaseRef.current = "waiting-route";
          router.push(nextUrl);

          safetyTimerRef.current = window.setTimeout(() => {
            if (phaseRef.current !== "waiting-route") return;
            phaseRef.current = "exiting";
            const fallbackTl = gsap.timeline({
              onComplete: () => {
                phaseRef.current = "idle";
                gsap.set(overlayRef.current, {
                  display: "none",
                  pointerEvents: "none",
                });
              },
            });
            fallbackTl
              .to(labelRef.current, {
                opacity: 0,
                y: -16,
                duration: 0.2,
                ease: "power2.in",
              })
              .to(
                [primaryRef.current, secondaryRef.current],
                {
                  yPercent: -100,
                  duration: 0.45,
                  stagger: 0.08,
                  ease: "power3.out",
                },
                "-=0.1"
              );
          }, 8000);
        },
      });

      activeTlRef.current = tl;

      tl.to(secondaryRef.current, {
        yPercent: 0,
        duration: 0.36,
        ease: "power3.inOut",
      })
        .to(
          primaryRef.current,
          {
            yPercent: 0,
            duration: 0.4,
            ease: "power3.inOut",
          },
          "-=0.26"
        )
        .to(
          labelRef.current,
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.34,
            ease: "power3.out",
          },
          "-=0.18"
        )
        .to({}, { duration: 0.16 });
    };

    document.addEventListener("click", handleClick, { capture: true });
    return () => {
      document.removeEventListener("click", handleClick, { capture: true });
      clearSafetyTimer();
      activeTlRef.current?.kill();
    };
  }, [router]);

  useIsomorphicLayoutEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }

    if (safetyTimerRef.current !== null) {
      window.clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }

    gsap.registerPlugin(ScrollTrigger);
    activeTlRef.current?.kill();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      phaseRef.current = "idle";
      gsap.set(overlayRef.current, { display: "none", pointerEvents: "none" });
      gsap.set(contentRef.current, { clearProps: "transform,opacity" });
      ScrollTrigger.refresh();
      return;
    }

    const hadCurtainCover = phaseRef.current !== "idle";

    if (!hadCurtainCover) {
      gsap.set(overlayRef.current, { display: "none", pointerEvents: "none" });
      gsap.fromTo(
        contentRef.current,
        { opacity: 0.35, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          ease: "power2.out",
          clearProps: "transform,opacity",
          onComplete: () => {
            ScrollTrigger.refresh();
          },
        }
      );
      return;
    }

    phaseRef.current = "exiting";
    gsap.set(overlayRef.current, { display: "block", pointerEvents: "none" });
    gsap.set([primaryRef.current, secondaryRef.current], { yPercent: 0 });
    gsap.set(contentRef.current, { opacity: 0, y: 18 });

    const tl = gsap.timeline({
      onComplete: () => {
        phaseRef.current = "idle";
        gsap.set(overlayRef.current, { display: "none" });
        gsap.set(contentRef.current, { clearProps: "transform,opacity" });
        ScrollTrigger.refresh();
      },
    });

    activeTlRef.current = tl;

    tl.to(labelRef.current, {
      opacity: 0,
      y: -18,
      duration: 0.22,
      ease: "power2.in",
    })
      .to(
        primaryRef.current,
        {
          yPercent: -100,
          duration: 0.56,
          ease: "power3.out",
        },
        "-=0.1"
      )
      .to(
        secondaryRef.current,
        {
          yPercent: -100,
          duration: 0.56,
          ease: "power3.out",
        },
        "-=0.44"
      )
      .to(
        contentRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.48,
          ease: "power3.out",
        },
        "-=0.46"
      );
  }, [pathname]);

  return (
    <>
      <div
        ref={overlayRef}
        aria-hidden="true"
        style={{ display: "none" }}
        className="fixed inset-0 z-[90] pointer-events-none overflow-hidden"
      >
        <div
          ref={secondaryRef}
          className="absolute inset-0 bg-[var(--color-blush)] will-change-transform"
        />
        <div
          ref={primaryRef}
          className="relative flex h-full w-full items-center justify-center bg-[var(--color-burgundy)] px-6 will-change-transform"
        >
          <div className="overflow-hidden py-2 text-center">
            <span
              ref={labelRef}
              className="block font-[family-name:var(--font-display)] text-[clamp(2.25rem,6.5vw,4.75rem)] leading-[1.05] uppercase tracking-[var(--tracking-display)] text-[var(--color-blush)] will-change-transform"
            >
              {transitionLabel}
            </span>
          </div>
        </div>
      </div>

      <div ref={contentRef} className="flex flex-1 flex-col">
        {children}
      </div>
    </>
  );
}
