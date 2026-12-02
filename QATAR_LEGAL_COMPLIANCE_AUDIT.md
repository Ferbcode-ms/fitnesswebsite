# Qatar Legal Compliance Audit — Online & In-Person Fitness Coaching

> **STATUS:** DRAFT — PENDING BUSINESS CONFIRMATION AND QUALIFIED STATE OF QATAR LEGAL COUNSEL REVIEW.  
> **DISCLAIMER:** This audit is prepared for operational analysis and digital platform architecture. It does not constitute formal legal advice or create an attorney-client relationship. All findings, recommendations, and draft policies must be reviewed and customized by licensed legal counsel admitted to practice in the State of Qatar prior to commercial deployment.

---

## 1. Executive Summary & Business Profile

This audit evaluates the regulatory, commercial, and data privacy compliance posture of **Judy Yamout / Women's Fitness Coaching**, operating in **Doha, State of Qatar** with a hybrid business model:
- **In-Person Personal Training & Posing Coaching:** 1-on-1 private coaching sessions, IFBB Elite Pro posing guidance, biomechanical assessments, and physical conditioning conducted in Doha, Qatar.
- **Online Fitness Coaching:** Asynchronous digital workout programming, habit coaching, nutrition guidance, and remote check-ins delivered to clients in Qatar, the GCC region, and internationally.
- **Digital Platform & Ingestion:** Appointment scheduling, health history screening (PAR-Q+), enquiry forms, and recurring coaching packages via a Next.js application, Supabase database, and Cloudinary media delivery.

---

## 2. Qatar Regulatory Baseline & Applicable Legislation

```
                             ┌──────────────────────────────────────────────┐
                             │          STATE OF QATAR LEGAL BASELINE       │
                             └──────────────────────┬───────────────────────┘
                                                    │
        ┌───────────────────┬───────────────────────┼───────────────────────┬───────────────────┐
        ▼                   ▼                       ▼                       ▼                   ▼
 ┌──────────────┐    ┌──────────────┐        ┌──────────────┐        ┌──────────────┐    ┌──────────────┐
 │  CIVIL CODE  │    │ DATA PRIVACY │        │   CONSUMER   │        │  E-COMMERCE  │    │  CYBERCRIME  │
 │  Law 22/2004 │    │  Law 13/2016 │        │  PROTECTION  │        │  Decree-Law  │    │  Law 14/2014 │
 │              │    │   (PDPPL)    │        │  Law 8/2008  │        │   16/2010    │    │              │
 ├──────────────┤    ├──────────────┤        ├──────────────┤        ├──────────────┤    ├──────────────┤
 │ Contract &   │    │ Personal &   │        │ Fair trade,  │        │ Electronic   │    │ Digital      │
 │ Tort Rules,  │    │ Health Data  │        │ refunds,     │        │ contracts &  │    │ privacy,     │
 │ Art. 259     │    │ Protections  │        │ transparency,│        │ spam rules   │    │ anti-fraud   │
 │ (Liability)  │    │ (NCSA / CDP) │        │ MOCI rules   │        │ (opt-outs)   │    │ safeguards   │
 └──────────────┘    └──────────────┘        └──────────────┘        └──────────────┘    └──────────────┘
```

---

### 2.1. Civil & Contractual Liability: Qatar Civil Code (Law No. 22 of 2004)

The Civil Code of Qatar governs all contractual relationships and civil liability:

1. **Freedom of Contract & Public Order (Articles 154–170):**
   - Parties are free to contract, provided the terms do not contravene mandatory law, public order, or public morals in the State of Qatar.
2. **Exemption and Limitation of Liability (Article 259):**
   - **Crucial Rule:** Article 259 explicitly states that any agreement exempting or limiting civil liability arising from **fraud (*tadlis*) or gross mistake / gross negligence (*khata' jasim*) is NULL AND VOID**.
   - **Ordinary Negligence & Inherent Risk:** An agreement limiting liability for ordinary negligence or acknowledging the inherent physical risks of strenuous exercise is generally valid, provided the language is clear, unambiguous, and voluntarily agreed upon.
3. **Tortious / Extra-Contractual Liability (Articles 199–218):**
   - Anyone who causes harm to another through a wrongful act is obligated to compensate for the harm. In-person physical training requires explicit informed consent and express assumption of risk to demonstrate that the client freely consented to normal athletic hazards.

---

### 2.2. Personal Data Protection: Qatar Data Protection Law (Law No. 13 of 2016 - PDPPL)

Qatar was the first GCC nation to enact a comprehensive national data privacy statute. Regulated by the National Cyber Security Agency (NCSA) and the Compliance and Data Protection (CDP) department:

1. **Lawful Basis & Explicit Consent (Articles 4 & 5):**
   - Personal data (name, email, phone, photos) may only be processed with the **prior explicit consent** of the individual.
   - Processing must adhere to principles of transparency, fairness, accuracy, and data minimization.
2. **Special Nature (Sensitive) Personal Data (Article 16):**
   - Article 16 strictly regulates data relating to **physical or mental health condition**, religion, children, or criminal records.
   - Collecting health screening questionnaires (e.g. PAR-Q+, injury history, cardiac symptoms) requires **special technical safeguards**, heightened security, and affirmative written/electronic consent.
   - Under PDPPL guidelines, health data must never be disclosed to third-party ad networks or unauthorized data brokers.
3. **Data Subject Rights (Articles 6, 7, 8):**
   - Individuals have the right to access, review, correct, or request the erasure of their personal data, and to withdraw consent at any time.
4. **Direct Marketing & Commercial Communications (Article 22):**
   - Electronic marketing messages require prior consent and a direct, free opt-out mechanism in every message.

---

### 2.3. Consumer Protection: Qatar Law No. 8 of 2008 (MOCI)

Enforced by the Ministry of Commerce and Industry (MOCI) - Consumer Protection Department:

1. **Truth in Advertising & Clear Information (Articles 5 & 7):**
   - All fitness service descriptions, training package features, and pricing must be truthful, clear, and displayed in **Qatari Riyals (QAR)**.
   - Misleading claims regarding guaranteed body transformations or therapeutic medical cures are strictly prohibited.
2. **Service Invoicing & Documentation (Article 11):**
   - Clients must be provided with a clear invoice or digital receipt specifying the date, service details, price in QAR, and terms.
3. **Cancellation & Refund Rights (Articles 13 & 14):**
   - Service providers must clearly disclose cancellation windows, package validity periods, and refund conditions prior to payment.

---

### 2.4. Electronic Commerce: Decree-Law No. 16 of 2010

Regulates online transactions, digital contracting, and commercial websites:
- **Validity of Electronic Contracts (Article 23):** Electronic booking requests and online acceptances of terms/waivers have the same legal force and effect as written signatures.
- **Unsolicited Electronic Messages (Article 49):** Senders of commercial emails or SMS must provide clear sender identity, a valid postal or digital contact address, and an easy opt-out mechanism.

---

### 2.5. Health, Coaching & Non-Medical Scope (MoPH & MSY)

1. **Ministry of Public Health (MoPH) Non-Clinical Scope:**
   - Judy Yamout is an **IFBB Elite Pro Athlete and certified personal fitness coach**, not a medical doctor or licensed physical therapist under the Qatar Council for Healthcare Practitioners (QCHP).
   - Coaching programming is strictly athletic, instructional, and wellness-focused. It must not be marketed as medical nutrition therapy, diagnosis, or clinical rehabilitation.
2. **Emergency Protocol (State of Qatar):**
   - The official emergency medical dispatch service in Qatar is **999** (operated by Hamad Medical Corporation Ambulance Service).
   - All client consent documents must specify **999** for emergency response.

---

## 3. Commercial Architecture & Currency Standards

| Component | Qatar Regulatory Standard | Implementation in Platform |
| :--- | :--- | :--- |
| **Pricing Currency** | Qatari Riyal (QAR) for domestic bookings; USD equivalent for international online clients. | Display in QAR / USD with clear currency indicators. |
| **Business Location** | Doha, State of Qatar. | Specified in footer, contact, and legal documents. |
| **Emergency Dispatch** | Hamad Medical Corporation (Dial **999**). | Updated in Health Consent & Fitness Disclaimer. |
| **Primary Language** | English on website; Arabic translation provided upon legal request per Law No. 8 of 2008. | Clean bilingual foundation. |
| **Dispute Jurisdiction** | Courts of the State of Qatar / QICCA (Doha). | Established in Terms of Service (Section 13). |

