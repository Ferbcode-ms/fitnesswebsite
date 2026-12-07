import type { Metadata } from "next";
import { LegalPageShell } from "@/components/legal/LegalPageShell";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description:
    "Our commitment to digital accessibility under WCAG 2.2 Level AA and Qatar MADA e-accessibility guidelines, accessible features, and reporting barriers.",
  alternates: {
    canonical: "/accessibility",
  },
};

export default function AccessibilityPage() {
  return (
    <LegalPageShell
      title="Accessibility Statement"
      subtitle="Our commitment to ensuring digital accessibility, inclusive design, and barrier-free fitness information for all individuals under WCAG standards and Qatar e-accessibility principles."
      lastUpdated="November 2026"
    >
      <section>
        <h2>1. Commitment to Accessibility</h2>
        <p>
          At <strong>Judy Yamout Coaching</strong>, we believe that fitness education, strength training resources, and health consultations should be accessible to everyone, including individuals with disabilities.
        </p>
        <p>
          We are committed to facilitating the accessibility and usability of our website in accordance with the World Wide Web Consortium (W3C) Web Content Accessibility Guidelines and the digital inclusion goals promoted by the Qatar Assistive Technology Center (MADA) and the Ministry of Communications and Information Technology (MCIT).
        </p>
      </section>

      <section>
        <h2>2. Target Technical Standard: WCAG 2.2 Level AA</h2>
        <p>
          To ensure an inclusive digital experience, our website aims to substantially conform with the <strong>Web Content Accessibility Guidelines (WCAG) 2.2 Level AA</strong> success criteria.
        </p>
        <p>
          These guidelines outline how to make web content more accessible to people with a wide range of disabilities, including visual, auditory, cognitive, neurological, and physical motor impairments.
        </p>
        <div className="rounded-md border border-[var(--color-burgundy)]/20 bg-[var(--color-sand)]/50 p-4 font-[family-name:var(--font-mono)] text-[13px] leading-relaxed">
          <p className="font-bold text-[var(--color-burgundy)] mb-1">
            CONTINUOUS ACCESSIBILITY EFFORT
          </p>
          <p>
            Digital accessibility is an ongoing process. While we strive to adhere to accepted guidelines, our website is subject to dynamic updates and third-party integrations. We continuously audit, test, and remediate our digital interfaces to maintain accessible experiences for all users.
          </p>
        </div>
      </section>

      <section>
        <h2>3. Accessibility Features Implemented</h2>
        <p>
          We have engineered specific technical safeguards across our Next.js application to support assistive technologies:
        </p>
        <div className="space-y-3 my-4">
          <div className="flex items-start gap-3 rounded-lg border border-[var(--color-burgundy)]/15 bg-white p-3.5">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-green-700 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-bold text-[14px] text-[var(--color-burgundy)]">Semantic HTML5 Structure</p>
              <p className="text-[13px] text-[var(--color-espresso)]/85">
                Logical heading hierarchies (<code>h1</code> through <code>h4</code>), landmark roles (<code>main</code>, <code>nav</code>, <code>footer</code>, <code>article</code>), and clean list markup to assist screen reader navigation.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-lg border border-[var(--color-burgundy)]/15 bg-white p-3.5">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-green-700 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-bold text-[14px] text-[var(--color-burgundy)]">Form Accessibility &amp; Validation</p>
              <p className="text-[13px] text-[var(--color-espresso)]/85">
                Permanent programmatic <code>&lt;label&gt;</code> elements paired with inputs, clear required indicators, and real-time screen-reader accessible error announcements using <code>aria-invalid</code> and <code>aria-describedby</code>.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-lg border border-[var(--color-burgundy)]/15 bg-white p-3.5">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-green-700 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-bold text-[14px] text-[var(--color-burgundy)]">High Color Contrast Ratios</p>
              <p className="text-[13px] text-[var(--color-espresso)]/85">
                Our palette tokens (Deep Burgundy <code>#4A1C21</code>, Cream <code>#F7EDE4</code>, Espresso <code>#2C1107</code>) have been calibrated to meet or exceed the WCAG 4.5:1 contrast requirement for normal text and 3:1 for large graphical elements.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-lg border border-[var(--color-burgundy)]/15 bg-white p-3.5">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-green-700 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-bold text-[14px] text-[var(--color-burgundy)]">Full Keyboard Navigability</p>
              <p className="text-[13px] text-[var(--color-espresso)]/85">
                All interactive buttons, links, and form fields can be navigated using a keyboard alone (Tab, Enter, Space, Arrow keys), with clear, visible focus outlines (<code>focus-visible:ring-2</code>) and no keyboard traps.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-lg border border-[var(--color-burgundy)]/15 bg-white p-3.5">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-green-700 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-bold text-[14px] text-[var(--color-burgundy)]">Alternative Text &amp; Media</p>
              <p className="text-[13px] text-[var(--color-espresso)]/85">
                Informative images include concise, descriptive alternative text (<code>alt</code> attributes). Decorative visual elements are marked with <code>aria-hidden=&quot;true&quot;</code> to prevent screen reader clutter.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-lg border border-[var(--color-burgundy)]/15 bg-white p-3.5">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-green-700 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-bold text-[14px] text-[var(--color-burgundy)]">Reduced Motion Preferences</p>
              <p className="text-[13px] text-[var(--color-espresso)]/85">
                Our styles honor your operating system preferences for reduced motion (<code>prefers-reduced-motion</code>), suppressing decorative animations for users sensitive to motion.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2>4. Feedback &amp; Reporting Accessibility Barriers</h2>
        <p>
          We welcome your feedback on the accessibility of our website. If you encounter any accessibility barrier, experience difficulty reading any section, or require assistance booking a session or accessing coaching materials, please let us know immediately.
        </p>
        <div className="rounded-lg border-2 border-[var(--color-burgundy)] bg-white p-6 space-y-3 font-[family-name:var(--font-mono)] text-[13px]">
          <p className="font-bold uppercase tracking-wider text-[var(--color-burgundy)] text-[14px]">
            DIGITAL ACCESSIBILITY INQUIRIES
          </p>
          <p>
            <strong>Organization:</strong> Judy Yamout Coaching
          </p>
          <p>
            <strong>Location:</strong> Doha, State of Qatar
          </p>
          <p>
            <strong>Email:</strong> <a href="mailto:coach@fitness.com" className="underline text-[var(--color-burgundy)]">coach@fitness.com</a> (Subject: &ldquo;Accessibility Inquiries&rdquo;)
          </p>
          <p>
            <strong>Instagram:</strong> <a href="https://www.instagram.com/coach_jy_/" target="_blank" rel="noopener noreferrer" className="underline text-[var(--color-burgundy)]">@coach_jy_</a>
          </p>
          <p className="text-gray-500 text-[12px] pt-1">
            We endeavor to review and respond to accessibility reports within two (2) to three (3) business days.
          </p>
        </div>
      </section>
    </LegalPageShell>
  );
}
