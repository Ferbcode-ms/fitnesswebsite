import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { Card, type CardTheme } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { ClassesFaqSection } from "@/components/sections/classes/ClassesFaqSection";
import { BottomSplitCtaSection } from "@/components/sections/home/BottomSplitCtaSection";
import { getPageSections, buildPageMetadata } from "@/lib/cms/queries";
import type { FaqItem } from "@/components/ui/FaqAccordion";
import {
  Check,
  MapPin,
  ArrowRight,
} from "lucide-react";

export const revalidate = 3600;

const defaultMetadata: Metadata = {
  title: "One-to-One Home Personal Training",
  description:
    "Private, bespoke one-to-one personal fitness coaching in the comfort of your home in Doha, Qatar. Coach Judy Yamout travels directly to your doorstep with customized training.",
  alternates: {
    canonical: "/personal-training",
  },
  openGraph: {
    title: "One-to-One Home Personal Training | Judy Yamout",
    description:
      "Exclusive female personal training in the comfort and privacy of your own home in Doha, Qatar.",
    url: "/personal-training",
  },
};

export function generateMetadata() {
  return buildPageMetadata("personal-training", defaultMetadata);
}

const BENEFITS: Array<{
  eyebrow: string;
  title: string;
  description: string;
  theme: CardTheme;
}> = [
  {
    eyebrow: "01 / Total Privacy",
    title: "In the Comfort of Your Home",
    description:
      "No crowded gym floors, no waiting for equipment, and complete privacy. Train in your own home environment where you feel 100% comfortable, focused, and confident.",
    theme: "cream",
  },
  {
    eyebrow: "02 / Zero Commute",
    title: "Zero Travel or Gym Traffic",
    description:
      "Save hours every week. Coach Judy Yamout travels directly to your villa, apartment, or compound across Doha—fitting workouts seamlessly into your schedule.",
    theme: "white",
  },
  {
    eyebrow: "03 / 1-on-1 Bespoke",
    title: "100% Tailored to Your Goals",
    description:
      "Every workout, exercise selection, and movement tempo is designed around your individual anatomy, starting fitness baseline, and body recomposition goals.",
    theme: "white",
  },
  {
    eyebrow: "04 / Elite Standard",
    title: "IFBB Elite Pro Instruction",
    description:
      "Train one-to-one with a competitive IFBB athlete (Fitness Bikini 3rd, Fit Model 2nd). Learn safe biomechanics, posture alignment, and progressive strength from day one.",
    theme: "burgundy",
  },
];

const STEPS = [
  {
    number: "01",
    title: "Initial In-Home Assessment",
    description:
      "We begin with an in-depth consultation in your home—assessing movement mechanics, posture, baseline stamina, and injury history.",
  },
  {
    number: "02",
    title: "Bespoke Progression Plan",
    description:
      "A personalized training roadmap is built around your weekly schedule, whether you train 2, 3, or 4 times per week.",
  },
  {
    number: "03",
    title: "Doorstep Training Delivery",
    description:
      "Judy arrives promptly at your home with specialized equipment. Each 60-minute session is focused entirely on your technique.",
  },
  {
    number: "04",
    title: "Measurement & Accountability",
    description:
      "Consistent progress tracking ensures you steadily build strength, improve alignment, and see lasting body composition changes.",
  },
];

const GUARANTEES = [
  "Exclusively one-to-one coaching with zero outside distractions",
  "All mobile resistance equipment cleaned, disinfected, and provided",
  "Rigorous technique coaching by an IFBB Elite Pro Athlete",
  "Flexible rescheduling policy with 24 hours advance notice",
];

const GOALS: Array<{
  subtitle: string;
  title: string;
  description: string;
  theme: CardTheme;
}> = [
  {
    subtitle: "Progressive Resistance",
    title: "Female Strength & Lean Muscle Tone",
    description:
      "Build functional strength, sculpted shoulders, defined glutes, and metabolic vitality through structured, joint-friendly progressive overload.",
    theme: "white",
  },
  {
    subtitle: "Metabolic Conditioning",
    title: "Fat Loss & Body Recomposition",
    description:
      "Targeted body recomposition that prioritizes muscle retention and metabolic health, avoiding draining crash diets or exhausting cardio burnout.",
    theme: "blush",
  },
  {
    subtitle: "Stage & Symmetry",
    title: "IFBB Pro & Bikini Competition Posing",
    description:
      "Specialized 1-on-1 posing instruction for competitive athletes. Master mandatory turns, dynamic stage flow, posture angles, and confidence.",
    theme: "blush",
  },
  {
    subtitle: "Movement Mechanics",
    title: "Posture, Core Stability & Mobility",
    description:
      "Target muscular imbalances caused by desk work or lifestyle habits. Strengthen the deep core and glutes to restore pain-free, upright posture.",
    theme: "cream",
  },
  {
    subtitle: "Gentle Rebuilding",
    title: "Prenatal & Postpartum Safe Return",
    description:
      "Safely navigate exercise adaptations during pregnancy and rehabilitate abdominal wall connection and pelvic floor stability postpartum.",
    theme: "white",
  },
];

const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question: "DO I NEED TO OWN GYM EQUIPMENT AT HOME?",
    answer:
      "Not at all. Coach Judy travels with all the necessary training gear—including resistance bands, adjustable weights, sliders, and mobility mats. If you already have a home gym or basic weights, she will seamlessly integrate them into your custom programming.",
  },
  {
    id: "faq-2",
    question: "HOW MUCH SPACE IS NEEDED IN MY HOME?",
    answer:
      "A standard living room area, private terrace, or spare room with enough space to lie down and extend your arms (approx. 2m x 2m) is more than enough for high-yield personal training.",
  },
  {
    id: "faq-3",
    question: "WHICH AREAS IN DOHA DO YOU TRAVEL TO?",
    answer:
      "Judy travels to residential villas, compounds, and apartments across Doha, including The Pearl-Qatar, West Bay, Lusail, Al Waab, Al Sadd, Abu Hamour, and surrounding neighborhoods.",
  },
  {
    id: "faq-4",
    question: "CAN COMPLETE BEGINNERS START WITH IN-HOME PERSONAL TRAINING?",
    answer:
      "Absolutely. In-home training is ideal for beginners because it eliminates gym intimidation. Every movement is taught from foundational mechanics up, ensuring safe, confidence-building progress.",
  },
  {
    id: "faq-5",
    question: "WHAT ARE THE BENEFITS OF 1-ON-1 IN-HOME TRAINING VS. A COMMERCIAL GYM?",
    answer:
      "Private in-home coaching eliminates Doha traffic commutes, shared equipment wait times, and crowded gym distractions while giving you total privacy and 100% of Coach Judy Yamout's hands-on attention on every repetition.",
  },
  {
    id: "faq-6",
    question: "HOW CAN I START IN-HOME PERSONAL TRAINING IN DOHA?",
    answer:
      "Begin by submitting a brief consultation request on our appointments page. Coach Judy contacts you directly to discuss your goals, schedule a complimentary 15-minute discovery chat, and arrange your first doorstep movement assessment.",
  },
  {
    id: "faq-7",
    question: "DO YOU OFFER ONLINE FITNESS COACHING OR ONLY IN-HOME SESSIONS?",
    answer:
      "Coach Judy Yamout focuses exclusively on private 1-on-1 in-home personal training across Doha, Qatar, ensuring real-time form correction, tactile cueing, and hands-on posture coaching in every workout.",
  },
];

export default async function PersonalTrainingPage() {
  const sections = await getPageSections("personal-training");
  const mainSection = sections.find((s) => s.section_key === "main");
  const cmsContent = (mainSection?.content || {}) as Record<string, unknown>;

  const heroBadge =
    (cmsContent.heroBadge as string) ||
    "Doha, Qatar • 1-on-1 In-Home Personal Training";
  const heroSubtitle =
    (mainSection?.subtitle as string) ||
    "Transform your strength, body composition, and confidence without ever stepping into a crowded gym. Coach Judy Yamout travels directly to your residence with customized equipment and undivided attention.";
  const customBenefits = Array.isArray(cmsContent.benefits)
    ? (cmsContent.benefits as Array<{ eyebrow: string; title: string; description: string }>).map(
        (b, i) => ({
          eyebrow: b.eyebrow || BENEFITS[i % BENEFITS.length].eyebrow,
          title: b.title || BENEFITS[i % BENEFITS.length].title,
          description: b.description || BENEFITS[i % BENEFITS.length].description,
          theme: BENEFITS[i % BENEFITS.length].theme,
        })
      )
    : BENEFITS;
  const customSteps = Array.isArray(cmsContent.steps)
    ? (cmsContent.steps as Array<{ number: string; title: string; description: string }>)
    : STEPS;
  const customGuarantees = Array.isArray(cmsContent.guarantees)
    ? (cmsContent.guarantees as string[])
    : GUARANTEES;
  const customFaqs = Array.isArray(cmsContent.faqs)
    ? (cmsContent.faqs as FaqItem[])
    : FAQS;

  return (
    <>
      <JsonLd
        type="breadcrumbs"
        breadcrumbs={[
          { name: "Home", item: "/" },
          { name: "Personal Training", item: "/personal-training" },
        ]}
      />
      <JsonLd
        type="service"
        serviceName="One-to-One Home Personal Training"
        serviceDescription="Private in-home female fitness coaching delivered directly to your doorstep in Doha, Qatar."
        servicePath="/personal-training"
      />
      <JsonLd type="faq" faqs={customFaqs} />

      {/* Band 1: Hero Section (Deep Burgundy) */}
      <section className="relative w-full bg-[var(--color-burgundy)] text-[var(--color-blush)] py-12 md:py-16 overflow-hidden">
        <Container>
          <div className="max-w-6xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--color-blush)]/15 px-4 py-1.5 font-[family-name:var(--font-mono)] text-[12px] uppercase tracking-wider text-[var(--color-blush)]">
              <MapPin className="h-3.5 w-3.5" /> {heroBadge}
            </span>

            <EditorialHeading
              as="h1"
              size="custom"
              className="mt-5 text-[clamp(2.8rem,7.2vw,6.8rem)] leading-[0.98] tracking-[var(--tracking-display)] text-[var(--color-blush)]"
            >
              {(mainSection?.title as string) || (
                <>
                  ONE-TO-ONE <em>Personal</em> TRAINING AT YOUR HOME.
                </>
              )}
            </EditorialHeading>

            <p className="mt-6 text-[16px] md:text-[18px] leading-[1.6] text-[var(--color-cream)]/90 max-w-2xl mx-auto">
              {heroSubtitle}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
              <Button
                href="/appointments"
                variant="blush"
                size="lg"
                className="font-[family-name:var(--font-display)] text-[16px] tracking-[var(--tracking-display)]"
              >
                Book In-Home Consultation
              </Button>
              <Button
                href="/pricing"
                variant="outline-cream"
                size="lg"
                className="font-[family-name:var(--font-display)] text-[16px] tracking-[var(--tracking-display)] hover:bg-[var(--color-cream)] hover:text-[var(--color-burgundy)]"
              >
                View Packages &amp; Pricing
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Band 2: Core Benefits (Dusty Blush with Editorial Flat Cards) */}
      <section className="relative w-full bg-[var(--color-blush)] text-[var(--color-burgundy)] rounded-t-[28px] md:rounded-t-[36px] py-16 md:py-24">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
            <span className="font-[family-name:var(--font-mono)] text-[12px] md:text-[13px] uppercase tracking-wider text-[var(--color-burgundy)]/75">
              Why In-Home Training Works
            </span>
            <EditorialHeading as="h2" size="h2" className="mt-3 text-[var(--color-burgundy)] leading-[1.05]">
              THE ULTIMATE <em>in</em> CONVENIENCE &amp; RESULTS.
            </EditorialHeading>
            <p className="mt-4 text-[16px] md:text-[17.456px] leading-[1.6] text-[var(--color-burgundy)]/90">
              Private, results-driven coaching designed around your home environment, weekly schedule, and long-term strength.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 max-w-[1100px] mx-auto">
            {customBenefits.map((item, idx) => {
              const isDark = item.theme === "burgundy";
              return (
                <Card
                  key={idx}
                  theme={item.theme}
                  radius="lg"
                  className="p-8 md:p-10 flex flex-col justify-between min-h-[240px]"
                >
                  <div>
                    <span
                      className={`font-[family-name:var(--font-mono)] text-[12px] uppercase tracking-widest block ${
                        isDark ? "text-[var(--color-blush)]/80" : "text-[var(--color-burgundy)]/65"
                      }`}
                    >
                      {item.eyebrow}
                    </span>
                    <h3
                      className={`mt-3 font-[family-name:var(--font-display)] text-[22px] md:text-[26px] uppercase tracking-[var(--tracking-display)] leading-[1.1] ${
                        isDark ? "text-[var(--color-blush)]" : "text-[var(--color-burgundy)]"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`mt-4 text-[15px] md:text-[16px] leading-[1.6] ${
                        isDark ? "text-[var(--color-cream)]/90" : "text-[var(--color-burgundy)]/85"
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Band 3: Training Approach & How It Works (Warm Cream with Sand Step Cards + Burgundy Standard Card) */}
      <section className="w-full bg-[var(--color-cream)] py-16 md:py-24 text-[var(--color-burgundy)]">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
            <span className="font-[family-name:var(--font-mono)] text-[12px] md:text-[13px] uppercase tracking-wider text-[var(--color-burgundy)]/75">
              The In-Home Experience
            </span>
            <EditorialHeading as="h2" size="h2" className="mt-3 text-[var(--color-burgundy)] leading-[1.05]">
              HOW YOUR <em>Training</em> UNFOLDS.
            </EditorialHeading>
            <p className="mt-4 text-[16px] md:text-[17.456px] leading-[1.6] text-[var(--color-burgundy)]/90">
              From your initial doorstep movement assessment to ongoing weekly progression, every detail is handled for you.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6 items-stretch">
            {/* Left 7 Cols: 4 Numbered Sand Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {customSteps.map((step) => (
                <Card
                  key={step.number}
                  theme="sand"
                  radius="md"
                  className="p-7 md:p-8 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-baseline justify-between border-b border-[var(--color-burgundy)]/15 pb-3">
                      <span className="font-[family-name:var(--font-display)] text-[36px] leading-none text-[var(--color-burgundy)]">
                        {step.number}
                      </span>
                      <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-widest text-[var(--color-espresso)]/70">
                        Step {step.number}
                      </span>
                    </div>
                    <h3 className="mt-5 font-[family-name:var(--font-display)] text-[19px] md:text-[21px] uppercase tracking-[var(--tracking-display)] text-[var(--color-burgundy)] leading-snug">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] md:text-[15px] leading-[1.6] text-[var(--color-espresso)]/90">
                      {step.description}
                    </p>
                  </div>
                </Card>
              ))}
            </div>

            {/* Right 5 Cols: Deep Burgundy Service Guarantee Card */}
            <Card
              theme="burgundy"
              radius="lg"
              className="lg:col-span-5 p-8 md:p-10 flex flex-col justify-between"
            >
              <div>
                <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[var(--color-blush)] block">
                  Private Coaching Standard
                </span>
                <EditorialHeading as="h3" size="h3" className="mt-2 text-[var(--color-blush)] leading-tight">
                  SERVICE <em>Guarantee.</em>
                </EditorialHeading>
                <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-cream)]/85">
                  Every home visit is built around professionalism, safety, and undivided coaching focus.
                </p>

                <ul className="mt-6 space-y-4 text-[15px] text-[var(--color-cream)]/95">
                  {customGuarantees.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-blush)] text-[var(--color-burgundy)] mt-0.5">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-[var(--color-blush)]/20">
                <Button
                  href="/appointments"
                  variant="blush"
                  size="lg"
                  className="w-full text-center font-[family-name:var(--font-display)] tracking-[var(--tracking-display)]"
                >
                  Book Your Initial Session
                </Button>
              </div>
            </Card>
          </div>
        </Container>
      </section>

      {/* Band 4: Available Fitness Goals (Deep Burgundy 3x2 Bento Grid matching TestimonialsBentoSection) */}
      <section className="relative w-full bg-[var(--color-burgundy)] py-20 md:py-24 text-[var(--color-burgundy)]">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* Slot 1: Intro Title Card (Sand) */}
            <Card
              theme="sand"
              radius="md"
              className="flex flex-col justify-between p-8 md:p-10 min-h-[280px]"
            >
              <div>
                <p className="font-[family-name:var(--font-mono)] text-[12px] uppercase tracking-[var(--tracking-nav)] text-[var(--color-espresso)] opacity-80">
                  PERSONALIZED SPECIALIZATIONS
                </p>
                <EditorialHeading
                  as="h2"
                  size="h2"
                  className="mt-4 text-[var(--color-burgundy)] leading-[1.05]"
                >
                  AVAILABLE FITNESS <em>Goals.</em>
                </EditorialHeading>
              </div>

              <p className="mt-6 font-[family-name:var(--font-body)] text-[15px] leading-[1.55] text-[var(--color-espresso)]">
                Every in-home training plan adapts to your physiological baseline, recovery pace, and personal aspirations.
              </p>
            </Card>

            {/* Slots 2-6: 5 Goal Cards */}
            {GOALS.map((goal, idx) => (
              <Card
                key={idx}
                theme={goal.theme}
                radius="md"
                className="flex flex-col justify-between p-8 md:p-10 min-h-[280px]"
              >
                <div>
                  <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[var(--tracking-nav)] text-[var(--color-burgundy)]/75 block">
                    {goal.subtitle}
                  </span>
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-[20px] md:text-[22px] uppercase leading-[1.15] tracking-[var(--tracking-display)] text-[var(--color-burgundy)]">
                    {goal.title}
                  </h3>
                  <p className="mt-3 text-[14px] md:text-[15px] leading-[1.6] text-[var(--color-burgundy)]/85">
                    {goal.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[var(--color-burgundy)]/15">
                  <Link
                    href="/appointments"
                    className="inline-flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[12px] font-bold uppercase tracking-wider text-[var(--color-burgundy)] hover:opacity-75 transition-opacity"
                  >
                    Book This Focus <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Band 5: Frequently Asked Questions (Warm Cream Accordion) */}
      <ClassesFaqSection
        badge="In-Home FAQs"
        heading="FREQUENTLY ASKED Questions."
        subtext="Everything you need to know about private one-to-one training in the comfort of your home across Doha."
        faqs={customFaqs}
        className="bg-[var(--color-cream)] border-t-0"
      />

      {/* Band 6: Bottom Conversion Band (Dusty Blush) */}
      <BottomSplitCtaSection
        headline={<>READY TO TRAIN IN <em>Your Own</em> HOME?</>}
        subtitle="Schedule your consultation with Coach Judy Yamout and experience personal training tailored to your space and life in Doha."
        ctaText="Book In-Home Consultation"
        ctaHref="/appointments"
        secondaryCtaText="View Packages & Pricing"
        secondaryCtaHref="/pricing"
      />
    </>
  );
}

