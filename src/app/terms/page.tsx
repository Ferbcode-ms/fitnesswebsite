import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageShell } from "@/components/legal/LegalPageShell";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "Official terms and conditions governing online fitness coaching, in-person personal training in Doha, Qatar, consultations, and website use under Qatar law.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <LegalPageShell
      title="Terms and Conditions of Service"
      subtitle="Please read these terms carefully before booking training sessions, purchasing coaching packages, or accessing our digital fitness platforms under the laws of the State of Qatar."
      lastUpdated="November 2026"
    >
      <section>
        <h2>1. Agreement to Terms &amp; Business Entity</h2>
        <p>
          These Terms and Conditions of Service (&ldquo;<strong>Terms</strong>&rdquo;) constitute a legally binding contract between you (&ldquo;<strong>Client</strong>,&rdquo; &ldquo;<strong>you</strong>,&rdquo; or &ldquo;<strong>your</strong>&rdquo;) and <strong>[Judy Yamout Fitness Establishment / Company CR Name]</strong>, operating under the brand <strong>judyyamout / Judy Yamout Coaching</strong> (&ldquo;<strong>Company</strong>,&rdquo; &ldquo;<strong>we</strong>,&rdquo; &ldquo;<strong>us</strong>,&rdquo; or &ldquo;<strong>our</strong>&rdquo;), registered in the State of Qatar under Commercial Registration (CR) <em>[CR Number]</em>.
        </p>
        <p>
          By accessing or using our website, booking an appointment, enrolling in online coaching programs, purchasing session packages, or participating in in-person personal training sessions in Doha, Qatar, you affirmatively agree to be bound by these Terms and our incorporated{" "}
          <Link href="/privacy">Privacy Policy</Link>,{" "}
          <Link href="/fitness-disclaimer">Fitness &amp; Medical Disclaimer</Link>,{" "}
          <Link href="/health-consent">Health Screening &amp; Informed Consent</Link>, and{" "}
          <Link href="/cancellation-refund">Cancellation &amp; Refund Policy</Link>.
        </p>
        <p>
          <strong>IF YOU DO NOT AGREE TO THESE TERMS IN THEIR ENTIRETY, YOU ARE NOT AUTHORIZED TO ACCESS THIS WEBSITE OR PARTICIPATE IN OUR COACHING SERVICES.</strong>
        </p>
      </section>

      <section>
        <h2>2. Client Eligibility &amp; Minors</h2>
        <p>
          You represent and warrant that you are at least eighteen (18) years of age (or the age of majority in your jurisdiction) and possess full legal capacity under Qatar Civil Code Law No. 22 of 2004 to enter into binding agreements.
        </p>
        <p>
          Our services and website are intended for adults. If a minor between sixteen (16) and seventeen (17) years of age seeks in-person or remote fitness instruction, a parent or legal guardian must provide signed written consent and execute a parental liability release prior to the commencement of any assessment or training.
        </p>
      </section>

      <section>
        <h2>3. Description of Coaching Services</h2>
        <p>
          The Company provides exclusively one-to-one in-home personal training and IFBB posing instruction delivered directly to the Client&apos;s private residence (villa, compound, or apartment) across Doha, Qatar:
        </p>
        <ul>
          <li>
            <strong>One-to-One In-Home Personal Training:</strong> Private coaching sessions, strength training, progressive resistance workouts, movement assessments, and postural guidance conducted exclusively at the Client&apos;s home location in Doha, Qatar. The coach travels directly to the client&apos;s residence with necessary training equipment.
          </li>
          <li>
            <strong>One-to-One IFBB Elite Pro Posing &amp; Technique:</strong> Specialist stage posing instruction, biomechanical alignment, and routine development conducted one-on-one at the Client&apos;s residence.
          </li>
        </ul>
        <p>
          <strong>Services Not Provided:</strong> The Company does not offer gym memberships, public group fitness classes, online subscription workout retainers, digital courses, or nutrition-only plans.
        </p>
        <p>
          <strong>Non-Medical Nature of Services:</strong> You expressly acknowledge that our fitness coaches are certified fitness professionals, strength coaches, and IFBB Elite Pro posing specialists, <strong>not licensed medical doctors, physical therapists, registered clinical dietitians, or healthcare practitioners</strong> under Qatar Ministry of Public Health (MoPH) regulations. All coaching programming is strictly instructional and physical in nature. You agree to obtain medical clearance from a qualified physician prior to undertaking any new exercise regimen.
        </p>
      </section>

      <section>
        <h2>4. Booking, Fees &amp; Billing Terms</h2>
        <h3>4.1. Pricing Currency and Payment Gateways</h3>
        <p>
          All service fees and package prices are quoted and processed in <strong>Qatari Riyals (QAR)</strong>. Payments are processed through secure, PCI-DSS compliant third-party payment gateways or direct bank transfer. You authorize the Company to charge your chosen payment method for all authorized purchases.
        </p>

        <h3>4.2. In-Home Multi-Session Packages &amp; Scheduling</h3>
        <p>
          Personal training packages (e.g. Single Session, 8 Sessions Package, or 12 Sessions Package) are structured as prepaid session blocks:
        </p>
        <ul>
          <li>
            <strong>Prepaid Session Blocks:</strong> Packages are paid in advance prior to the commencement of scheduled in-home training.
          </li>
          <li>
            <strong>Scheduling Consistency:</strong> Sessions are scheduled in advance according to agreed weekly day and time windows.
          </li>
          <li>
            <strong>No Automatic Retainer Charges:</strong> Packages do not automatically bill or auto-renew without your explicit prior request and consent.
          </li>
        </ul>

        <h3>4.3. Taxes and Government Charges</h3>
        <p>
          Prices are subject to any applicable taxes, duties, or governmental fees that may be enacted under the laws of the State of Qatar.
        </p>
      </section>

      <section>
        <h2>5. Cancellations, Rescheduling &amp; Expirations</h2>
        <p>
          Private in-person sessions in Doha and 1-on-1 video consultations require dedicated facility reservations and coaching preparation. Consequently, all cancellations and rescheduling requests are subject to our notice policy:
        </p>
        <ul>
          <li>
            <strong>24-Hour Notice Required:</strong> You must provide at least twenty-four (24) hours advance notice via WhatsApp or email to reschedule or cancel a session without penalty.
          </li>
          <li>
            <strong>Late Cancellations &amp; No-Shows:</strong> Cancellations made with less than 24 hours notice or failure to attend within fifteen (15) minutes of your scheduled time will result in deduction of that session credit.
          </li>
          <li>
            <strong>Package Validity:</strong> Prepaid multi-session packages must be utilized within the agreed validity period (typically 90 to 180 days from purchase) as indicated on your invoice.
          </li>
        </ul>
      </section>

      <section>
        <h2>6. Health Readiness, Informed Consent &amp; Assumption of Risk</h2>
        <p>
          Prior to beginning any physical assessment or exercise program, you agree to complete our <Link href="/health-consent">Health Screening Questionnaire (PAR-Q+)</Link> and execute our standalone <Link href="/liability-waiver">Participant Liability Waiver</Link>.
        </p>
        <p>
          <strong>Duty to Disclose:</strong> You have an ongoing affirmative duty to disclose to your coach any pre-existing medical conditions, cardiovascular symptoms, joint pain, surgeries, medications, or injuries. If your health status changes during coaching, you must notify your coach immediately.
        </p>
        <p>
          <strong>Voluntary Assumption of Inherent Risks:</strong> Physical exercise involves inherent risks of bodily fatigue and injury (including muscle strains, joint damage, and cardiovascular exertion). You voluntarily assume all inherent risks associated with your physical participation.
        </p>
      </section>

      <section>
        <h2>7. Intellectual Property &amp; Proprietary Materials</h2>
        <p>
          All custom workout programs, exercise templates, habit trackers, nutritional guides, IFBB posing feedback videos, text, graphics, logos, and proprietary coaching methodologies displayed on this website or delivered to you are the exclusive intellectual property of Judy Yamout and the Company.
        </p>
        <p>
          We grant you a personal, non-exclusive, non-transferable, revocable license to access and use your personalized fitness materials strictly for your individual, non-commercial fitness development. You shall not copy, reproduce, distribute, publicly display, or resell our coaching programs or proprietary workouts to any third party.
        </p>
      </section>

      <section>
        <h2>8. Acceptable Use &amp; Code of Conduct</h2>
        <p>
          When interacting with coaches, training facility staff, or utilizing our digital platforms, you agree to conduct yourself professionally and respectfully. We reserve the right to immediately terminate services if you engage in:
        </p>
        <ul>
          <li>Harassment, defamation, offensive communication, or violation of Qatar Cybercrime Law No. 14 of 2014.</li>
          <li>Facility property damage or willful violation of private studio safety protocols in Doha.</li>
          <li>Attempting to probe, scan, or breach the security of our website, database, or client accounts.</li>
        </ul>
      </section>

      <section>
        <h2>9. Disclaimer of Warranties</h2>
        <p>
          <strong>ALL COACHING SERVICES, DIGITAL PROGRAMS, AND WEBSITE CONTENT ARE PROVIDED ON AN &ldquo;AS IS&rdquo; AND &ldquo;AS AVAILABLE&rdquo; BASIS WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED.</strong>
        </p>
        <p>
          To the maximum extent permitted under applicable Qatar law, the Company disclaims all warranties, express or implied. We do not warrant that our services will meet your individual physiological expectations, that specific weight loss, muscle gain, or competition placing will be achieved, or that digital platforms will be uninterrupted or error-free.
        </p>
      </section>

      <section>
        <h2>10. Limitation of Liability</h2>
        <p>
          Under the laws of the State of Qatar (specifically Article 259 of Qatar Civil Code Law No. 22 of 2004), liability cannot be excluded or limited for fraud (<em>tadlis</em>) or gross negligence (<em>khata&apos; jasim</em>).
        </p>
        <p>
          For ordinary contractual performance and to the maximum extent permitted by applicable Qatar law, our total aggregate liability arising out of or relating to these Terms or our coaching services shall be limited strictly to the total amount actually paid by you to the Company for the specific coaching service giving rise to the claim in the three (3) months preceding the incident.
        </p>
      </section>

      <section>
        <h2>11. Indemnification</h2>
        <p>
          You agree to defend, indemnify, and hold harmless the Company, Judy Yamout, and our contractors from and against any third-party claims, liabilities, losses, damages, and expenses (including reasonable legal fees) arising out of or resulting from: (a) your violation of these Terms; (b) your violation of any third-party right or applicable law; or (c) your willful misconduct during in-person or remote fitness activities.
        </p>
      </section>

      <section>
        <h2>12. Dispute Resolution &amp; Governing Law</h2>
        <p>
          These Terms and any dispute, controversy, or claim arising out of or relating to our services shall be governed by and construed in accordance with the <strong>laws of the State of Qatar</strong>.
        </p>
        <h3>12.1. Amicable Settlement</h3>
        <p>
          In the event of any controversy, claim, or dispute, the parties agree to first attempt in good faith to resolve the dispute amicably by delivering written notice to <a href="mailto:coach@fitness.com" className="underline">coach@fitness.com</a> or scheduling a direct discussion within thirty (30) days.
        </p>

        <h3>12.2. Jurisdiction</h3>
        <p>
          If the dispute cannot be resolved amicably, it shall be subject to the exclusive jurisdiction of the competent courts of the <strong>State of Qatar in Doha</strong>, or, upon mutual written agreement of the parties, referred to arbitration under the rules of the <strong>Qatar International Centre for Conciliation and Arbitration (QICCA)</strong> or the <strong>Qatar International Court and Dispute Resolution Centre (QICDRC)</strong>.
        </p>
      </section>

      <section>
        <h2>13. Severability &amp; Entire Agreement</h2>
        <p>
          If any provision of these Terms is found to be unlawful, invalid, or unenforceable by a court of competent jurisdiction in Qatar, such provision shall be severed and shall not affect the validity and enforceability of any remaining provisions.
        </p>
        <p>
          These Terms, together with our Privacy Policy, Cancellation &amp; Refund Policy, and executed Liability Waiver, constitute the entire agreement between you and the Company regarding the subject matter herein.
        </p>
      </section>

      <section>
        <h2>14. Contact Information</h2>
        <p>
          If you have questions, notices, or formal correspondence regarding these Terms of Service, please contact us at:
        </p>
        <div className="rounded-md border border-[var(--color-burgundy)]/20 bg-white p-4 font-[family-name:var(--font-mono)] text-[13px] leading-relaxed text-[var(--color-espresso)]">
          <p><strong>Judy Yamout Coaching</strong></p>
          <p>Attn: Legal &amp; Client Services</p>
          <p>Location: Doha, State of Qatar</p>
          <p>Email: <a href="mailto:coach@fitness.com" className="underline">coach@fitness.com</a></p>
          <p>Instagram: <a href="https://www.instagram.com/coach_jy_/" target="_blank" rel="noopener noreferrer" className="underline">@coach_jy_</a></p>
        </div>
      </section>
    </LegalPageShell>
  );
}
