import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageShell } from "@/components/legal/LegalPageShell";
import { Scale } from "lucide-react";

export const metadata: Metadata = {
  title: "Participant Liability Waiver & Assumption of Risk",
  description:
    "Official pre-injury liability release, express assumption of risk, and waiver under Qatar Civil Code Law No. 22 of 2004 for in-person training in Doha and online coaching.",
  alternates: {
    canonical: "/liability-waiver",
  },
};

export default function LiabilityWaiverPage() {
  return (
    <LegalPageShell
      title="Liability Waiver &amp; Assumption of Risk"
      subtitle="Standard release of claims, express assumption of inherent exercise risks, and indemnification agreement under the laws of the State of Qatar."
      lastUpdated="November 2026"
    >
      {/* Qatar Statutory Legal Notice Box */}
      <section
        aria-label="Qatar Legal Notice"
        className="rounded-lg border-2 border-[var(--color-burgundy)]/40 bg-[var(--color-sand)]/70 p-5 sm:p-6 text-[14px] leading-relaxed"
      >
        <div className="flex items-start gap-3.5">
          <Scale className="h-6 w-6 shrink-0 text-[var(--color-burgundy)] mt-0.5" aria-hidden="true" />
          <div className="space-y-2">
            <h2 className="font-[family-name:var(--font-mono)] text-[13px] uppercase tracking-wider font-bold text-[var(--color-burgundy)] border-none m-0 p-0">
              LEGAL NOTICE: GOVERNED BY THE LAWS OF THE STATE OF QATAR
            </h2>
            <p className="text-[var(--color-espresso)]/95">
              This Agreement is governed by the laws of the State of Qatar, specifically <strong>Law No. 22 of 2004 Promulgating the Civil Code</strong> and <strong>Decree-Law No. 16 of 2010 on Electronic Commerce and Transactions</strong>.
            </p>
            <ul className="text-[13px] space-y-1 pl-5 list-disc text-[var(--color-espresso)]/90">
              <li>
                <strong>Article 259 Civil Code:</strong> Under Qatar law, any agreement exempting from liability arising from a fraudulent act (<em>tadlis</em>) or gross negligence (<em>khata&apos; jasim</em>) is null and void.
              </li>
              <li>
                <strong>Assumption of Sports Risk:</strong> Voluntary participation in athletic and physical exercise carries inherent risks which the participant freely assumes under recognized sports doctrine and Qatari contract law.
              </li>
              <li>
                <strong>Electronic Validity:</strong> Digital execution of this agreement constitutes a legally binding acceptance pursuant to Decree-Law No. 16 of 2010.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section>
        <h2>1. Parties to This Agreement</h2>
        <p>
          This Participant Liability Waiver, Release of Claims, Assumption of Risk, and Indemnification Agreement (&ldquo;<strong>Agreement</strong>&rdquo;) is entered into by and between the undersigned participant (&ldquo;<strong>Participant</strong>,&rdquo; &ldquo;<strong>you</strong>,&rdquo; or &ldquo;<strong>your</strong>&rdquo;) and <strong>[Judy Yamout Fitness Establishment / Company CR Name]</strong>, operating as <strong>judyyamout / Judy Yamout Coaching</strong>, together with its owner Judy Yamout, trainers, agents, independent contractors, and facility landlords in Doha, Qatar (collectively, the &ldquo;<strong>Released Parties</strong>&rdquo;).
        </p>
      </section>

      <section>
        <h2>2. Voluntary Participation &amp; Nature of Physical Activities</h2>
        <p>
          You acknowledge that you have voluntarily applied to participate in physical exercise, personal strength training, conditioning workouts, IFBB posing instruction, and fitness programming provided by the Released Parties, which may include:
        </p>
        <ul>
          <li>Free-weight resistance training (dumbbells, kettlebells, weight plates, resistance bands).</li>
          <li>Bodyweight exercises, functional core movements, and mobility drills.</li>
          <li>Cardiovascular conditioning and athletic movement assessments.</li>
          <li>IFBB Elite Pro posing sessions, balance drills, and stage posture alignment.</li>
          <li>Private one-to-one training conducted at your residential premises (home, apartment, compound, or villa) in Doha, Qatar.</li>
        </ul>
      </section>

      <section>
        <h2>3. Express Voluntary Assumption of Inherent Risks</h2>
        <p>
          <strong>PLEASE READ CAREFULLY: PHYSICAL EXERCISE CARRIES INHERENT BIOMECHANICAL AND PHYSIOLOGICAL RISKS.</strong>
        </p>
        <p>
          You understand and agree that physical exertion, heavy load lifting, and athletic movement involve inherent risks of physical fatigue, personal injury, or discomfort. These risks include, but are not limited to:
        </p>
        <ul>
          <li>Muscle pulls, tears, strains, and tendon or ligament sprains.</li>
          <li>Joint stiffness, dislocations, and spinal or musculoskeletal injuries.</li>
          <li>Cardiovascular stress, blood pressure changes, lightheadedness, or fainting.</li>
          <li>Delayed onset muscle soreness (DOMS) and heat exhaustion.</li>
          <li>Equipment incidents such as dropped weights, slipping, or loss of balance during in-home training exercises.</li>
        </ul>
        <p>
          <strong>KNOWING THESE RISKS, YOU VOLUNTARILY AND FREELY ASSUME FULL RESPONSIBILITY FOR ANY AND ALL INHERENT RISKS OF BODILY INJURY OR PROPERTY DAMAGE ARISING OUT OF YOUR PHYSICAL PARTICIPATION IN SESSIONS DIRECTED BY THE RELEASED PARTIES.</strong>
        </p>
      </section>

      <section>
        <h2>4. Release of Liability &amp; Covenant (Ordinary Negligence)</h2>
        <p>
          TO THE MAXIMUM EXTENT PERMITTED BY THE LAWS OF THE STATE OF QATAR, YOU HEREBY RELEASE AND DISCHARGE THE RELEASED PARTIES FROM ANY AND ALL LIABILITIES, CLAIMS, DEMANDS, ACTIONS, OR CAUSES OF ACTION ARISING OUT OF OR ATTRIBUTABLE TO:
        </p>
        <ol>
          <li>
            <strong>THE ORDINARY NEGLIGENCE OF THE RELEASED PARTIES</strong> RELATING TO COACHING INSTRUCTION, EXERCISE SELECTION, OR WORKOUT DESIGN;
          </li>
          <li>
            ANY LATENT DEFECT OR UNFORESEEN MALFUNCTION IN EXERCISE EQUIPMENT; OR
          </li>
          <li>
            YOUR PARTICIPATION IN IN-HOME ONE-TO-ONE PERSONAL TRAINING SESSIONS IN DOHA, QATAR.
          </li>
        </ol>
        <p>
          <strong>COVENANT:</strong> YOU AGREE THAT NEITHER YOU NOR YOUR HEIRS, EXECUTORS, OR LEGAL REPRESENTATIVES WILL INITIATE OR MAINTAIN LEGAL PROCEEDINGS AGAINST THE RELEASED PARTIES BASED UPON CLAIMS RELEASED HEREIN.
        </p>
        <div className="rounded-md border border-[var(--color-burgundy)]/20 bg-[var(--color-sand)]/40 p-4 font-[family-name:var(--font-mono)] text-[13px] leading-relaxed">
          <p className="font-bold text-[var(--color-burgundy)] mb-1">
            QATAR CIVIL CODE MANDATORY SAFEGUARD (ARTICLE 259)
          </p>
          <p>
            Nothing in this Agreement shall be construed to release or exculpate the Released Parties from liability for acts of <strong>fraud (<em>tadlis</em>) or gross negligence (<em>khata&apos; jasim</em>)</strong>, which cannot be waived under the public policy of the State of Qatar.
          </p>
        </div>
      </section>

      <section>
        <h2>5. Defense &amp; Indemnification</h2>
        <p>
          You agree to defend, indemnify, and hold harmless the Released Parties from and against any and all claims, liabilities, damages, judgments, and legal expenses arising out of or resulting from:
        </p>
        <ul>
          <li>Any material breach of your health declarations or warranties in this Agreement.</li>
          <li>Any claim asserted against the Released Parties by a third party resulting from your reckless or intentional misconduct causing injury or damage to training facility premises in Doha.</li>
        </ul>
      </section>

      <section>
        <h2>6. Medical Warranty &amp; Health Insurance</h2>
        <p>
          You represent and warrant that:
        </p>
        <ul>
          <li>You are in sound physical health to engage in athletic conditioning.</li>
          <li>You have completed our <Link href="/health-consent">Health Screening (PAR-Q+)</Link> truthfully.</li>
          <li>You maintain appropriate medical or health insurance coverage for healthcare services.</li>
          <li>You understand that the Released Parties do not provide personal health or medical insurance coverage for clients.</li>
        </ul>
      </section>

      <section>
        <h2>7. Optional Media Consent</h2>
        <p>
          Photographs or video recordings may occasionally be taken during posing sessions or coaching assessments for form critique.
        </p>
        <p>
          <strong>Affirmative Opt-In:</strong> Any publication of client photographs, progress images, or testimonials on our website or social media channels (such as Instagram <a href="https://www.instagram.com/coach_jy_/" target="_blank" rel="noopener noreferrer" className="underline">@coach_jy_</a>) requires your separate, explicit written media release.
        </p>
      </section>

      <section>
        <h2>8. Severability &amp; Governing Jurisdiction</h2>
        <p>
          If any provision of this Agreement is held by a competent court in Qatar to be invalid or unenforceable, such provision shall be severed, and all remaining provisions shall remain in full force and effect.
        </p>
        <p>
          This Agreement is governed by the laws of the State of Qatar, and any disputes shall be resolved before the competent judicial courts of Doha or through arbitration under QICCA / QICDRC rules.
        </p>
      </section>

      <section>
        <h2>9. Participant Affirmation &amp; Execution Block</h2>
        <div className="rounded-lg border-2 border-[var(--color-burgundy)] bg-white p-6 space-y-4">
          <p className="font-[family-name:var(--font-mono)] text-[12px] uppercase tracking-wider font-bold text-[var(--color-burgundy)]">
            ELECTRONIC EXECUTION ACKNOWLEDGMENT (QATAR DECREE-LAW NO. 16 OF 2010 COMPLIANT)
          </p>
          <p className="text-[14px] leading-relaxed text-[var(--color-espresso)]">
            BY CHECKING THE MANDATORY WAIVER BOX ON OUR APPOINTMENT FORM OR DIGITALLY CONFIRMING VIA OUR INTAKE PORTAL, YOU AFFIRMATIVELY ACKNOWLEDGE THAT:
          </p>
          <ol className="text-[13px] leading-relaxed space-y-2 pl-5 list-decimal text-[var(--color-espresso)]">
            <li>YOU HAVE READ THIS LIABILITY WAIVER AND ASSUMPTION OF RISK IN ITS ENTIRETY;</li>
            <li>YOU UNDERSTAND THAT YOU ARE SURRENDERING SUBSTANTIAL LEGAL RIGHTS REGARDING ORDINARY ATHLETIC NEGLIGENCE;</li>
            <li>YOU HAVE HAD THE OPPORTUNITY TO ASK QUESTIONS AND CONSULT COUNSEL IF DESIRED; AND</li>
            <li>YOU AGREE TO THIS DOCUMENT VOLUNTARILY AND OF YOUR OWN FREE WILL.</li>
          </ol>

          <div className="border-t border-[var(--color-burgundy)]/20 pt-4 mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px] font-[family-name:var(--font-mono)]">
            <div>
              <p className="text-[var(--color-burgundy)] font-bold">Participant Name:</p>
              <p className="text-gray-500 italic">[Captured via Web Intake / Form]</p>
            </div>
            <div>
              <p className="text-[var(--color-burgundy)] font-bold">Execution Date &amp; Timestamp:</p>
              <p className="text-gray-500 italic">[Recorded upon digital submission]</p>
            </div>
            <div>
              <p className="text-[var(--color-burgundy)] font-bold">Jurisdiction:</p>
              <p className="text-[var(--color-espresso)]">State of Qatar</p>
            </div>
            <div>
              <p className="text-[var(--color-burgundy)] font-bold">Coaching Provider:</p>
              <p className="text-[var(--color-espresso)]">Judy Yamout Coaching (Doha, Qatar)</p>
            </div>
          </div>
        </div>
      </section>
    </LegalPageShell>
  );
}
