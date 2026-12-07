import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageShell } from "@/components/legal/LegalPageShell";
import { HeartPulse } from "lucide-react";

export const metadata: Metadata = {
  title: "Fitness & Medical Disclaimer",
  description:
    "Crucial legal notice regarding non-medical nature of fitness coaching, physician clearance requirements, inherent exercise risks, and emergency procedures in Qatar.",
  alternates: {
    canonical: "/fitness-disclaimer",
  },
};

export default function FitnessDisclaimerPage() {
  return (
    <LegalPageShell
      title="Fitness &amp; Medical Disclaimer"
      subtitle="Important disclosures regarding the instructional nature of our fitness programming, mandatory medical clearance, inherent physical risks, and realistic expectations under Qatar standards."
      lastUpdated="November 2026"
    >
      {/* Emergency Callout */}
      <section
        aria-label="Medical Emergency Notice"
        className="rounded-lg border-2 border-red-600/40 bg-red-50 p-5 sm:p-6 text-red-900"
      >
        <div className="flex items-start gap-3.5">
          <HeartPulse className="h-6 w-6 shrink-0 text-red-700 mt-0.5" aria-hidden="true" />
          <div className="space-y-1">
            <h2 className="font-[family-name:var(--font-mono)] text-[13px] uppercase tracking-wider font-bold text-red-900 border-none m-0 p-0">
              MEDICAL EMERGENCY WARNING
            </h2>
            <p className="text-[14px] leading-relaxed text-red-800">
              If you experience chest pain, shortness of breath, sudden dizziness, blurred vision, heart palpitations, or severe nausea during or following any physical workout, <strong>STOP EXERCISING IMMEDIATELY AND DIAL 999 (HAMAD MEDICAL CORPORATION AMBULANCE SERVICE IN QATAR) OR YOUR LOCAL EMERGENCY DISPATCH SERVICE.</strong> Do not attempt to contact your fitness coach for emergency medical care.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2>1. Non-Medical Nature of Coaching Services</h2>
        <p>
          The information, workout plans, strength training exercises, IFBB posing instruction, and nutritional guidelines provided by <strong>Judy Yamout Coaching</strong> and Judy Yamout are for <strong>educational, instructional, and personal fitness purposes only</strong>.
        </p>
        <div className="rounded-md border border-[var(--color-burgundy)]/25 bg-[var(--color-sand)]/40 p-4 font-[family-name:var(--font-mono)] text-[13px] leading-relaxed">
          <p className="font-bold text-[var(--color-burgundy)] mb-1">
            NO PHYSICIAN-PATIENT OR CLINICAL RELATIONSHIP
          </p>
          <p>
            Judy Yamout is a certified women&apos;s fitness coach, IFBB Elite Pro Posing Coach, and competitive athlete (Fitness Bikini 3rd 🏆, Fit Model 2nd 🏆). We are <strong>NOT medical doctors, licensed physical therapists, registered clinical dietitians, or healthcare practitioners</strong> under the regulations of the Qatar Ministry of Public Health (MoPH). Nothing contained on this website or communicated during coaching sessions shall be construed as medical diagnosis, physical therapy, clinical nutrition therapy, or disease treatment.
          </p>
        </div>
      </section>

      <section>
        <h2>2. Mandatory Physician Clearance</h2>
        <p>
          You are strongly advised to obtain formal medical clearance from your personal physician or licensed medical clinic in Qatar before beginning any new physical fitness program, heavy resistance training regimen, or dietary change, particularly if you:
        </p>
        <ul>
          <li>Are over thirty-five (35) years of age and have previously led a sedentary lifestyle.</li>
          <li>Have a history of high blood pressure, heart disease, cardiac arrhythmias, or elevated cholesterol.</li>
          <li>Experience chest pain or shortness of breath at rest or during physical exertion.</li>
          <li>Have chronic joint, tendon, ligament, or spinal conditions that could be aggravated by resistance training.</li>
          <li>Are currently pregnant, postpartum, or undergoing medical fertility treatments.</li>
          <li>Take prescription medications for blood pressure, cardiac conditions, or metabolic regulation.</li>
        </ul>
        <p>
          You must complete our <Link href="/health-consent">Health Screening (PAR-Q+)</Link> truthfully before your first session. If any cardiovascular or metabolic risk factors are identified, we reserve the right to require written medical clearance signed by your licensed physician before providing coaching.
        </p>
      </section>

      <section>
        <h2>3. Inherent Risks of Physical Exercise &amp; Strength Training</h2>
        <p>
          Participating in physical exercise, progressive barbell training, dumbbell work, and conditioning drills carries <strong>inherent physiological and biomechanical risks</strong> that cannot be completely eliminated regardless of the care and supervision exercised by a certified trainer. These risks include, without limitation:
        </p>
        <ul>
          <li><strong>Musculoskeletal Injuries:</strong> Muscle strains, ligament sprains, tendonitis, joint dislocations, herniated discs, and fractures.</li>
          <li><strong>Cardiovascular Exertion:</strong> Blood pressure fluctuations, fainting, heat exhaustion, dehydration, and in extremely rare instances, cardiac complications.</li>
          <li><strong>Severe Physiological Conditions:</strong> Delayed Onset Muscle Soreness (DOMS), and in extreme cases of unaccustomed overexertion, rhabdomyolysis.</li>
          <li><strong>Equipment &amp; Environmental Incidents:</strong> Dropped free weights, equipment wear, slipping, or tripping in gym environments.</li>
        </ul>
        <p>
          By engaging in our coaching, you acknowledge these inherent risks and voluntarily assume full responsibility for your physical participation in accordance with our <Link href="/liability-waiver">Participant Liability Waiver</Link>.
        </p>
      </section>

      <section>
        <h2>4. Nutrition, Macros &amp; Supplement Disclaimer</h2>
        <p>
          Any nutritional guidance, macronutrient recommendations, hydration advice, or lifestyle habit coaching provided is purely educational in nature and designed to support general health and fitness.
        </p>
        <ul>
          <li>
            <strong>Not Clinical Dietetics:</strong> We do not prescribe therapeutic diets for the clinical treatment or management of diseases (such as clinical diabetes, renal failure, or gastrointestinal disorders).
          </li>
          <li>
            <strong>Nutritional Supplements:</strong> Any discussion of dietary supplements (e.g., whey protein, creatine, electrolytes, vitamins) is for informational discussion only. Supplements should be verified for safety and quality under Qatar Ministry of Public Health standards. Consult your physician before taking any dietary supplement.
          </li>
        </ul>
      </section>

      <section>
        <h2>5. Testimonials &amp; Typical Results Disclosure</h2>
        <p>
          In accordance with the State of Qatar Law No. 8 of 2008 on Consumer Protection prohibiting misleading claims:
        </p>
        <ul>
          <li>
            <strong>Individual Results Vary:</strong> Client testimonials, transformation photographs, and personal quotes displayed on our website represent individual experiences and outcomes. <strong>They do not constitute a warranty or guarantee of what you will achieve.</strong>
          </li>
          <li>
            <strong>Personal Factors:</strong> Physical transformation, strength gains, and body composition changes depend on numerous individual physiological factors, including starting baseline, genetic factors, dietary compliance, hormonal health, sleep, and consistent effort.
          </li>
          <li>
            <strong>Authenticity:</strong> All reviews and transformation narratives reflect the genuine feedback of actual clients coached by Judy Yamout. We do not use paid actors or synthetic images to depict client transformations.
          </li>
        </ul>
      </section>

      <section>
        <h2>6. Limitations of Remote &amp; Online Coaching</h2>
        <p>
          Online fitness coaching relies on asynchronous communication, video uploads, and remote form checks. You acknowledge that remote coaching has inherent limitations:
        </p>
        <ul>
          <li>Your coach is not present in person to physically spot weights, correct form in real time, or inspect the safety of your home or third-party gym environment.</li>
          <li>You are solely responsible for setting up safe equipment, clearing tripping hazards, selecting appropriate weight increments, and using safety spotter arms on squat racks.</li>
          <li>If you feel sharp pain, dizziness, or chest tightness while following an online workout, you must stop immediately.</li>
        </ul>
      </section>

      <section>
        <h2>7. Ongoing Duty of Communication</h2>
        <p>
          You agree to maintain transparent communication with your coach regarding your physical state. You agree to immediately disclose any pain (distinguished from normal muscular fatigue), injury, illness, prescription medication changes, or pregnancy that occurs during the course of your coaching relationship.
        </p>
      </section>
    </LegalPageShell>
  );
}
