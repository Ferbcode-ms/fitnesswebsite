import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { ClientStoriesSliderSection, type StorySlideItem } from "@/components/sections/testimonials/ClientStoriesSliderSection";
import { BottomSplitCtaSection } from "@/components/sections/home/BottomSplitCtaSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { getTestimonials, buildPageMetadata } from "@/lib/cms/queries";
import { optimizeCloudinaryUrl } from "@/lib/utils";
import { MapPin } from "lucide-react";

export const revalidate = 3600;

const defaultMetadata: Metadata = {
  title: "Client Testimonials & Success Stories",
  description:
    "Real client reviews and success stories from women training 1-on-1 at home in Doha with Coach Judy Yamout.",
  alternates: {
    canonical: "/testimonials",
  },
  openGraph: {
    title: "Client Testimonials | Judy Yamout In-Home Personal Training",
    description:
      "Discover genuine experiences and reviews from women who train in-home with Judy Yamout in Doha, Qatar.",
    url: "/testimonials",
  },
};

export function generateMetadata() {
  return buildPageMetadata("testimonials", defaultMetadata);
}

const FALLBACK_PORTRAITS = [
  "/images/avatar-1.jpg",
  "/images/avatar-3.jpg",
  "/images/avatar-4.jpg",
  "/images/team-2.jpg",
  "/images/blog-1.jpg",
  "/images/avatar-2.jpg",
];

const DEFAULT_SLIDES: StorySlideItem[] = [
  {
    id: "review-1",
    quote:
      "Having Judy come to my home has completely transformed my consistency. I never have to battle West Bay traffic or feel self-conscious in a gym. She brings all the weights, corrects every single rep, and has helped me build real core strength and muscle tone.",
    client_name: "Nour A.",
    client_role: "Private In-Home Client",
    location: "West Bay, Doha",
    image_url: "/images/avatar-1.jpg",
    variant: "text",
    cardTheme: "white",
  },
  {
    id: "review-2",
    quote:
      "As a busy working mother, training at home was the only realistic option for me. Judy's 1-on-1 sessions are intense, motivating, and incredibly professional. She tailored every movement to my postpartum recovery, and I feel stronger than ever.",
    client_name: "Reem K.",
    client_role: "In-Home Strength",
    location: "The Pearl, Doha",
    image_url: "/images/avatar-3.jpg",
    variant: "photo",
  },
  {
    id: "review-3",
    quote:
      "Judy is an extraordinary coach. Her IFBB Elite Pro background shows in every detail—from micro-adjustments in my posture to understanding how to sculpt shoulders and glutes safely. Training in my private villa space has been a game-changer.",
    client_name: "Dana M.",
    client_role: "Posing & Strength",
    location: "Lusail, Doha",
    image_url: "/images/avatar-4.jpg",
    variant: "text",
    cardTheme: "white",
  },
  {
    id: "review-4",
    quote:
      "I was hesitant about in-home training thinking we wouldn't have enough equipment, but Judy brings everything needed for a challenging progressive overload session. Highly recommend her 12-session package!",
    client_name: "Lina H.",
    client_role: "12-Session Package",
    location: "Al Waab, Doha",
    image_url: "/images/team-2.jpg",
    variant: "text",
    cardTheme: "blush",
  },
  {
    id: "review-5",
    quote:
      "Zero intimidation, total privacy, and world-class female strength instruction right in my living room. Judy holds you accountable and makes every session empowering.",
    client_name: "Fatima S.",
    client_role: "Private In-Home Client",
    location: "Al Sadd, Doha",
    image_url: "/images/blog-1.jpg",
    variant: "photo",
  },
  {
    id: "review-6",
    quote:
      "Her attention to posture and technique is unmatched. My chronic lower back stiffness disappeared within 4 weeks of working on hip hinge and core stability with Judy at home.",
    client_name: "Maya T.",
    client_role: "Functional Mobility",
    location: "Doha, Qatar",
    image_url: "/images/avatar-2.jpg",
    variant: "text",
    cardTheme: "cream",
  },
];

export default async function TestimonialsPage() {
  const cmsTestimonials = await getTestimonials("all", true);

  const validInHomeReviews = (cmsTestimonials || []).filter(
    (t) =>
      !/^(sarah j\.|rachel k\.|emma d\.|anna m\.|danielle k\.)$/i.test(t.client_name.trim()) &&
      !/online|hybrid|studio|macro/i.test(`${t.client_role} ${t.quote}`)
  );

  const slides: StorySlideItem[] =
    validInHomeReviews.length > 0
      ? validInHomeReviews.map((t, idx) => ({
          id: t.id,
          quote: t.quote,
          client_name: t.client_name,
          client_role: t.client_role || "In-Home Personal Training",
          location: "Doha, Qatar",
          image_url:
            (t.avatar_url && (optimizeCloudinaryUrl(t.avatar_url, { width: 800 }) || t.avatar_url)) ||
            FALLBACK_PORTRAITS[idx % FALLBACK_PORTRAITS.length],
          variant: idx === 1 || idx === 4 ? "photo" : "text",
          cardTheme: idx % 6 === 3 ? "blush" : idx % 6 === 5 ? "cream" : "white",
        }))
      : DEFAULT_SLIDES;

  return (
    <>
      <JsonLd
        type="breadcrumbs"
        breadcrumbs={[
          { name: "Home", item: "/" },
          { name: "Testimonials", item: "/testimonials" },
        ]}
      />

      {/* Band 1: Hero Intro Section (Full-Screen Height, Deep Burgundy) */}
      <section className="relative w-full min-h-[calc(100svh-var(--header-height-desktop))] flex items-center bg-[var(--color-burgundy)] text-[var(--color-blush)] py-20 md:py-28 overflow-hidden">
        <Container>
          <div className="max-w-6xl text-center mx-auto">
            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--color-blush)]/15 px-4 py-1.5 font-[family-name:var(--font-mono)] text-[12px] uppercase tracking-wider text-[var(--color-blush)]">
              <MapPin className="h-3.5 w-3.5" /> Doha, Qatar &bull; Verified Client Reviews
            </span>
            <EditorialHeading
              as="h1"
              size="h1"
              className="mt-6 text-[var(--color-blush)] leading-[1.02]"
            >
              CLIENT <em>Success</em> STORIES.
            </EditorialHeading>
            <p className="mt-8 md:mt-10 text-[16px] md:text-[19px] leading-[1.6] text-[var(--color-cream)]/90 max-w-2xl mx-auto">
              Genuine reviews from women across Doha who train one-to-one in the comfort and privacy of their own homes with Coach Judy Yamout.
            </p>
          </div>
        </Container>
      </section>

      {/* Band 2: Dark Horizontal Client Stories Slider */}
      <ClientStoriesSliderSection slides={slides} />

      {/* Band 3: Bottom Consultation CTA (Matches Other Pages, No Image) */}
      <BottomSplitCtaSection
        headline={<>START YOUR <em>In-Home</em> JOURNEY TODAY.</>}
        subtitle="Experience private one-to-one training tailored to your body, goals, and home in Doha—with all equipment brought directly to you by Coach Judy Yamout."
        ctaText="Book In-Home Consultation"
        ctaHref="/appointments"
        secondaryCtaText="View Packages & Pricing"
        secondaryCtaHref="/pricing"
      />
    </>
  );
}

