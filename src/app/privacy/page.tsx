import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageShell } from "@/components/legal/LegalPageShell";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Official privacy policy detailing our data collection, health information safeguards, and individual data subject rights under Qatar PDPPL Law No. 13 of 2016.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <LegalPageShell
      title="Privacy Policy"
      subtitle="How we collect, protect, process, and safeguard your personal and fitness health information under the laws of the State of Qatar."
      lastUpdated="November 2026"
    >
      <section>
        <h2>1. Introduction &amp; Privacy Commitment</h2>
        <p>
          This Privacy Policy (&ldquo;<strong>Policy</strong>&rdquo;) describes the privacy practices of <strong>[Judy Yamout Fitness Establishment / Company CR Name]</strong>, operating as <strong>judyyamout / Judy Yamout Coaching</strong> (&ldquo;<strong>Company</strong>,&rdquo; &ldquo;<strong>we</strong>,&rdquo; &ldquo;<strong>us</strong>,&rdquo; or &ldquo;<strong>our</strong>&rdquo;), located in Doha, State of Qatar. This Policy applies to personal data collected through our website, appointment intake systems, consultation requests, WhatsApp communication channels, and in-person coaching assessments.
        </p>
        <p>
          We are committed to processing your personal data lawfully, transparently, and securely in full compliance with the <strong>State of Qatar Law No. 13 of 2016 on the Protection of Personal Data Privacy (PDPPL)</strong>, guidelines issued by the <strong>National Cyber Security Agency (NCSA) / Compliance and Data Protection Department (CDP)</strong>, and <strong>Decree-Law No. 16 of 2010 on Electronic Commerce and Transactions</strong>.
        </p>
      </section>

      <section>
        <h2>2. Categories of Information We Collect</h2>
        <p>
          Depending on your interactions with us, we collect the following categories of information:
        </p>
        <ul>
          <li>
            <strong>Contact &amp; Identifying Data:</strong> Full name, email address, telephone/WhatsApp number, and general location (Doha or country of residence) provided when booking a consultation or submitting an inquiry.
          </li>
          <li>
            <strong>Special Nature (Health &amp; Physiological) Data:</strong> Information voluntarily provided via our <Link href="/health-consent">Health Screening (PAR-Q+)</Link> intake, including exercise history, injury background, physical limitations, general wellness goals, and physician clearance documentation.
          </li>
          <li>
            <strong>Commercial &amp; Billing Data:</strong> Transaction records, session package purchases, membership status, and appointment schedules. <em>Note: Sensitive credit card details are tokenized and processed directly by our PCI-DSS compliant payment gateway (e.g., Tap Payments, MyFatoorah, or Stripe) and are never stored on our web servers.</em>
          </li>
          <li>
            <strong>Technical &amp; Telemetry Data:</strong> Anonymized Internet Protocol (IP) addresses, device types, browser user agents, and interaction timestamps collected via server logs and edge hosting.
          </li>
        </ul>
      </section>

      <section>
        <h2>3. Special Nature Data: Health &amp; Physical Information (Article 16 PDPPL)</h2>
        <p>
          Under Article 16 of Qatar Law No. 13 of 2016, information concerning an individual&apos;s physical health and condition is classified as <strong>Special Nature Personal Data</strong>. We apply heightened technical and administrative safeguards to protect your health records:
        </p>
        <ul>
          <li>
            <strong>Explicit Consent:</strong> We collect health metrics and PAR-Q+ screening responses strictly with your explicit affirmative consent, solely to tailor physical training safely and prevent exercise-induced injury.
          </li>
          <li>
            <strong>No Third-Party Advertising Sharing:</strong> We do <strong>not</strong> sell, rent, or share your fitness health information, body composition metrics, or questionnaire responses with third-party advertising networks, data brokers, or marketing platforms.
          </li>
          <li>
            <strong>Encrypted Storage &amp; Access Controls:</strong> All health intake notes, consultation requests, and client assessments are stored in our secure, encrypted Supabase PostgreSQL database governed by Row-Level Security (RLS) policies. Only authorized coaching staff have access.
          </li>
          <li>
            <strong>Breach Notification:</strong> In the unlikely event of a security incident compromising personal data, we will take prompt remedial action and notify affected individuals and competent authorities in Qatar in accordance with PDPPL requirements.
          </li>
        </ul>
      </section>

      <section>
        <h2>4. Purposes of Data Processing</h2>
        <p>
          We process personal data strictly for legitimate coaching and commercial purposes:
        </p>
        <ul>
          <li>To schedule, confirm, and deliver 1-on-1 personal training sessions in Doha and online coaching programs worldwide.</li>
          <li>To assess physical readiness and adapt exercise intensity to your individual physiological background.</li>
          <li>To process authorized service payments and maintain accurate commercial accounting records.</li>
          <li>To communicate service updates, scheduling reminders, and respond to WhatsApp or email inquiries.</li>
          <li>To establish, exercise, or defend legal rights and prevent fraudulent activity.</li>
        </ul>
      </section>

      <section>
        <h2>5. Disclosures to Trusted Third-Party Service Providers</h2>
        <p>
          We share data only with vetted infrastructure providers who process information on our behalf under contractual confidentiality obligations:
        </p>
        <ul>
          <li>
            <strong>Supabase Inc.:</strong> Encrypted cloud database infrastructure and authentication provider.
          </li>
          <li>
            <strong>Cloudinary Ltd.:</strong> Cloud media hosting for coaching instruction videos and studio imagery.
          </li>
          <li>
            <strong>Cloudflare, Inc.:</strong> Global edge network, DNS routing, and cybersecurity firewall.
          </li>
          <li>
            <strong>Payment Gateways (e.g., Tap Payments / MyFatoorah / Stripe):</strong> Tokenized, PCI-DSS Level 1 compliant financial payment processing.
          </li>
          <li>
            <strong>Legal Authorities:</strong> Only when strictly required by a valid order from a competent judicial court or government authority in the State of Qatar.
          </li>
        </ul>
      </section>

      <section>
        <h2>6. Communications: Electronic Marketing &amp; WhatsApp Notice</h2>
        <h3>6.1. Commercial Messaging (Decree-Law No. 16 of 2010)</h3>
        <p>
          Under Article 49 of Qatar Decree-Law No. 16 of 2010, commercial electronic communications require clear identification of the sender and an unambiguous, cost-free mechanism to opt out or unsubscribe from future promotional messages at any time.
        </p>

        <h3>6.2. WhatsApp &amp; SMS Messaging</h3>
        <p>
          When you submit an appointment inquiry, you may connect with our coach via WhatsApp. Direct WhatsApp chats are end-to-end encrypted by WhatsApp. We use messaging primarily for scheduling confirmations and coaching check-ins. You may opt out of receiving messages at any time by simply informing your coach or messaging STOP.
        </p>
      </section>

      <section>
        <h2>7. Cookies and Preference Management</h2>
        <p>
          Our website utilizes essential technical cookies necessary for page navigation and secure session authentication. We do not employ third-party behavioral advertising tracking cookies without your affirmative consent.
        </p>
        <p>
          For complete technical details and to customize your cookie settings at any time, review our dedicated <Link href="/cookies">Cookie Policy &amp; Tracking Notice</Link>.
        </p>
      </section>

      <section>
        <h2>8. Data Subject Rights Under Qatar PDPPL (Law No. 13 of 2016)</h2>
        <p>
          As an individual whose personal data is processed by our business, you enjoy statutory rights under Qatar Law No. 13 of 2016:
        </p>
        <ul>
          <li><strong>Right to be Informed:</strong> The right to receive clear, transparent information about how your personal data is collected, used, and shared.</li>
          <li><strong>Right of Access:</strong> The right to request a copy of the personal data we hold about you.</li>
          <li><strong>Right to Rectification:</strong> The right to request the correction or update of inaccurate or incomplete personal data.</li>
          <li><strong>Right to Erasure (Deletion):</strong> The right to request the deletion of your personal data when it is no longer necessary for the purposes collected, subject to legal record retention requirements (such as signed liability waivers).</li>
          <li><strong>Right to Withdraw Consent:</strong> The right to withdraw your consent for processing at any time without affecting the lawfulness of processing carried out prior to withdrawal.</li>
          <li><strong>Right to Object:</strong> The right to object to the processing of your personal data for direct marketing purposes.</li>
        </ul>
      </section>

      <section>
        <h2>9. Data Retention &amp; Security Safeguards</h2>
        <p>
          We retain personal data only for as long as necessary to fulfill coaching services and comply with statutory legal and accounting obligations in Qatar.
        </p>
        <p>
          <strong>Liability &amp; Waiver Records:</strong> Executed liability waivers, informed consent records, and incident documentation are retained for the duration required by applicable Qatar Civil Code prescription periods to protect against legal disputes.
        </p>
      </section>

      <section>
        <h2>10. Exercising Your Privacy Rights</h2>
        <p>
          To exercise any of your statutory privacy rights or submit a data inquiry, please contact our Privacy Coordinator at:
        </p>
        <div className="rounded-md border border-[var(--color-burgundy)]/20 bg-white p-4 font-[family-name:var(--font-mono)] text-[13px] leading-relaxed text-[var(--color-espresso)]">
          <p><strong>Judy Yamout Coaching</strong></p>
          <p>Attn: Privacy Compliance Coordinator</p>
          <p>Location: Doha, State of Qatar</p>
          <p>Email: <a href="mailto:coach@fitness.com" className="underline">coach@fitness.com</a></p>
          <p>Instagram: <a href="https://www.instagram.com/coach_jy_/" target="_blank" rel="noopener noreferrer" className="underline">@coach_jy_</a></p>
        </div>
      </section>
    </LegalPageShell>
  );
}
