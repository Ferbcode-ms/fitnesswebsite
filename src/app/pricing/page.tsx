import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { BottomSplitCtaSection } from "@/components/sections/home/BottomSplitCtaSection";
import { ClassesFaqSection } from "@/components/sections/classes/ClassesFaqSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { getServices, buildPageMetadata } from "@/lib/cms/queries";
import { Check, MapPin, Sparkles, Info } from "lucide-react";

export const revalidate = 3600;

const defaultMetadata: Metadata = {
  title: "Packages & Pricing | One-to-One Home Personal Training",
  description:
    "Transparent packages for private 1-on-1 personal training at your home in Doha, Qatar. Single sessions, 8-session, and 12-session transformation packages.",
  alternates: {
    canonical: "/pricing",
  },
  openGraph: {
    title: "Packages & Pricing | Judy Yamout In-Home Training",
    description:
      "Explore proposed personal training packages for private in-home sessions across Doha, Qatar.",
    url: "/pricing",
  },
};

export function generateMetadata() {
  return buildPageMetadata("pricing", defaultMetadata);
}

interface PricingPackage {
  id: string;
  name: string;
  sessionCount: string;
  duration: string;
  price: string;
  subprice: string;
  description: string;
  features: string[];
  isPopular?: boolean;
  ctaText: string;
  bookingParam: string;
}

const DEFAULT_PACKAGES: PricingPackage[] = [
  {
    id: "single-session",
    name: "Single Session",
    sessionCount: "1 Private Session",
    duration: "60 Minutes per Session",
    price: "[QAR ___ / Session]",
    subprice: "Pay-as-you-go in-home training",
    description:
      "Ideal for an initial assessment, movement screen, or flexible occasional training in your private home.",
    features: [
      "Coach travels directly to your home in Doha",
      "Full movement & posture assessment",
      "All resistance equipment provided",
      "Hands-on technique & biomechanics coaching",
      "Post-session workout & mobility recommendations",
    ],
    isPopular: false,
    ctaText: "Book Single Session",
    bookingParam: "single-session",
  },
  {
    id: "8-sessions",
    name: "8 Sessions Package",
    sessionCount: "8 Private Sessions",
    duration: "60 Minutes per Session",
    price: "[QAR ___]",
    subprice: "Recommended 2 sessions / week (1 month)",
    description:
      "Designed to establish consistent strength foundations, correct movement imbalances, and initiate noticeable body recomposition.",
    features: [
      "8 in-home 1-on-1 training sessions in Doha",
      "Comprehensive goal roadmap & body measurements",
      "Custom workout splits adapted to your schedule",
      "Equipment brought to your doorstep every session",
      "Direct coach WhatsApp support between workouts",
      "Priority recurring weekly time slot reservation",
    ],
    isPopular: true,
    ctaText: "Select 8 Sessions Package",
    bookingParam: "8-sessions",
  },
  {
    id: "12-sessions",
    name: "12 Sessions Package",
    sessionCount: "12 Private Sessions",
    duration: "60 Minutes per Session",
    price: "[QAR ___]",
    subprice: "Recommended 3 sessions / week (1 month) or 6 weeks",
    description:
      "Our premier body recomposition and competition posing package. Dedicated to serious physical sculpting, strength peaking, and postural excellence.",
    features: [
      "12 in-home 1-on-1 training sessions in Doha",
      "Full progressive overload periodization plan",
      "Includes IFBB Elite Pro competition posing (if requested)",
      "Weekly body composition & measurement tracking",
      "All specialized training equipment provided",
      "Guaranteed premium morning or evening time slot",
      "Flexible rescheduling policy (24 hours notice)",
    ],
    isPopular: false,
    ctaText: "Select 12 Sessions Package",
    bookingParam: "12-sessions",
  },
];

const PRICING_FAQS = [
  {
    id: "pricing-faq-1",
    question: "HOW MUCH DOES IN-HOME PERSONAL TRAINING IN DOHA COST?",
    answer:
      "Package rates depend on your chosen format (Single 60-minute Session, 8 Sessions Package, or 12 Sessions Package), preferred weekly frequency, and residential area in Doha. Exact QAR pricing is confirmed transparently during your complimentary initial consultation with zero obligation.",
  },
  {
    id: "pricing-faq-2",
    question: "WHAT IS INCLUDED IN EVERY SESSION PACKAGE?",
    answer:
      "Every package includes private 1-on-1 60-minute coaching with Coach Judy Yamout, all portable training equipment brought directly to your home, movement and posture screening, and customized strength programming. Multi-session packages add recurring schedule priority and direct WhatsApp coaching support.",
  },
  {
    id: "pricing-faq-3",
    question: "HOW DO I CHOOSE BETWEEN SINGLE, 8-SESSION, AND 12-SESSION PACKAGES?",
    answer:
      "A Single Session works well for an initial movement assessment or flexible check-ins. The 8 Sessions Package suits training twice per week across one month, while the 12 Sessions Package supports 2–3 sessions weekly for deeper strength progression, body recomposition, or optional IFBB posing preparation.",
  },
];

export default async function PricingPage() {
  const cmsServices = await getServices(true);

  const validInHomeServices = (cmsServices || []).filter(
    (s) =>
      s.service_type === "in_person" &&
      !/studio|online|remote|hybrid/i.test(`${s.title} ${s.badge ?? ""} ${s.pricing_tier ?? ""}`)
  );

  const packages: PricingPackage[] =
    validInHomeServices.length > 0
      ? validInHomeServices.map((s, idx) => ({
          id: s.id,
          name: s.title,
          sessionCount: s.badge || (idx === 0 ? "1 Session" : idx === 1 ? "8 Sessions" : "12 Sessions"),
          duration: s.badge || "60 Minutes per Session",
          price: s.pricing_tier || (idx === 0 ? "[QAR ___ / Session]" : "[QAR ___]"),
          subprice: "",
          description: s.summary,
          features:
            Array.isArray(s.features) && s.features.length > 0
              ? (s.features as string[])
              : DEFAULT_PACKAGES[idx % DEFAULT_PACKAGES.length].features,
          isPopular: idx === 1,
          ctaText: s.cta_text || "Select Package",
          bookingParam:
            s.cta_link && s.cta_link.includes("package=")
              ? s.cta_link.split("package=")[1]
              : s.title.toLowerCase().includes("single")
              ? "single-session"
              : s.title.toLowerCase().includes("8")
              ? "8-sessions"
              : s.title.toLowerCase().includes("12")
              ? "12-sessions"
              : s.title.toLowerCase().replace(/\s+/g, "-"),
        }))
      : DEFAULT_PACKAGES;

  return (
    <>
      <JsonLd
        type="breadcrumbs"
        breadcrumbs={[
          { name: "Home", item: "/" },
          { name: "Packages & Pricing", item: "/pricing" },
        ]}
      />
      <JsonLd
        type="service"
        serviceName="In-Home Personal Training Packages — Doha"
        serviceDescription="Single session, 8-session, and 12-session private in-home personal training packages in Doha, Qatar."
        servicePath="/pricing"
      />
      <JsonLd type="faq" faqs={PRICING_FAQS} />

      {/* Band 1: Hero (Deep Burgundy) */}
      <section className="relative w-full bg-[var(--color-burgundy)] text-[var(--color-blush)] py-16 md:py-24 overflow-hidden">
        <Container>
          <div className="max-w-6xl text-center mx-auto">
            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--color-blush)]/15 px-4 py-1.5 font-[family-name:var(--font-mono)] text-[12px] uppercase tracking-wider text-[var(--color-blush)]">
              <MapPin className="h-3.5 w-3.5" /> Doha, Qatar &bull; 1-on-1 In-Home Training
            </span>
            <EditorialHeading
              as="h1"
              size="h1"
              className="mt-6 leading-[1.06] text-[var(--color-blush)]"
            >
              PACKAGES &amp; <em>Pricing.</em>
            </EditorialHeading>
            <p className="mt-12 md:mt-14 text-[16px] md:text-[19px] leading-[1.6] text-[var(--color-cream)]/90 max-w-2xl mx-auto">
              Clear, transparent packages for private one-to-one personal training delivered directly to your home in Doha. No gym memberships or facility fees required.
            </p>
          </div>
        </Container>
      </section>

      {/* Band 2: Proposed Package Cards (Warm Cream) */}
      <section className="relative w-full bg-[var(--color-cream)] text-[var(--color-burgundy)] rounded-t-[28px] md:rounded-t-[36px] py-16 md:py-24">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
            <span className="font-[family-name:var(--font-mono)] text-[12px] md:text-[13px] uppercase tracking-wider text-[var(--color-burgundy)]/75">
              Personal Training Options
            </span>
            <EditorialHeading
              as="h2"
              size="h2"
              className="mt-3 text-[var(--color-burgundy)] leading-[1.05]"
            >
              CHOOSE YOUR <em>Session</em> PACKAGE.
            </EditorialHeading>
           
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch max-w-[1220px] mx-auto pt-2">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className={`relative rounded-[var(--radius-card-lg)] p-8 md:p-9 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 ${
                  pkg.isPopular
                    ? "bg-[var(--color-burgundy)] text-[var(--color-cream)] md:-translate-y-2"
                    : "bg-white text-[var(--color-burgundy)]"
                }`}
              >
                {pkg.isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-[var(--color-sand)] px-4 py-1.5 font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-wider text-[var(--color-espresso)] whitespace-nowrap">
                    <Sparkles className="h-3 w-3" /> Most Popular
                  </div>
                )}

                <div>
                  <div className="mb-6">
                    <h3
                      className={`font-[family-name:var(--font-display)] text-[26px] md:text-[30px] uppercase tracking-[var(--tracking-display)] leading-[1.1] ${
                        pkg.isPopular ? "text-[var(--color-blush)]" : "text-[var(--color-burgundy)]"
                      }`}
                    >
                      {pkg.name}
                    </h3>
                    <span
                      className={`mt-4 font-[family-name:var(--font-display)] text-[32px] md:text-[38px] leading-none tracking-tight block ${
                        pkg.isPopular ? "text-[var(--color-cream)]" : "text-[var(--color-burgundy)]"
                      }`}
                    >
                      {pkg.price}
                    </span>
                    <span
                      className={`mt-2 text-[12px] font-[family-name:var(--font-mono)] uppercase tracking-wider block ${
                        pkg.isPopular ? "text-[var(--color-blush)]/85" : "text-[var(--color-burgundy)]/65"
                      }`}
                    >
                      {pkg.duration}
                    </span>
                  </div>

                  {/* Feature Checklist */}
                  <ul className="space-y-3.5 text-[14px] border-t border-current/15 pt-6">
                    {pkg.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-3">
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full mt-0.5 ${
                            pkg.isPopular
                              ? "bg-[var(--color-blush)] text-[var(--color-burgundy)]"
                              : "bg-[var(--color-burgundy)] text-[var(--color-cream)]"
                          }`}
                        >
                          <Check className="h-3 w-3" />
                        </span>
                        <span
                          className={`leading-snug ${
                            pkg.isPopular ? "text-[var(--color-cream)]/90" : "text-[var(--color-burgundy)]/85"
                          }`}
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-current/15">
                  <Button
                    href={`/appointments?package=${encodeURIComponent(pkg.bookingParam)}`}
                    variant={pkg.isPopular ? "blush" : "primary"}
                    size="lg"
                    className="w-full text-center font-[family-name:var(--font-display)] text-[15px] tracking-[var(--tracking-display)]"
                  >
                    {pkg.ctaText}
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Pricing Note Card */}
          <div className="mt-12 md:mt-16 max-w-3xl mx-auto">
            <Card theme="sand" radius="md" className="p-6 md:p-8 flex items-start gap-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-burgundy)] text-[var(--color-cream)] mt-0.5">
                <Info className="h-4 w-4" />
              </div>
              <div className="text-[14px] leading-relaxed text-[var(--color-espresso)]/90">
                <strong className="font-[family-name:var(--font-mono)] text-[12px] uppercase tracking-wider text-[var(--color-burgundy)] block mb-1">
                  Note on Package Rates
                </strong>
                The package structures above reflect proposed in-home personal training options. Final pricing is confirmed directly during your initial consultation based on your location in Doha and weekly training schedule.
              </div>
            </Card>
          </div>
        </Container>
      </section>

      {/* Band 3: Pricing AEO Questions & Answers */}
      <ClassesFaqSection
        badge="Pricing Questions"
        heading="PACKAGES & Pricing ANSWERS."
        subtext="Clear answers on what each in-home package includes, how rates work in Doha, and which plan matches your weekly schedule."
        faqs={PRICING_FAQS}
        className="bg-white border-t border-[var(--color-burgundy)]/15"
      />

      {/* Band 4: Consultation Callout (Dusty Blush) */}
      <BottomSplitCtaSection
        headline={<>NOT SURE WHICH <em>Package</em> FITS?</>}
        subtitle="Book an initial in-home assessment session. Coach Judy Yamout will evaluate your baseline mechanics, discuss your goals, and recommend the best training package for your lifestyle."
        ctaText="Schedule Initial Assessment"
        ctaHref="/appointments"
        secondaryCtaText="How Personal Training Works"
        secondaryCtaHref="/personal-training"
      />
    </>
  );
}

