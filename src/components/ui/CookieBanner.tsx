"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie, Shield, X, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/Button";

const STORAGE_KEY = "fitness_cookie_consent_v1";

interface CookiePreferences {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
  timestamp: string;
}

export function CookieBanner() {
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [analyticsConsent, setAnalyticsConsent] = useState(false);
  const [marketingConsent, setMarketingConsent] = useState(false);

  useEffect(() => {
    setMounted(true);

    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed: CookiePreferences = JSON.parse(stored);
        setAnalyticsConsent(Boolean(parsed.analytics));
        setMarketingConsent(Boolean(parsed.marketing));
      } else {
        // Show banner if no consent previously recorded
        setIsOpen(true);
      }
    } catch {
      setIsOpen(true);
    }

    const handleOpenModal = () => {
      setShowModal(true);
      setIsOpen(false);
    };

    window.addEventListener("open_cookie_preferences", handleOpenModal);
    return () => {
      window.removeEventListener("open_cookie_preferences", handleOpenModal);
    };
  }, []);

  const saveConsent = (analytics: boolean, marketing: boolean) => {
    const preferences: CookiePreferences = {
      essential: true,
      analytics,
      marketing,
      timestamp: new Date().toISOString(),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
      window.dispatchEvent(
        new CustomEvent("cookie_consent_updated", { detail: preferences })
      );
    } catch {
      // storage unavailable
    }

    setAnalyticsConsent(analytics);
    setMarketingConsent(marketing);
    setIsOpen(false);
    setShowModal(false);
  };

  const handleAcceptAll = () => saveConsent(true, true);
  const handleRejectNonEssential = () => saveConsent(false, false);
  const handleSaveCustom = () => saveConsent(analyticsConsent, marketingConsent);

  if (!mounted || (!isOpen && !showModal)) {
    return null;
  }

  return (
    <>
      {/* 1. Floating Bottom-Right Banner (Initial Prompt) */}
      {isOpen && !showModal && (
        <aside
          role="region"
          aria-label="Cookie Consent"
          className="fixed bottom-4 right-4 z-50 w-[calc(100%-2rem)] max-w-sm sm:max-w-md rounded-2xl border border-[var(--color-blush)]/30 bg-[var(--color-burgundy)] p-5 sm:p-6 text-[var(--color-cream)] shadow-2xl transition-all"
        >
          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-3">
              <Cookie className="h-5 w-5 shrink-0 text-[var(--color-blush)] mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <p className="font-[family-name:var(--font-mono)] text-[12px] uppercase tracking-wider font-bold text-[var(--color-blush)]">
                  Privacy &amp; Cookie Preferences
                </p>
                <p className="text-[12px] sm:text-[13px] leading-relaxed text-[var(--color-cream)]/90">
                  We use essential technical cookies to ensure our website functions securely. We also respect your choice regarding optional analytics. We do not sell your personal data. Learn more in our{" "}
                  <Link
                    href="/cookies"
                    className="underline text-[var(--color-blush)] hover:opacity-80"
                  >
                    Cookie Policy
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/privacy"
                    className="underline text-[var(--color-blush)] hover:opacity-80"
                  >
                    Privacy Policy
                  </Link>.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-[var(--color-blush)]/15">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => setShowModal(true)}
                className="border-[var(--color-blush)]/40 text-[var(--color-cream)] hover:bg-[var(--color-blush)]/10 text-[11px] font-[family-name:var(--font-mono)] uppercase cursor-pointer py-1.5 px-3"
              >
                Customize
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={handleRejectNonEssential}
                className="border-[var(--color-blush)]/40 text-[var(--color-cream)] hover:bg-[var(--color-blush)]/10 text-[8px] font-[family-name:var(--font-mono)] uppercase cursor-pointer py-1.5 px-3"
              >
                Reject Non-Essential
              </Button>
              <Button
                type="button"
                variant="blush"
                size="sm"
                onClick={handleAcceptAll}
                className="bg-[var(--color-blush)] text-[var(--color-burgundy)] hover:opacity-90 font-bold text-[8px] font-[family-name:var(--font-mono)] uppercase cursor-pointer py-1.5 px-4"
              >
                Accept All
              </Button>
            </div>
          </div>
        </aside>
      )}

      {/* 2. Detailed Preferences Modal */}
      {showModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-xl border border-[var(--color-burgundy)]/30 bg-[var(--color-cream)] p-6 sm:p-8 text-[var(--color-espresso)] shadow-2xl">
            {/* Header */}
            <div className="flex items-start justify-between border-b border-[var(--color-burgundy)]/15 pb-4">
              <div className="flex items-center gap-2.5">
                <SlidersHorizontal className="h-5 w-5 text-[var(--color-burgundy)]" aria-hidden="true" />
                <h2
                  id="cookie-modal-title"
                  className="font-[family-name:var(--font-display)] text-[20px] uppercase tracking-wide text-[var(--color-burgundy)]"
                >
                  Cookie Preference Center
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="rounded p-1 text-[var(--color-burgundy)] hover:bg-[var(--color-burgundy)]/10 focus-visible:outline-2 focus-visible:outline-[var(--color-burgundy)]"
                aria-label="Close preferences modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Description */}
            <p className="mt-4 text-[13px] sm:text-[14px] leading-relaxed text-[var(--color-espresso)]/85">
              Customize which categories of cookies you consent to. Essential cookies cannot be turned off as they are required for security and core navigation.
            </p>

            {/* Category Cards */}
            <div className="mt-6 space-y-4">
              {/* Category 1: Strictly Necessary */}
              <div className="rounded-lg border border-[var(--color-burgundy)]/20 bg-white p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-[var(--color-burgundy)]" aria-hidden="true" />
                    <span className="font-bold text-[14px] text-[var(--color-burgundy)] font-[family-name:var(--font-mono)] uppercase">
                      Strictly Necessary (Essential)
                    </span>
                  </div>
                  <span className="rounded bg-[var(--color-burgundy)]/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[var(--color-burgundy)]">
                    Always Active
                  </span>
                </div>
                <p className="mt-2 text-[12px] sm:text-[13px] text-[var(--color-espresso)]/80">
                  Required for secure account authentication (Supabase), DDoS protection and bot filtering (Cloudflare), and saving your consent status.
                </p>
              </div>

              {/* Category 2: Analytics & Performance */}
              <div className="rounded-lg border border-[var(--color-burgundy)]/20 bg-white p-4">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[14px] text-[var(--color-burgundy)] font-[family-name:var(--font-mono)] uppercase">
                    Analytics &amp; Performance
                  </span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={analyticsConsent}
                      onChange={(e) => setAnalyticsConsent(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--color-burgundy)]"></div>
                  </label>
                </div>
                <p className="mt-2 text-[12px] sm:text-[13px] text-[var(--color-espresso)]/80">
                  Helps us understand aggregated traffic volume and page performance to improve our fitness coaching platform. We do not track individuals across third-party websites.
                </p>
              </div>

              {/* Category 3: Marketing & Advertising */}
              <div className="rounded-lg border border-[var(--color-burgundy)]/20 bg-white p-4">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[14px] text-[var(--color-burgundy)] font-[family-name:var(--font-mono)] uppercase">
                    Marketing &amp; Retargeting
                  </span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={marketingConsent}
                      onChange={(e) => setMarketingConsent(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--color-burgundy)]"></div>
                  </label>
                </div>
                <p className="mt-2 text-[12px] sm:text-[13px] text-[var(--color-espresso)]/80">
                  Used if promotional campaigns or event announcements are active. We never share health intake questionnaires or sensitive fitness data with ad networks.
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-6 flex flex-col-reverse sm:flex-row items-center justify-end gap-2 border-t border-[var(--color-burgundy)]/15 pt-4">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={handleRejectNonEssential}
                className="w-full sm:w-auto text-[12px] font-[family-name:var(--font-mono)] uppercase cursor-pointer"
              >
                Reject All Non-Essential
              </Button>
              <Button
                type="button"
                variant="primary"
                size="sm"
                onClick={handleSaveCustom}
                className="w-full sm:w-auto text-[12px] font-[family-name:var(--font-mono)] uppercase cursor-pointer"
              >
                Save My Preferences
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
