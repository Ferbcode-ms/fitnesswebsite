import type { Metadata } from "next";
import { LegalPageShell } from "@/components/legal/LegalPageShell";

export const metadata: Metadata = {
  title: "Cancellation and Refund Policy",
  description:
    "Official cancellation, rescheduling, refund, and package policies for online fitness coaching and in-person personal training in Doha under Qatar Consumer Protection Law No. 8 of 2008.",
  alternates: {
    canonical: "/cancellation-refund",
  },
};

export default function CancellationRefundPage() {
  return (
    <LegalPageShell
      title="Cancellation &amp; Refund Policy"
      subtitle="Clear and transparent guidelines governing appointment rescheduling, personal training cancellations, recurring coaching packages, and consumer rights under the laws of the State of Qatar."
      lastUpdated="November 2026"
    >
      <section>
        <h2>1. Policy Overview &amp; Commitment to Fairness</h2>
        <p>
          At <strong>Judy Yamout Coaching</strong> (&ldquo;<strong>Company</strong>,&rdquo; &ldquo;<strong>we</strong>,&rdquo; &ldquo;<strong>us</strong>,&rdquo; or &ldquo;<strong>our</strong>&rdquo;), we respect our clients&apos; time and investments, while maintaining structured professional coaching schedules. Because our coach dedicates reserved facility time, private training space in Doha, and customized programming for every client, we enforce the cancellation and refund standards set forth below.
        </p>
        <p>
          This Policy is formulated in compliance with the <strong>State of Qatar Law No. 8 of 2008 on Consumer Protection</strong> (overseen by the Ministry of Commerce and Industry - MOCI) and <strong>Decree-Law No. 16 of 2010 on Electronic Commerce and Transactions</strong>.
        </p>
      </section>

      <section>
        <h2>2. In-Person Training in Doha &amp; Private Consultations</h2>
        <h3>2.1. Standard 24-Hour Cancellation &amp; Rescheduling Window</h3>
        <p>
          You may reschedule or cancel any private 1-on-1 personal training session or scheduled consultation without penalty by providing at least <strong>twenty-four (24) hours advance notice</strong> prior to your scheduled session start time.
        </p>
        <p>
          Notice must be delivered via WhatsApp directly to your coach or by email to <a href="mailto:coach@fitness.com" className="underline">coach@fitness.com</a>.
        </p>

        <h3>2.2. Late Cancellations &amp; Forfeiture</h3>
        <p>
          Cancellations or rescheduling requests received with <strong>less than 24 hours notice</strong> are designated as &ldquo;Late Cancellations.&rdquo; Because our coach cannot rebook the reserved training facility slot on short notice:
        </p>
        <ul>
          <li><strong>Package Clients:</strong> One (1) session credit will be deducted from your package balance as if the session were completed.</li>
          <li><strong>Single Session Bookings:</strong> The session fee will be charged to your payment method on file or retained from your prepaid booking.</li>
        </ul>

        <h3>2.3. No-Show &amp; Tardy Policy</h3>
        <p>
          If you fail to attend a scheduled session and have not provided prior written notice, the session is classified as a &ldquo;No-Show.&rdquo; Coaches will wait for up to <strong>fifteen (15) minutes</strong> past the scheduled start time. If you arrive within the 15-minute window, the session will conclude at the originally scheduled end time to avoid disrupting subsequent clients. If you do not arrive within 15 minutes, the session is cancelled and forfeited.
        </p>

        <h3>2.4. Coach Cancellations &amp; Severe Weather</h3>
        <p>
          If your coach must cancel a session due to illness, emergency, or severe weather conditions (such as severe dust storms or localized flooding):
        </p>
        <ul>
          <li>You will not be charged or penalized in any way.</li>
          <li>Your session credit will remain in your account, and you will receive priority rescheduling.</li>
          <li>If mutually acceptable rescheduling is impossible, you may request a full refund for that specific session.</li>
        </ul>
      </section>

      <section>
        <h2>3. In-Home Session Packages &amp; Scheduling Guidelines</h2>
        <h3>3.1. Package Structure &amp; Travel Scheduling</h3>
        <p>
          Because our coach travels directly to your residence across Doha with dedicated training equipment, appointment times are reserved exclusively for you:
        </p>
        <ul>
          <li>
            <strong>Reserved Travel &amp; Training Windows:</strong> Each session represents a dedicated travel, setup, and 60-minute coaching commitment.
          </li>
          <li>
            <strong>Advance Notice:</strong> Any schedule changes or session postponements must be communicated at least <strong>twenty-four (24) hours</strong> in advance.
          </li>
          <li>
            <strong>Package Continuity:</strong> Packages (Single Session, 8 Sessions, 12 Sessions) provide structured consistency to achieve your personal fitness goals.
          </li>
        </ul>
      </section>

      <section>
        <h2>4. Multi-Session Package Policies &amp; Expirations</h2>
        <p>
          Prepaid multi-session packages (e.g., 5-session, 10-session, or 20-session bundles) are offered at discounted rates compared to single-session bookings. Consequently:
        </p>
        <ul>
          <li>
            <strong>Package Validity Period:</strong> All session credits must be utilized within the validity period stated on your booking (typically <strong>90 to 180 days</strong> from the date of purchase). Unused sessions remaining after the expiration date are forfeited, except where extension is granted for medical reasons.
          </li>
          <li>
            <strong>Medical Pause / Extension:</strong> If you suffer a documented acute injury or medical condition verified by a licensed physician in Qatar, we will pause your package validity for the duration of your medically certified recovery.
          </li>
          <li>
            <strong>Non-Transferable:</strong> Session packages and coaching plans are personalized to your physiological profile and cannot be transferred or sold to another individual.
          </li>
        </ul>
      </section>

      <section>
        <h2>5. Consumer Rights Under Qatar Law No. 8 of 2008</h2>
        <p>
          Under Qatar Consumer Protection Law No. 8 of 2008, consumers are entitled to fair treatment, clear disclosure of prices in Qatari Riyal (QAR), accurate descriptions of services, and prompt remediation if a service is not delivered in accordance with agreed specifications.
        </p>
        <p>
          If you believe a service was not delivered in accordance with our contractual commitment, please contact our management immediately to investigate and resolve the issue. If the defect is verified and cannot be remedied, a full or proportional refund will be issued in accordance with Qatari commercial standards.
        </p>
      </section>

      <section>
        <h2>6. Refund Eligibility Summary Matrix</h2>
        <div className="overflow-x-auto my-4">
          <table className="w-full text-left text-[14px] border border-[var(--color-burgundy)]/20">
            <thead className="bg-[var(--color-sand)] text-[var(--color-burgundy)] font-[family-name:var(--font-mono)] uppercase text-[12px]">
              <tr>
                <th className="p-3 border-b border-[var(--color-burgundy)]/20">Service Type</th>
                <th className="p-3 border-b border-[var(--color-burgundy)]/20">Cancellation Scenario</th>
                <th className="p-3 border-b border-[var(--color-burgundy)]/20">Policy Outcome</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-burgundy)]/10">
              <tr>
                <td className="p-3 font-semibold">1-on-1 In-Home Session</td>
                <td className="p-3">&gt;24 Hours Notice</td>
                <td className="p-3 text-green-800 font-medium">Free Reschedule or Session Credit Retained</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">1-on-1 In-Home Session</td>
                <td className="p-3">&lt;24 Hours Notice or Client Unavailable</td>
                <td className="p-3 text-red-800 font-medium">Session Credit Deducted</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">Prepaid Package (8 / 12 Sessions)</td>
                <td className="p-3">Verified Medical Incapacity in Qatar</td>
                <td className="p-3 text-green-800 font-medium">Package Paused or Unused Pro-Rata Balance Refunded</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">Prepaid Package</td>
                <td className="p-3">Coach Cancellation (Illness / Weather)</td>
                <td className="p-3 text-green-800 font-medium">Priority Reschedule; Zero Penalty</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2>7. Contact &amp; Cancellation Requests</h2>
        <p>
          To deliver a cancellation notice, request a schedule change, or discuss billing inquiries, please contact:
        </p>
        <div className="rounded-md border border-[var(--color-burgundy)]/20 bg-white p-4 font-[family-name:var(--font-mono)] text-[13px] leading-relaxed text-[var(--color-espresso)]">
          <p><strong>Judy Yamout Coaching</strong></p>
          <p>Attn: Client Support &amp; Billing</p>
          <p>Location: Doha, State of Qatar</p>
          <p>Email: <a href="mailto:coach@fitness.com" className="underline">coach@fitness.com</a></p>
          <p>Instagram: <a href="https://www.instagram.com/coach_jy_/" target="_blank" rel="noopener noreferrer" className="underline">@coach_jy_</a></p>
        </div>
      </section>
    </LegalPageShell>
  );
}
