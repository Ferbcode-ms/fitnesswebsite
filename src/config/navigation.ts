import type { NavigationConfig } from "@/types";

const coreLinks = [
  { label: "Home", href: "/" },
  { label: "Personal Training", href: "/personal-training" },
  { label: "Packages & Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
] as const;

export const legalLinks = [
  { label: "Terms of Service", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Cookie Policy", href: "/cookies" },
  { label: "Cancellation & Refunds", href: "/cancellation-refund" },
  { label: "Fitness Disclaimer", href: "/fitness-disclaimer" },
  { label: "Health Consent", href: "/health-consent" },
  { label: "Liability Waiver", href: "/liability-waiver" },
  { label: "Accessibility", href: "/accessibility" },
] as const;

/**
 * Single source of truth for primary navigation, dropdown menus,
 * booking destinations, and footer exploration links.
 */
export const navigationConfig: NavigationConfig = {
  mainNav: coreLinks.map((item) => ({
    label: item.label,
    href: item.href,
  })),
  bookingCta: {
    label: "Book Consultation",
    href: "/appointments",
  },
  footerNav: coreLinks.map(({ label, href }) => ({ label, href })),
  legalNav: legalLinks.map(({ label, href }) => ({ label, href })),
};
