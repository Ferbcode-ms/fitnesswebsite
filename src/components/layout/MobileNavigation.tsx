"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useState, useRef, useCallback } from "react";
import gsap from "gsap";
import { navigationConfig } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import type { NavItem } from "@/types";
import { Button } from "@/components/ui/Button";

interface MobileNavigationProps {
  settings?: {
    business_name?: string;
  };
}

/**
 * Full-screen warm cream mobile navigation slider (< lg) with GSAP drawer slide-in/out,
 * trailing Dusty Blush accent layer, staggered link reveal, scroll lock, and ESC/focus support.
 */
export function MobileNavigation({ settings }: MobileNavigationProps = {}) {
  const pathname = usePathname();
  const [isRendered, setIsRendered] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<NavItem | null>(null);

  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const accentLayerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const headerBarRef = useRef<HTMLDivElement>(null);
  const navListRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const isClosingRef = useRef(false);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const resetInstant = useCallback(() => {
    tlRef.current?.kill();
    isClosingRef.current = false;
    setIsRendered(false);
    setActiveSubmenu(null);
  }, []);

  const closeMenuAnimated = useCallback(() => {
    if (!isRendered || isClosingRef.current) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      resetInstant();
      openButtonRef.current?.focus();
      return;
    }

    isClosingRef.current = true;
    tlRef.current?.kill();

    const items = navListRef.current?.querySelectorAll("[data-mobile-nav-item]");
    const tl = gsap.timeline({
      onComplete: () => {
        isClosingRef.current = false;
        setIsRendered(false);
        setActiveSubmenu(null);
        openButtonRef.current?.focus();
      },
    });
    tlRef.current = tl;

    if (items && items.length > 0) {
      tl.to(items, {
        opacity: 0,
        x: -14,
        duration: 0.18,
        stagger: 0.02,
        ease: "power2.in",
      });
    }

    tl.to(
      [headerBarRef.current, ctaRef.current],
      {
        opacity: 0,
        duration: 0.16,
        ease: "power2.in",
      },
      "<"
    )
      .to(
        panelRef.current,
        {
          xPercent: -100,
          duration: 0.34,
          ease: "power3.in",
        },
        "-=0.06"
      )
      .to(
        accentLayerRef.current,
        {
          xPercent: -100,
          duration: 0.36,
          ease: "power3.in",
        },
        "-=0.26"
      );
  }, [isRendered, resetInstant]);

  const handleLinkClick = (href: string) => {
    // If staying on the current page, smoothly slide the drawer out.
    // Otherwise let PageTransition's z-[90] curtain cover it, then unmount via pathname change.
    if (href === pathname) {
      closeMenuAnimated();
    }
  };

  // Unmount cleanly whenever route transitions finish
  useEffect(() => {
    resetInstant();
  }, [pathname, resetInstant]);

  // Animate drawer in whenever opened
  useEffect(() => {
    if (!isRendered) return;

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeMenuAnimated();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      tlRef.current?.kill();
      const items = navListRef.current?.querySelectorAll("[data-mobile-nav-item]");

      gsap.set([accentLayerRef.current, panelRef.current], { xPercent: -100 });
      gsap.set([headerBarRef.current, ctaRef.current], { opacity: 0, y: 12 });
      if (items && items.length > 0) {
        gsap.set(items, { opacity: 0, y: 20, x: 0 });
      }

      const tl = gsap.timeline();
      tlRef.current = tl;

      tl.to(accentLayerRef.current, {
        xPercent: 0,
        duration: 0.36,
        ease: "power3.out",
      })
        .to(
          panelRef.current,
          {
            xPercent: 0,
            duration: 0.42,
            ease: "power3.out",
          },
          "-=0.28"
        )
        .to(
          headerBarRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.3,
            ease: "power2.out",
          },
          "-=0.22"
        );

      if (items && items.length > 0) {
        tl.to(
          items,
          {
            opacity: 1,
            y: 0,
            duration: 0.36,
            stagger: 0.055,
            ease: "power3.out",
          },
          "-=0.22"
        );
      }

      tl.to(
        ctaRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.32,
          ease: "power3.out",
        },
        "-=0.2"
      );
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isRendered, closeMenuAnimated]);

  // Animate submenu swap softly
  useEffect(() => {
    if (!isRendered || isClosingRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = navListRef.current?.querySelectorAll("[data-mobile-nav-item]");
    if (items && items.length > 0 && activeSubmenu !== null) {
      gsap.fromTo(
        items,
        { opacity: 0, x: 18 },
        {
          opacity: 1,
          x: 0,
          duration: 0.28,
          stagger: 0.045,
          ease: "power3.out",
        }
      );
    }
  }, [activeSubmenu, isRendered]);

  return (
    <div className="lg:hidden">
      <button
        ref={openButtonRef}
        type="button"
        aria-label={isRendered ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isRendered}
        onClick={() => {
          isClosingRef.current = false;
          setIsRendered(true);
        }}
        className="group flex h-10 w-10 cursor-pointer flex-col items-center justify-center gap-[6px] text-[var(--color-blush)] focus-visible:outline-2 focus-visible:outline-[var(--color-blush)] rounded-sm"
      >
        <span className="block h-[1.5px] w-6 bg-current transition-transform duration-200 group-hover:translate-x-0.5" />
        <span className="block h-[1.5px] w-6 bg-current transition-transform duration-200 group-hover:-translate-x-0.5" />
      </button>

      {isRendered && (
        <div
          ref={wrapperRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="fixed inset-0 z-[80] overflow-hidden"
        >
          {/* Trailing Dusty Blush Accent Backdrop */}
          <div
            ref={accentLayerRef}
            aria-hidden="true"
            className="absolute inset-0 bg-[var(--color-blush)] will-change-transform"
          />

          {/* Main Warm Cream Slider Panel */}
          <div
            ref={panelRef}
            className="relative flex h-full w-full flex-col justify-between bg-[var(--color-cream)] px-[var(--site-gutter)] py-6 text-[var(--color-burgundy)] will-change-transform"
          >
            {/* Drawer Header */}
            <div ref={headerBarRef} className="flex items-center justify-between">
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close navigation menu"
                onClick={closeMenuAnimated}
                className="flex h-10 w-10 cursor-pointer items-center justify-center text-[var(--color-burgundy)] transition-transform duration-200 hover:rotate-90 focus-visible:outline-2 focus-visible:outline-[var(--color-burgundy)] rounded-full"
              >
                <X className="h-6 w-6" aria-hidden="true" />
              </button>

              <Link
                href="/"
                onClick={() => handleLinkClick("/")}
                suppressHydrationWarning
                className="font-[family-name:var(--font-display)] text-2xl uppercase tracking-[var(--tracking-display)] text-[var(--color-burgundy)] focus-visible:outline-2 focus-visible:outline-[var(--color-burgundy)] rounded-sm"
              >
                <span suppressHydrationWarning>
                  {settings?.business_name || siteConfig.businessName}
                </span>
              </Link>

              <span className="w-10" aria-hidden="true" />
            </div>

            {/* Navigation Links */}
            <nav aria-label="Mobile primary navigation" className="my-auto w-full">
              <div ref={navListRef} className="mx-auto w-fit max-w-full">
                {activeSubmenu && activeSubmenu.children ? (
                  <div className="flex flex-col items-start gap-4 text-left">
                    <button
                      data-mobile-nav-item
                      type="button"
                      onClick={() => setActiveSubmenu(null)}
                      className="mb-2 inline-flex cursor-pointer items-center gap-1 font-[family-name:var(--font-mono)] text-sm uppercase tracking-[var(--tracking-nav)] text-[var(--color-burgundy)] hover:opacity-75 focus-visible:outline-2 focus-visible:outline-[var(--color-burgundy)] rounded-sm"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                      Back to Main Menu
                    </button>
                    {activeSubmenu.children.map((child) => (
                      <Link
                        data-mobile-nav-item
                        key={child.href}
                        href={child.href}
                        onClick={() => handleLinkClick(child.href)}
                        suppressHydrationWarning
                        className={`font-[family-name:var(--font-mono)] text-[22px] sm:text-[28px] leading-[1.2] uppercase tracking-[var(--tracking-nav)] transition-opacity duration-150 hover:opacity-70 focus-visible:outline-2 focus-visible:outline-[var(--color-burgundy)] rounded-sm ${
                          pathname === child.href ? "underline underline-offset-4 font-bold" : ""
                        }`}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <ul className="flex flex-col items-start gap-4 sm:gap-5 text-left">
                    {navigationConfig.mainNav.map((item) => (
                      <li key={item.label} data-mobile-nav-item>
                        {item.children && item.children.length > 0 ? (
                          <button
                            type="button"
                            onClick={() => setActiveSubmenu(item)}
                            className="inline-flex cursor-pointer items-center gap-2 font-[family-name:var(--font-mono)] text-[22px] sm:text-[28px] leading-[1.2] uppercase tracking-[var(--tracking-nav)] text-[var(--color-burgundy)] transition-opacity duration-150 hover:opacity-70 focus-visible:outline-2 focus-visible:outline-[var(--color-burgundy)] rounded-sm"
                          >
                            {item.label}
                            <ChevronRight className="h-6 w-6" aria-hidden="true" />
                          </button>
                        ) : (
                          <Link
                            href={item.href}
                            onClick={() => handleLinkClick(item.href)}
                            suppressHydrationWarning
                            className={`inline-block font-[family-name:var(--font-mono)] text-[22px] sm:text-[28px] leading-[1.2] uppercase tracking-[var(--tracking-nav)] transition-opacity duration-150 hover:opacity-70 focus-visible:outline-2 focus-visible:outline-[var(--color-burgundy)] rounded-sm ${
                              pathname === item.href ? "underline underline-offset-4 font-bold" : ""
                            }`}
                          >
                            {item.label}
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </nav>

            {/* Booking CTA Button */}
            <div ref={ctaRef} className="flex flex-col items-center gap-4 pb-4">
              <Button
                href={navigationConfig.bookingCta.href}
                onClick={() => handleLinkClick(navigationConfig.bookingCta.href)}
                variant="primary"
                size="lg"
                className="font-[family-name:var(--font-display)] text-[16px] tracking-[var(--tracking-display)] w-full max-w-xs"
              >
                {navigationConfig.bookingCta.label}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
