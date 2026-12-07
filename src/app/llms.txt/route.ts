import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

export function GET() {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://example.com").replace(/\/$/, "");

  const content = `# ${siteConfig.businessName} — ${siteConfig.coachName} In-Home Personal Training

> Private one-to-one in-home personal training and IFBB Elite Pro posing coaching for women across Doha, Qatar, delivered directly at the client's residence by Coach ${siteConfig.coachName}.

## Business Summary
- **Brand Name**: ${siteConfig.businessName}
- **Head Coach**: ${siteConfig.coachName} (IFBB Elite Pro Athlete; certified across NASM, ACE, ISSA, and NSCA standards)
- **Service Model**: Exclusively private 1-on-1 in-person training at the client's home, compound, or villa (coach brings portable resistance equipment). Online coaching is not currently offered.
- **Service Area**: Doha, Qatar (including West Bay, The Pearl-Qatar, Lusail, Al Waab, Al Sadd, Abu Hamour, and surrounding neighborhoods)
- **Contact Email**: ${siteConfig.contactEmail}
- **Phone / WhatsApp**: ${siteConfig.phoneNumber}
- **Instagram**: ${siteConfig.social.instagramUrl || "Available on contact page"}

## Core Pages
- [Home](${baseUrl}/): Overview of private 1-on-1 home personal training in Doha, client reviews, session packages, and coach bio.
- [Personal Training](${baseUrl}/personal-training): How in-home sessions work, training specializations, coaching standards, and frequently asked questions.
- [Packages & Pricing](${baseUrl}/pricing): Overview of Single Session (60 min), 8 Sessions Package, and 12 Sessions Package options.
- [About Judy Yamout](${baseUrl}/about): Coach Judy Yamout's training methodology, philosophy, and client transformation carousel.
- [Client Testimonials](${baseUrl}/testimonials): Reviews from private in-home personal training clients in Doha.
- [Book Consultation](${baseUrl}/appointments): Request a complimentary 15-minute discovery consultation or book an initial home movement screen.
- [Contact](${baseUrl}/contact): Direct inquiry form, coaching hours, email, and phone details.

## Legal & Client Policies
- [Terms and Conditions](${baseUrl}/terms)
- [Privacy Policy](${baseUrl}/privacy)
- [Cookie Policy](${baseUrl}/cookies)
- [Cancellation & Refund Policy](${baseUrl}/cancellation-refund)
- [Fitness & Medical Disclaimer](${baseUrl}/fitness-disclaimer)
- [Health Screening & Informed Consent](${baseUrl}/health-consent)
- [Liability Waiver](${baseUrl}/liability-waiver)
- [Accessibility Statement](${baseUrl}/accessibility)
`;

  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}

