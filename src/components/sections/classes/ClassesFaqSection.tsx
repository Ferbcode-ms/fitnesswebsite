import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { FaqAccordion, FaqItem } from "@/components/ui/FaqAccordion";
import { optimizeCloudinaryUrl } from "@/lib/utils";

const faqItems: FaqItem[] = [
  {
    id: "faq-1",
    question: "I'VE NEVER LIFTED WEIGHTS BEFORE. CAN I START IN-HOME PERSONAL TRAINING?",
    answer:
      "Yes, absolutely. Many clients begin with zero formal strength training background. Every movement is matched to your starting fitness level, prioritizing joint safety, breathing, and solid form before adding load.",
  },
  {
    id: "faq-2",
    question: "WHAT IS INCLUDED IN PRIVATE 1-ON-1 IN-HOME TRAINING?",
    answer:
      "Coach Judy Yamout travels directly to your home in Doha with resistance bands, portable weights, and mobility gear, providing personalized strength programming, posture correction, and direct accountability in total privacy.",
  },
  {
    id: "faq-3",
    question: "HOW MANY SESSIONS PER WEEK ARE RECOMMENDED?",
    answer:
      "Most clients build noticeable strength and consistency with 2 to 3 focused 60-minute sessions per week. Your schedule is customized around work, family commitments, and recovery.",
  },
];

interface ClassesFaqSectionProps {
  badge?: string;
  heading?: string;
  subtext?: string;
  imageSrc?: string;
  faqs?: FaqItem[];
  className?: string;
}

function formatHeading(text: string) {
  const match = text.match(/\b(answers\.?|questions\.?)\b/i);
  if (match && match.index !== undefined) {
    const word = match[0];
    const before = text.slice(0, match.index);
    const after = text.slice(match.index + word.length);
    return (
      <>
        {before}
        <em>{word}</em>
        {after}
      </>
    );
  }
  return text;
}

export function ClassesFaqSection({
  badge = "Got Questions?",
  heading = "QUESTIONS? answers.",
  subtext = "Everything you need to know about our women's strength programmes, membership options, and coaching standards.",
  imageSrc: customImageSrc,
  faqs = faqItems,
  className = "bg-white",
}: ClassesFaqSectionProps = {}) {
  const imageSrc = customImageSrc ? optimizeCloudinaryUrl(customImageSrc, { width: 800 }) || customImageSrc : null;
  const displayFaqs = faqs && faqs.length > 0 ? faqs : faqItems;

  return (
    <section className={`relative w-full text-[var(--color-burgundy)] py-16 md:py-24 border-t border-[var(--color-burgundy)]/15 ${className}`}>
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Heading & Optional Side Photo */}
          <div className="lg:col-span-5 space-y-6">
            <span className="font-[family-name:var(--font-mono)] text-[12px] md:text-[13px] uppercase tracking-wider text-[var(--color-burgundy)]/75">
              {badge}
            </span>
            <EditorialHeading
              as="h2"
              size="h2"
              className="text-[var(--color-burgundy)] leading-[1.05]"
            >
              {formatHeading(heading)}
            </EditorialHeading>
            <p className="text-[15px] md:text-[17px] leading-relaxed text-[var(--color-burgundy)]/85">
              {subtext}
            </p>

            {imageSrc && (
              <div className="relative h-[280px] sm:h-[340px] w-full rounded-[10px] overflow-hidden border border-[var(--color-burgundy)]/20 shadow-sm mt-6">
                <Image
                  src={imageSrc}
                  alt="Judy Yamout coaching a private in-home personal training session in Doha"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            )}
          </div>

          {/* Right Column: FAQ Accordion */}
          <div className="lg:col-span-7">
            <FaqAccordion items={displayFaqs} defaultOpenId={displayFaqs[0]?.id || "faq-1"} />
          </div>
        </div>
      </Container>
    </section>
  );
}

