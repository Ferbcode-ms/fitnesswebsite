# Legal Review Notes & Attorney Handoff Memorandum
## State of Qatar Regulatory Compliance for Judy Yamout Coaching

**To:** Retained Legal Counsel / Legal Advisory Firm (Doha, State of Qatar)  
**From:** Compliance Engineering & Web Architecture Team  
**Client / Coach:** Judy Yamout (`@coach_jy_`) — Women's Fitness Coach & IFBB Elite Pro Posing Coach  
**Business Location:** Doha, State of Qatar  
**Date:** November 2026  
**Subject:** Technical Implementation & Legal Review of Online & In-Person Fitness Coaching Documents

---

## 1. Purpose of This Memorandum

This memorandum provides retained Qatari legal counsel with a detailed briefing on the operational, regulatory, and digital architecture implemented for **Judy Yamout Coaching**.

The business delivers:
1. **In-Person 1-on-1 Personal Training & Posing Coaching:** Conducted at private partner gym facilities in Doha, Qatar.
2. **Online Coaching & Digital Programming:** Customized strength training, habit coaching, macronutrient educational guidance, and video form critiques delivered to clients in Qatar, the wider GCC (UAE, Saudi Arabia, Kuwait, Bahrain, Oman), and worldwide.

All legal documents on the website have been transitioned from foreign legal standards to the **laws and regulations of the State of Qatar**.

---

## 2. Summary of Governing Qatari Legislation Applied

The digital platform and contract architecture incorporate the following statutory baselines:

### 2.1. Contractual & Civil Liability Baseline
- **Statute:** Qatar Law No. 22 of 2004 Promulgating the Civil Code.
- **Article 259 Safeguard:** Explicitly reflected in the Terms of Service and Liability Waiver:
  > *"Any agreement exempting from liability arising from tortious act or fraud shall be null and void."*
  - The waiver clearly releases claims for ordinary athletic negligence and affirms the participant's voluntary assumption of inherent exercise risks (*khatar tabi'i*), while acknowledging that liability for gross negligence (*khata' jasim*) or intentional fault (*tadlis*) cannot be excluded under Qatari public policy.

### 2.2. Data Privacy & Health Information Safeguards
- **Statute:** Qatar Law No. 13 of 2016 on the Protection of Personal Data Privacy (PDPPL).
- **Enforcement:** National Cyber Security Agency (NCSA) / Compliance and Data Protection Department (CDP).
- **Article 16 Compliance (Special Nature Data):**
  - Client health data collected via the Physical Activity Readiness Questionnaire (PAR-Q+), body measurements, and check-in photos are classified as Special Nature Personal Data.
  - Processing is founded upon explicit, unbundled affirmative consent.
  - All health records are encrypted at rest and in transit within a Supabase PostgreSQL database governed by Row-Level Security (RLS) policies.
  - Zero third-party ad-tracking pixels or data-broker sales are permitted.

### 2.3. Consumer Protection & Fair Trading
- **Statute:** Qatar Law No. 8 of 2008 on Consumer Protection.
- **Enforcement:** Ministry of Commerce and Industry (MOCI).
- **Mandates Applied:**
  - Clear display of coaching fees and package terms in **Qatari Riyals (QAR)**.
  - Strict 24-hour advance notice window for rescheduling in-person sessions in Doha.
  - Transparent cancellation policies for ongoing online coaching retainers (7 days notice before recurring billing date).
  - Accurate representations of fitness transformations without deceptive guarantees.

### 2.4. Electronic Transactions & Digital Signatures
- **Statute:** Qatar Decree-Law No. 16 of 2010 Promulgating the Electronic Commerce and Transactions Law.
- **Application:** Validates the electronic formation of coaching contracts, digital checkbox acceptances, electronic booking confirmations, and direct WhatsApp / email communications.

### 2.5. Cybercrime & Online Conduct
- **Statute:** Qatar Law No. 14 of 2014 on Combating Cybercrime.
- **Application:** Codified in the Acceptable Use provisions of the Terms of Service, prohibiting unauthorized system access, online harassment, defamation, or breach of digital communication ethics.

### 2.6. Health & Medical Boundaries
- **Regulatory Authority:** Qatar Ministry of Public Health (MoPH).
- **Scope Demarcation:** The coach is explicitly identified as an elite fitness trainer and IFBB Elite Pro Posing Coach, **not a licensed medical doctor, clinical dietitian, or physical therapist**.
- **Emergency Dispatch:** The emergency medical contact is designated as **Hamad Medical Corporation Ambulance Service (dial 999)**.

---

## 3. Inventory of Implemented Legal Pages

The website includes eight (8) dedicated, responsive legal pages built in Next.js:

| Route | Title | Key Legal Provisions |
| :--- | :--- | :--- |
| `/terms` | Terms and Conditions | Binding agreement under Qatar Civil Code Law 22/2004; QAR pricing; Doha court / QICCA arbitration; minor consent requirements; IP protection. |
| `/privacy` | Privacy Policy | Full Qatar PDPPL Law 13/2016 compliance; Article 16 Special Nature Data safeguards; data subject rights (access, correction, erasure, objection). |
| `/cookies` | Cookie Policy & Tracking Notice | Technical cookie audit; local storage disclosures; interactive preference controls; GPC compliance. |
| `/cancellation-refund` | Cancellation & Refund Policy | MOCI Consumer Protection Law 8/2008; 24h notice for Doha personal training; 7-day notice for online retainer cancellation; package validity periods. |
| `/fitness-disclaimer` | Fitness & Medical Disclaimer | Non-clinical disclaimer under MoPH; emergency call **999** for Hamad Medical Corporation; IFBB Elite Pro credentials; honest testimonial notices. |
| `/health-consent` | Health Screening & Consent (PAR-Q+) | 7-question ACSM/PAR-Q+ screening; affirmative action protocol requiring physician clearance in Qatar for risk factors; emergency medical authorization. |
| `/liability-waiver` | Liability Waiver & Assumption of Risk | Inherent athletic risk assumption; Article 259 Qatar Civil Code exclusion of gross negligence; Decree-Law 16/2010 electronic execution acknowledgment. |
| `/accessibility` | Accessibility Statement | W3C WCAG 2.2 Level AA conformance; Qatar MADA / MCIT digital inclusion standards; barrier reporting mechanism. |

---

## 4. Operational Risk Matrix & Mitigations

| Risk Area | Inherent Risk | Technical & Legal Mitigation Implemented |
| :--- | :--- | :--- |
| **Physical Injury in Training** | Client sustains musculoskeletal or cardiovascular injury during high-intensity training. | Mandatory PAR-Q+ pre-screening; physician clearance required for affirmative answers; signed Liability Waiver; Hamad 999 emergency authorization. |
| **Gross Negligence Claims** | Client alleges improper spotting or dangerous programming under Article 259 Civil Code. | Comprehensive exercise regression guidelines; clear notation that coach exercises standard professional diligence; non-clinical scope disclaimers. |
| **Health Data Breach** | Unauthorized access to sensitive body composition or questionnaire data. | Encrypted cloud database (Supabase) with Row-Level Security; zero client data shared with ad platforms; PDPPL breach response protocol. |
| **Consumer Chargeback / Dispute** | Client disputes package fees or mid-month retainer charges. | Clear QAR billing records; transparent 24h cancellation policy; 7-day retainer cancellation policy; MOCI compliance matrix. |
| **MoPH Healthcare Encroachment** | Allegation of practicing medicine or dietetics without a clinical license. | Prominent disclaimers that coaching is non-medical; nutritional guidance is educational only; supplement advice is strictly non-clinical. |

---

## 5. Items Requiring Confirmation by Retained Qatari Counsel

Local counsel in Doha should review and confirm the following operational details with Judy Yamout:

1. **Commercial Entity Registration:**
   - Confirm whether coaching is operated under an individual establishment (*Mu'assasa Fardiyya*), a single-person LLC (*W.L.L.*), or as an accredited independent personal trainer affiliated with a licensed Doha fitness facility.
   - Insert the official Commercial Registration (CR) number and Trade License (*Rukhsa Tijariyya*) number into the placeholder brackets in `/terms` and `/privacy`.
2. **Arabic Language Requirements:**
   - Under Qatar Consumer Protection Law No. 8 of 2008, commercial contracts and consumer invoices should be available in the Arabic language upon consumer request. Counsel should approve an official Arabic translation of the core Terms of Service and Liability Waiver for local clients.
3. **Training Venue Agreements:**
   - Verify that agreements between Judy Yamout and partner gyms or hotel fitness centers in Doha contain appropriate cross-indemnification and facility liability releases.
4. **Professional Liability Insurance:**
   - Confirm that Judy Yamout maintains active Professional Indemnity & Public Liability Insurance covering personal training activities within the State of Qatar.
5. **Payment Gateway Merchant Onboarding:**
   - Ensure the chosen regional gateway (e.g., Tap Payments or MyFatoorah) is bound to the registered Qatari corporate bank account in compliance with Qatar Central Bank (QCB) e-commerce directives.

---

## 6. Verification and Technical Status

- **Framework:** Next.js 15 (App Router), TypeScript, Tailwind CSS.
- **Type Checking:** All legal pages compile with `0 errors`.
- **Linting:** Clean ESLint pass across all routes with `0 warnings`.
- **Responsive Design:** Verified across mobile, tablet, and desktop viewports.
- **Accessibility:** Conforms to WCAG 2.2 Level AA color contrast, keyboard navigability, and semantic markup.

