import Image from "next/image";
import { Container } from "@/components/ui/Container";

const accreditations = [
  {
    src: "/images/accreditations/nasm.png",
    alt: "NASM — National Academy of Sports Medicine Certified Personal Trainer, Judy Yamout",
    width: 263,
    height: 263,
  },
  {
    src: "/images/accreditations/ace.png",
    alt: "ACE — American Council on Exercise Certified Personal Trainer Accredited",
    width: 246,
    height: 246,
  },
  {
    src: "/images/accreditations/issa.png",
    alt: "ISSA — International Sports Sciences Association Certified Personal Trainer",
    width: 246,
    height: 246,
  },
  {
    src: "/images/accreditations/nsca.png",
    alt: "NSCA — National Strength and Conditioning Association Certified Personal Trainer",
    width: 245,
    height: 245,
  },
];

/**
 * Section 6: Credentials & Certification Strip
 * Background: Warm Cream (#F7EDE4)
 * Displays Judy Yamout's official international coaching accreditation seals in one single row.
 */
export function PressStripSection() {
  return (
    <section className="w-full border-t border-[var(--color-burgundy)]/10 bg-[var(--color-cream)] py-10 md:py-12 text-[var(--color-burgundy)]">
      <Container>
        <div className="flex flex-col items-center justify-between gap-6 lg:flex-row lg:gap-10">
          <p className="font-[family-name:var(--font-mono)] text-[13px] md:text-[14px] uppercase tracking-[var(--tracking-nav)] text-[var(--color-burgundy)]/80 text-center lg:text-left whitespace-nowrap">
            Professional Accreditations &amp; Standards:
          </p>

          <div className="grid grid-cols-4 items-center justify-items-center gap-3 sm:gap-6 lg:gap-7 xl:gap-9">
            {accreditations.map((seal) => (
              <div
                key={seal.src}
                className="flex h-[72px] w-[72px] sm:h-24 sm:w-24 lg:h-24 lg:w-24 xl:h-28 xl:w-28 items-center justify-center transition-transform duration-300 hover:scale-[1.03]"
              >
                <Image
                  src={seal.src}
                  alt={seal.alt}
                  width={seal.width}
                  height={seal.height}
                  className="h-full w-full object-contain mix-blend-multiply select-none"
                />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
