import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { AlertCircle, ArrowLeft, ShieldCheck } from "lucide-react";

interface LegalPageShellProps {
  title: string;
  subtitle?: string;
  lastUpdated?: string;
  children: React.ReactNode;
}

export function LegalPageShell({
  title,
  subtitle,
  lastUpdated = "November 2026",
  children,
}: LegalPageShellProps) {
  return (
    <article className="min-h-screen bg-[var(--color-cream)] pt-12 pb-24 text-[var(--color-espresso)]">
      <Container variant="narrow">
        {/* Navigation & Breadcrumb */}
        <div className="mb-8 flex items-center justify-between border-b border-[var(--color-burgundy)]/15 pb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-[13px] uppercase tracking-wider text-[var(--color-burgundy)] transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-[var(--color-burgundy)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to Home
          </Link>
          <span className="font-[family-name:var(--font-mono)] text-[12px] uppercase tracking-wider text-[var(--color-burgundy)]/70">
            Last Updated: {lastUpdated}
          </span>
        </div>

        {/* Header Block */}
        <header className="mb-10">
          <EditorialHeading as="h1" size="h2" className="text-[var(--color-burgundy)] mb-3">
            {title}
          </EditorialHeading>
          {subtitle && (
            <p className="text-[16px] sm:text-[18px] leading-[1.6] text-[var(--color-espresso)]/80">
              {subtitle}
            </p>
          )}
        </header>

        {/* Prominent Legal Status / Draft Disclaimer Notice */}
        <section
          aria-label="Legal Draft Disclaimer"
          className="mb-12 rounded-lg border-2 border-[var(--color-burgundy)]/25 bg-[var(--color-sand)]/60 p-5 sm:p-6 text-[14px] leading-[1.6]"
        >
          <div className="flex items-start gap-3.5">
            <AlertCircle className="h-5 w-5 shrink-0 text-[var(--color-burgundy)] mt-0.5" aria-hidden="true" />
            <div className="space-y-1.5">
              <p className="font-[family-name:var(--font-mono)] text-[12px] uppercase tracking-wider font-bold text-[var(--color-burgundy)]">
                COMPLIANCE DRAFT — STATE OF QATAR &amp; INTERNATIONAL REGULATORY BASELINE
              </p>
              <p className="text-[var(--color-espresso)]/90">
                This document is a formal compliance draft prepared for operational guidance under the laws of the State of Qatar (including Qatar Civil Code Law No. 22 of 2004, PDPPL Law No. 13 of 2016, Consumer Protection Law No. 8 of 2008, and E-Commerce Decree-Law No. 16 of 2010). It does not constitute formal legal counsel. Prior to commercial deployment, this policy should be finalized alongside the coach&apos;s Commercial Registration (CR) and local legal counsel in Doha, Qatar. Bracketed placeholders represent unconfirmed operational variables.
              </p>
            </div>
          </div>
        </section>

        {/* Document Content Body */}
        <div className="prose prose-burgundy max-w-none space-y-10 text-[15px] sm:text-[16px] leading-[1.7] text-[var(--color-espresso)] [&_h2]:font-[family-name:var(--font-display)] [&_h2]:text-[24px] [&_h2]:sm:text-[28px] [&_h2]:uppercase [&_h2]:tracking-[var(--tracking-display)] [&_h2]:text-[var(--color-burgundy)] [&_h2]:mt-10 [&_h2]:mb-4 [&_h2]:border-b [&_h2]:border-[var(--color-burgundy)]/15 [&_h2]:pb-2 [&_h3]:font-[family-name:var(--font-mono)] [&_h3]:text-[16px] [&_h3]:sm:text-[17px] [&_h3]:font-bold [&_h3]:text-[var(--color-burgundy)] [&_h3]:mt-6 [&_h3]:mb-2 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-2 [&_a]:text-[var(--color-burgundy)] [&_a]:underline [&_a]:underline-offset-4 [&_strong]:text-[var(--color-burgundy)]">
          {children}
        </div>

        {/* Footer Seal */}
        <div className="mt-16 border-t border-[var(--color-burgundy)]/20 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-[12px] uppercase tracking-wider text-[var(--color-burgundy)]/80">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>State of Qatar &amp; International Compliance Baseline Applied</span>
          </div>
          <Link
            href="/contact"
            className="font-[family-name:var(--font-mono)] text-[12px] uppercase tracking-wider text-[var(--color-burgundy)] underline underline-offset-4 hover:opacity-80"
          >
            Questions? Contact Support
          </Link>
        </div>
      </Container>
    </article>
  );
}

