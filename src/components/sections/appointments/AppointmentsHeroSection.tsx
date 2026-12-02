import { EditorialHeading } from "@/components/ui/EditorialHeading";

export function AppointmentsHeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[var(--color-blush)] text-[var(--color-burgundy)] py-20 md:py-28 border-b border-[var(--color-burgundy)]/15">
      <div className="max-w-[1500px] mx-auto px-6 sm:px-12 lg:px-16 text-center">
        <span className="inline-block rounded-full bg-[var(--color-burgundy)] px-4 py-1.5 font-[family-name:var(--font-mono)] text-[12px] uppercase tracking-wider text-[var(--color-blush)]">
          In-Home Personal Training &bull; Doha, Qatar
        </span>

        <EditorialHeading
          as="h1"
          size="custom"
          className="mt-6 text-[clamp(2.8rem,7.2vw,6.8rem)] leading-[1.02] tracking-[var(--tracking-display)] text-[var(--color-burgundy)] max-w-5xl mx-auto"
        >
          YOUR strongest <em>self</em> STARTS HERE.
        </EditorialHeading>

        <p className="mt-8 text-[17px] md:text-[20px] leading-relaxed text-[var(--color-burgundy)]/90 max-w-2xl mx-auto">
          Schedule your complimentary consultation or reserve a private one-to-one in-home personal training package delivered directly to your residence in Doha.
        </p>
      </div>
    </section>
  );
}

