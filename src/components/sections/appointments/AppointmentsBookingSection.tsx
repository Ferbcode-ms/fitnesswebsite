import { Container } from "@/components/ui/Container";
import { MarqueeBanner } from "@/components/ui/MarqueeBanner";
import { AppointmentRequestForm } from "@/components/forms/AppointmentRequestForm";

export function AppointmentsBookingSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[var(--color-cream)] text-[var(--color-burgundy)]">
      {/* Marquee Banner */}
      <div className="border-b border-[var(--color-burgundy)]/15">
        <MarqueeBanner
          text="CHOOSE YOUR SESSION BELOW"
          separator="/"
          theme="cream"
          repeat={4}
          ariaLabel="Choose your session below"
        />
      </div>

      <Container className="py-16 md:py-24">
        <AppointmentRequestForm />
      </Container>
    </section>
  );
}

