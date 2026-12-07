import type { Metadata } from "next";
import { LegalPageShell } from "@/components/legal/LegalPageShell";
import { ShieldAlert } from "lucide-react";

export const metadata: Metadata = {
  title: "Health Screening & Informed Consent",
  description:
    "Pre-participation health screening standards, Physical Activity Readiness Questionnaire (PAR-Q+) guidelines, and emergency medical authorization under Qatar standards.",
  alternates: {
    canonical: "/health-consent",
  },
};

export default function HealthConsentPage() {
  return (
    <LegalPageShell
      title="Health Screening &amp; Informed Consent"
      subtitle="Physical activity readiness standards, mandatory health disclosures, PAR-Q+ questionnaire criteria, and participant health declarations."
      lastUpdated="November 2026"
    >
      <section>
        <h2>1. Purpose of Health Screening</h2>
        <p>
          At <strong>Judy Yamout Coaching</strong> (&ldquo;<strong>Company</strong>&rdquo;), the health, physical safety, and well-being of our clients is our highest priority. Physical conditioning, progressive resistance training, and athletic posing place demands on the musculoskeletal, cardiovascular, and respiratory systems.
        </p>
        <p>
          In accordance with international sports science standards and health safety best practices, all clients must undergo health screening prior to engaging in in-person personal training in Doha or beginning customized online workout programming.
        </p>
      </section>

      <section>
        <h2>2. Physical Activity Readiness Questionnaire (PAR-Q+ Baseline)</h2>
        <p>
          Before your initial consultation or physical assessment, you will be required to complete our health intake questionnaire. Please review the following seven standard readiness screening questions carefully:
        </p>

        <div className="space-y-4 my-6">
          <div className="rounded-lg border border-[var(--color-burgundy)]/20 bg-white p-4">
            <p className="font-bold text-[var(--color-burgundy)] text-[14px] sm:text-[15px] mb-1">
              1. Heart Condition or Hypertension
            </p>
            <p className="text-[14px] text-[var(--color-espresso)]/85">
              Has your doctor ever diagnosed you with a heart condition, cardiac murmur, arrhythmia, or elevated blood pressure?
            </p>
          </div>

          <div className="rounded-lg border border-[var(--color-burgundy)]/20 bg-white p-4">
            <p className="font-bold text-[var(--color-burgundy)] text-[14px] sm:text-[15px] mb-1">
              2. Chest Pain
            </p>
            <p className="text-[14px] text-[var(--color-espresso)]/85">
              Do you feel pain, pressure, or tightness in your chest when performing physical activity or at rest?
            </p>
          </div>

          <div className="rounded-lg border border-[var(--color-burgundy)]/20 bg-white p-4">
            <p className="font-bold text-[var(--color-burgundy)] text-[14px] sm:text-[15px] mb-1">
              3. Dizziness or Syncope (Fainting)
            </p>
            <p className="text-[14px] text-[var(--color-espresso)]/85">
              Do you ever lose balance because of dizziness, lightheadedness, or have you experienced a loss of consciousness within the past twelve (12) months?
            </p>
          </div>

          <div className="rounded-lg border border-[var(--color-burgundy)]/20 bg-white p-4">
            <p className="font-bold text-[var(--color-burgundy)] text-[14px] sm:text-[15px] mb-1">
              4. Chronic Medical Conditions
            </p>
            <p className="text-[14px] text-[var(--color-espresso)]/85">
              Have you ever been diagnosed with another chronic medical condition (e.g., Type 1 or Type 2 diabetes, asthma, kidney disease, or autoimmune disorder)?
            </p>
          </div>

          <div className="rounded-lg border border-[var(--color-burgundy)]/20 bg-white p-4">
            <p className="font-bold text-[var(--color-burgundy)] text-[14px] sm:text-[15px] mb-1">
              5. Prescription Medications
            </p>
            <p className="text-[14px] text-[var(--color-espresso)]/85">
              Are you currently taking any prescription medications that could affect your heart rate, blood pressure, or exercise tolerance (e.g., beta-blockers, ACE inhibitors, or insulin)?
            </p>
          </div>

          <div className="rounded-lg border border-[var(--color-burgundy)]/20 bg-white p-4">
            <p className="font-bold text-[var(--color-burgundy)] text-[14px] sm:text-[15px] mb-1">
              6. Bone, Joint &amp; Spinal Disorders
            </p>
            <p className="text-[14px] text-[var(--color-espresso)]/85">
              Do you currently have a bone, joint, ligament, or spinal problem (e.g., herniated disc, knee pain, shoulder impingement) that could be aggravated by progressive resistance training?
            </p>
          </div>

          <div className="rounded-lg border border-[var(--color-burgundy)]/20 bg-white p-4">
            <p className="font-bold text-[var(--color-burgundy)] text-[14px] sm:text-[15px] mb-1">
              7. Medical Supervision Requirement
            </p>
            <p className="text-[14px] text-[var(--color-espresso)]/85">
              Has your doctor or a healthcare professional ever informed you that you should only perform exercise under formal medical supervision?
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2>3. Action Protocol for Affirmative (&ldquo;YES&rdquo;) Responses</h2>
        <div className="rounded-md border-2 border-[var(--color-burgundy)]/30 bg-[var(--color-sand)]/60 p-5 text-[14px] leading-relaxed">
          <div className="flex items-start gap-3">
            <ShieldAlert className="h-5 w-5 shrink-0 text-[var(--color-burgundy)] mt-0.5" aria-hidden="true" />
            <div className="space-y-2">
              <p className="font-bold uppercase tracking-wider text-[var(--color-burgundy)]">
                MANDATORY PHYSICIAN MEDICAL CLEARANCE REQUIREMENT
              </p>
              <p>
                If you answer <strong>&ldquo;YES&rdquo; to any of the screening questions</strong>, our policy mandates that you obtain written medical clearance from a licensed medical physician (e.g. from a licensed clinic or hospital in Qatar or your home country) before participating in any physical assessment, strength test, or coaching workout.
              </p>
              <p>
                Your physician must sign our formal Medical Clearance Form confirming that you are cleared for unrestricted or modified physical exertion. We reserve the right to suspend or delay training until such medical clearance is delivered.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2>4. Client Health Declarations &amp; Ongoing Duty</h2>
        <p>
          By enrolling in coaching or participating in personal training sessions, you affirmatively declare and agree:
        </p>
        <ul>
          <li>
            <strong>Truthful Representation:</strong> All health background information, surgical history, and answers provided on your intake forms are complete, accurate, and truthful to the best of your knowledge.
          </li>
          <li>
            <strong>Physical Competence:</strong> To the best of your knowledge, you are in sound physical health and have no undisclosed condition, illness, impairment, or infirmity that would make exercise dangerous to you.
          </li>
          <li>
            <strong>Immediate Notification:</strong> If at any point during your coaching relationship your medical status changes (including new prescription medications, pregnancy, surgical procedures, or the onset of sharp pain or dizziness), you have a strict affirmative duty to notify your coach prior to your next session.
          </li>
          <li>
            <strong>Self-Regulation:</strong> You have the absolute right and responsibility to stop exercising immediately or decline to perform any exercise if you feel unsafe, excessively fatigued, or experience sharp pain.
          </li>
        </ul>
      </section>

      <section>
        <h2>5. Emergency Medical Authorization</h2>
        <p>
          In the event of a medical emergency during an in-person training session or facility assessment in Doha where you become incapacitated, unconscious, or unable to communicate:
        </p>
        <ul>
          <li>
            You authorize the Company, Judy Yamout, and facility staff to administer basic first aid and CPR, deploy an Automated External Defibrillator (AED) if available, and contact <strong>Hamad Medical Corporation Ambulance Service (dial 999)</strong>.
          </li>
          <li>
            You authorize emergency medical personnel and hospital physicians to administer necessary triage, diagnostic evaluations, and emergency treatment.
          </li>
          <li>
            <strong>Financial Responsibility:</strong> You acknowledge that you (or your private medical insurance provider) are solely responsible for all costs incurred in connection with emergency transportation, ambulance services, hospital care, and physician treatments. The Company does not carry individual health or medical insurance on behalf of clients.
          </li>
        </ul>
      </section>

      <section>
        <h2>6. Required Emergency Contact Information</h2>
        <p>
          All in-person clients and online coaching participants must provide valid emergency contact details (name, relationship, and reachable telephone number) during intake. This information is stored securely in our encrypted Supabase database and accessed strictly in the event of an urgent health emergency.
        </p>
      </section>

      <section>
        <h2>7. Inquiries &amp; Medical Clearance Forms</h2>
        <p>
          To request our official Medical Clearance Form for your physician or discuss specific physiological accommodations, please contact:
        </p>
        <div className="rounded-md border border-[var(--color-burgundy)]/20 bg-white p-4 font-[family-name:var(--font-mono)] text-[13px] leading-relaxed text-[var(--color-espresso)]">
          <p><strong>Judy Yamout Coaching</strong></p>
          <p>Attn: Health Screening Coordinator</p>
          <p>Location: Doha, State of Qatar</p>
          <p>Email: <a href="mailto:coach@fitness.com" className="underline">coach@fitness.com</a></p>
          <p>Instagram: <a href="https://www.instagram.com/coach_jy_/" target="_blank" rel="noopener noreferrer" className="underline">@coach_jy_</a></p>
        </div>
      </section>
    </LegalPageShell>
  );
}
