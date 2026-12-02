import type { SiteConfig } from "@/types";

/**
 * Centralized site configuration for Judy Yamout's in-home personal training business.
 * Exclusively 1-on-1 personal training delivered at the client's home in Doha, Qatar.
 */
export const siteConfig: SiteConfig = {
  businessName: "judyyamout",
  coachName: "Judy Yamout",
  tagline: "Private One-to-One Personal Training in the Comfort of Your Home",
  description:
    "Exclusive one-to-one home personal fitness training in Doha, Qatar by Judy Yamout (IFBB Elite Pro Athlete). Delivering customized strength coaching, body recomposition, and competition posing directly to your doorstep.",
  contactEmail: "coach@fitness.com",
  phoneNumber: "+1 (555) 234-5678",
  location: "Doha, Qatar (In-Home Service Across Doha)",
  social: {
    instagramUrl: "https://www.instagram.com/coach_jy_/",
    facebookUrl: null,
  },
  availability: {
    onlineCoachingAvailable: false,
    onlineCoachingSummary: "",
    inPersonTrainingAvailable: true,
    inPersonSummary:
      "Accepting private in-home personal training clients across Doha, Qatar.",
  },
};
