"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { EditorialHeading } from "@/components/ui/EditorialHeading";

interface BookingFormData {
  fullName: string;
  email: string;
  phone: string;
  selectedPackage: string;
  fitnessGoals: string;
  serviceLocation: string;
  preferredDays: string;
  preferredTime: string;
  additionalInfo: string;
}

interface ApiResponse {
  success: boolean;
  message: string;
  whatsappUrl?: string;
  adminPhone?: string;
  errors?: Record<string, string>;
  details?: Partial<BookingFormData>;
}

const PACKAGE_OPTIONS = [
  { id: "initial-consultation", label: "Initial Assessment & Consultation" },
  { id: "single-session", label: "Single Session (60 Min)" },
  { id: "8-sessions", label: "8 Sessions Package" },
  { id: "12-sessions", label: "12 Sessions Package" },
  { id: "ifbb-posing", label: "IFBB Elite Pro Posing" },
];

const GOAL_OPTIONS = [
  "Strength Training & Muscle Sculpting",
  "Fat Loss & Body Recomposition",
  "IFBB Pro & Bikini Competition Posing",
  "Posture, Core Stability & Mobility",
  "Prenatal / Postpartum Conditioning",
  "General Health & Energy Overhaul",
];

const TIME_OPTIONS = [
  "Morning (6:00 AM – 10:00 AM)",
  "Midday (10:00 AM – 2:00 PM)",
  "Afternoon (2:00 PM – 6:00 PM)",
  "Evening (6:00 PM – 8:00 PM)",
  "Flexible / Any Available Time",
];

const inputClass =
  "w-full border-0 border-b border-[var(--color-burgundy)]/20 bg-transparent px-0 py-2.5 text-[15px] text-[var(--color-espresso)] placeholder:text-[var(--color-burgundy)]/35 outline-none transition-colors focus:border-[var(--color-burgundy)] rounded-none";

const labelClass =
  "font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[var(--color-burgundy)]/70 block";

function AppointmentFormContent() {
  const searchParams = useSearchParams();

  const [formData, setFormData] = useState<BookingFormData>({
    fullName: "",
    email: "",
    phone: "",
    selectedPackage: PACKAGE_OPTIONS[0].label,
    fitnessGoals: GOAL_OPTIONS[0],
    serviceLocation: "",
    preferredDays: "Sunday, Tuesday, Thursday",
    preferredTime: TIME_OPTIONS[0],
    additionalInfo: "",
  });

  const [termsAgreed, setTermsAgreed] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [responseDetails, setResponseDetails] = useState<ApiResponse | null>(null);

  useEffect(() => {
    const pkgParam = searchParams.get("package");
    if (pkgParam) {
      const matched = PACKAGE_OPTIONS.find(
        (p) =>
          p.id.toLowerCase() === pkgParam.toLowerCase() ||
          p.label.toLowerCase().includes(pkgParam.toLowerCase())
      );
      if (matched) {
        setFormData((prev) => ({ ...prev, selectedPackage: matched.label }));
      }
    }
  }, [searchParams]);

  const validate = (): boolean => {
    const errors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      errors.fullName = "Please enter your full name.";
    }

    if (!formData.email.trim()) {
      errors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }

    if (!formData.phone.trim()) {
      errors.phone = "Phone or WhatsApp number is required.";
    }

    if (!formData.serviceLocation.trim()) {
      errors.serviceLocation = "Please specify your area or neighborhood in Doha.";
    }

    if (!termsAgreed) {
      errors.terms = "Please agree to the Terms of Service and Privacy Policy.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      setStatus("error");
      return;
    }

    setStatus("submitting");
    setResponseDetails(null);

    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          termsAgreed,
        }),
      });

      const data: ApiResponse = await res.json();

      if (!res.ok || !data.success) {
        setStatus("error");
        if (data.errors) {
          setFieldErrors(data.errors);
        }
        setResponseDetails(data);
        return;
      }

      setStatus("success");
      setResponseDetails(data);

      if (data.whatsappUrl) {
        try {
          window.open(data.whatsappUrl, "_blank", "noopener,noreferrer");
        } catch {
          // Fallback button shown below if popup is blocked
        }
      }
    } catch {
      setStatus("error");
      setResponseDetails({
        success: false,
        message: "Failed to connect to the scheduling service. Please try again.",
      });
    }
  };

  if (status === "success" && responseDetails) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-[var(--radius-card-lg)] bg-white p-8 sm:p-12 text-left text-[var(--color-burgundy)] max-w-2xl mx-auto"
      >
        <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-emerald-700 font-bold block">
          Confirmed &bull; Request Logged
        </span>
        <EditorialHeading as="h2" size="h3" className="mt-2 text-[var(--color-burgundy)]">
          ENQUIRY <em>Received.</em>
        </EditorialHeading>

        <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-burgundy)]/85">
          Thank you, <strong>{formData.fullName}</strong>. Coach Judy Yamout will review your home location and preferred schedule and reach out directly.
        </p>

        <div className="mt-8 border-t border-[var(--color-burgundy)]/10 pt-6 space-y-3 text-[14px]">
          <div className="flex justify-between gap-4">
            <span className="text-[var(--color-burgundy)]/60">Package</span>
            <span className="font-medium text-right">{formData.selectedPackage}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-[var(--color-burgundy)]/60">Doha Location</span>
            <span className="font-medium text-right">{formData.serviceLocation}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-[var(--color-burgundy)]/60">Goal</span>
            <span className="font-medium text-right">{formData.fitnessGoals}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-[var(--color-burgundy)]/60">Schedule</span>
            <span className="font-medium text-right">
              {formData.preferredDays} ({formData.preferredTime.split(" ")[0]})
            </span>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          {responseDetails.whatsappUrl && (
            <Button
              href={responseDetails.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="lg"
              className="font-[family-name:var(--font-display)] tracking-[var(--tracking-display)]"
            >
              Open WhatsApp With Coach
            </Button>
          )}
          <Button
            type="button"
            variant="secondary"
            size="lg"
            onClick={() => {
              setStatus("idle");
              setResponseDetails(null);
            }}
            className="font-[family-name:var(--font-display)] tracking-[var(--tracking-display)]"
          >
            Submit Another Request
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[var(--radius-card-lg)] bg-white p-7 sm:p-10 md:p-12 text-left text-[var(--color-burgundy)] max-w-2xl mx-auto">
      <div className="mb-8">
        <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[var(--color-burgundy)]/65 block">
          Private 1-on-1 At Your Home
        </span>
        <h2 className="mt-2 font-[family-name:var(--font-display)] text-[26px] sm:text-[30px] uppercase tracking-[var(--tracking-display)] text-[var(--color-burgundy)] leading-tight">
          Consultation Request
        </h2>
      </div>

      {status === "error" && responseDetails?.message && (
        <div
          role="alert"
          className="mb-6 rounded-[10px] bg-red-50 px-4 py-3 text-[13px] text-red-700"
        >
          {responseDetails.message}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-8">
        {/* Row 1: Name & Phone */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
          <div>
            <label htmlFor="booking-name" className={labelClass}>
              Full Name *
            </label>
            <input
              id="booking-name"
              name="fullName"
              type="text"
              required
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Sarah Al-Kuwari"
              className={`${inputClass} ${fieldErrors.fullName ? "border-red-500" : ""}`}
            />
            {fieldErrors.fullName && (
              <span className="mt-1 block text-[11px] text-red-600">{fieldErrors.fullName}</span>
            )}
          </div>

          <div>
            <label htmlFor="booking-phone" className={labelClass}>
              Phone / WhatsApp *
            </label>
            <input
              id="booking-phone"
              name="phone"
              type="tel"
              required
              value={formData.phone}
              onChange={handleChange}
              placeholder="+974 5555 1234"
              className={`${inputClass} ${fieldErrors.phone ? "border-red-500" : ""}`}
            />
            {fieldErrors.phone && (
              <span className="mt-1 block text-[11px] text-red-600">{fieldErrors.phone}</span>
            )}
          </div>
        </div>

        {/* Row 2: Email & Service Location */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
          <div>
            <label htmlFor="booking-email" className={labelClass}>
              Email Address *
            </label>
            <input
              id="booking-email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="sarah@example.com"
              className={`${inputClass} ${fieldErrors.email ? "border-red-500" : ""}`}
            />
            {fieldErrors.email && (
              <span className="mt-1 block text-[11px] text-red-600">{fieldErrors.email}</span>
            )}
          </div>

          <div>
            <label htmlFor="booking-location" className={labelClass}>
              Location / Area in Doha *
            </label>
            <input
              id="booking-location"
              name="serviceLocation"
              type="text"
              required
              value={formData.serviceLocation}
              onChange={handleChange}
              placeholder="The Pearl, West Bay, Lusail..."
              className={`${inputClass} ${fieldErrors.serviceLocation ? "border-red-500" : ""}`}
            />
            {fieldErrors.serviceLocation && (
              <span className="mt-1 block text-[11px] text-red-600">
                {fieldErrors.serviceLocation}
              </span>
            )}
          </div>
        </div>

        {/* Row 3: Package & Fitness Goal */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
          <div>
            <label htmlFor="booking-package" className={labelClass}>
              Training Package *
            </label>
            <select
              id="booking-package"
              name="selectedPackage"
              value={formData.selectedPackage}
              onChange={handleChange}
              className={inputClass}
            >
              {PACKAGE_OPTIONS.map((pkg) => (
                <option key={pkg.id} value={pkg.label}>
                  {pkg.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="booking-goals" className={labelClass}>
              Primary Fitness Goal
            </label>
            <select
              id="booking-goals"
              name="fitnessGoals"
              value={formData.fitnessGoals}
              onChange={handleChange}
              className={inputClass}
            >
              {GOAL_OPTIONS.map((goal) => (
                <option key={goal} value={goal}>
                  {goal}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Row 4: Preferred Days & Time */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
          <div>
            <label htmlFor="booking-days" className={labelClass}>
              Preferred Training Days
            </label>
            <input
              id="booking-days"
              name="preferredDays"
              type="text"
              value={formData.preferredDays}
              onChange={handleChange}
              placeholder="Sun, Tue, Thu"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="booking-time" className={labelClass}>
              Preferred Time
            </label>
            <select
              id="booking-time"
              name="preferredTime"
              value={formData.preferredTime}
              onChange={handleChange}
              className={inputClass}
            >
              {TIME_OPTIONS.map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Row 5: Additional Notes */}
        <div>
          <label htmlFor="booking-notes" className={labelClass}>
            Additional Information (Optional)
          </label>
          <textarea
            id="booking-notes"
            name="additionalInfo"
            rows={2}
            value={formData.additionalInfo}
            onChange={handleChange}
            placeholder="Injuries, current routine, or home equipment available..."
            className={`${inputClass} resize-none`}
          />
        </div>

        {/* Consent */}
        <div className="pt-2">
          <label className="flex items-start gap-3 text-[12px] leading-relaxed text-[var(--color-burgundy)]/80 cursor-pointer">
            <input
              id="appt-terms"
              type="checkbox"
              checked={termsAgreed}
              onChange={(e) => {
                setTermsAgreed(e.target.checked);
                if (fieldErrors.terms) {
                  setFieldErrors((prev) => {
                    const next = { ...prev };
                    delete next.terms;
                    return next;
                  });
                }
              }}
              className="mt-0.5 h-4 w-4 accent-[var(--color-burgundy)] cursor-pointer shrink-0"
              required
            />
            <span>
              I agree to the{" "}
              <Link href="/terms" target="_blank" className="underline text-[var(--color-burgundy)]">
                Terms
              </Link>
              ,{" "}
              <Link href="/privacy" target="_blank" className="underline text-[var(--color-burgundy)]">
                Privacy Policy
              </Link>
              , and{" "}
              <Link
                href="/fitness-disclaimer"
                target="_blank"
                className="underline text-[var(--color-burgundy)]"
              >
                Fitness Disclaimer
              </Link>
              .
            </span>
          </label>
          {fieldErrors.terms && (
            <span className="mt-1.5 block text-[11px] text-red-600 pl-7">{fieldErrors.terms}</span>
          )}
        </div>

        {/* Submit */}
        <div className="pt-2">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={status === "submitting"}
            className="w-full font-[family-name:var(--font-display)] text-[16px] tracking-[var(--tracking-display)]"
          >
            {status === "submitting" ? "Sending Enquiry..." : "Book Consultation"}
          </Button>
        </div>
      </form>
    </div>
  );
}

export function AppointmentRequestForm() {
  return (
    <Suspense
      fallback={
        <div className="rounded-[var(--radius-card-lg)] bg-white p-12 max-w-2xl mx-auto text-center font-[family-name:var(--font-mono)] text-[12px] uppercase tracking-wider text-[var(--color-burgundy)]/60">
          Loading form...
        </div>
      }
    >
      <AppointmentFormContent />
    </Suspense>
  );
}
