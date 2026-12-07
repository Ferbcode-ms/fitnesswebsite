"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { AdminCard } from "@/components/admin/AdminCard";
import { savePageSectionAction } from "@/lib/cms/actions";
import {
  Save,
  Eye,
  CheckCircle,
  AlertCircle,
  Plus,
  Trash2,
} from "lucide-react";

interface BenefitItem {
  eyebrow: string;
  title: string;
  description: string;
}

interface StepItem {
  number: string;
  title: string;
  description: string;
}

interface FaqItemForm {
  id: string;
  question: string;
  answer: string;
}

const DEFAULT_BENEFITS: BenefitItem[] = [
  {
    eyebrow: "01 / Total Privacy",
    title: "In the Comfort of Your Home",
    description:
      "No crowded gym floors, no waiting for equipment, and complete privacy. Train in your own home environment where you feel 100% comfortable, focused, and confident.",
  },
  {
    eyebrow: "02 / Zero Commute",
    title: "Zero Travel or Gym Traffic",
    description:
      "Save hours every week. Coach Judy Yamout travels directly to your villa, apartment, or compound across Doha—fitting workouts seamlessly into your schedule.",
  },
  {
    eyebrow: "03 / 1-on-1 Bespoke",
    title: "100% Tailored to Your Goals",
    description:
      "Every workout, exercise selection, and movement tempo is designed around your individual anatomy, starting fitness baseline, and body recomposition goals.",
  },
  {
    eyebrow: "04 / Elite Standard",
    title: "IFBB Elite Pro Instruction",
    description:
      "Train one-to-one with a competitive IFBB athlete (Fitness Bikini 3rd, Fit Model 2nd). Learn safe biomechanics, posture alignment, and progressive strength from day one.",
  },
];

const DEFAULT_STEPS: StepItem[] = [
  {
    number: "01",
    title: "Initial In-Home Assessment",
    description:
      "We begin with an in-depth consultation in your home—assessing movement mechanics, posture, baseline stamina, and injury history.",
  },
  {
    number: "02",
    title: "Bespoke Progression Plan",
    description:
      "A personalized training roadmap is built around your weekly schedule, whether you train 2, 3, or 4 times per week.",
  },
  {
    number: "03",
    title: "Doorstep Training Delivery",
    description:
      "Judy arrives promptly at your home with specialized equipment. Each 60-minute session is focused entirely on your technique.",
  },
  {
    number: "04",
    title: "Measurement & Accountability",
    description:
      "Consistent progress tracking ensures you steadily build strength, improve alignment, and see lasting body composition changes.",
  },
];

const DEFAULT_GUARANTEES = [
  "Exclusively one-to-one coaching with zero outside distractions",
  "All mobile resistance equipment cleaned, disinfected, and provided",
  "Rigorous technique coaching by an IFBB Elite Pro Athlete",
  "Flexible rescheduling policy with 24 hours advance notice",
].join("\n");

const DEFAULT_FAQS: FaqItemForm[] = [
  {
    id: "faq-1",
    question: "DO I NEED TO OWN GYM EQUIPMENT AT HOME?",
    answer:
      "Not at all. Coach Judy travels with all the necessary training gear—including resistance bands, adjustable weights, sliders, and mobility mats. If you already have a home gym or basic weights, she will seamlessly integrate them into your custom programming.",
  },
  {
    id: "faq-2",
    question: "HOW MUCH SPACE IS NEEDED IN MY HOME?",
    answer:
      "A standard living room area, private terrace, or spare room with enough space to lie down and extend your arms (approx. 2m x 2m) is more than enough for high-yield personal training.",
  },
  {
    id: "faq-3",
    question: "WHICH AREAS IN DOHA DO YOU TRAVEL TO?",
    answer:
      "Judy travels to residential villas, compounds, and apartments across Doha, including The Pearl-Qatar, West Bay, Lusail, Al Waab, Al Sadd, Abu Hamour, and surrounding neighborhoods.",
  },
  {
    id: "faq-4",
    question: "CAN COMPLETE BEGINNERS START WITH IN-HOME PERSONAL TRAINING?",
    answer:
      "Absolutely. In-home training is ideal for beginners because it eliminates gym intimidation. Every movement is taught from foundational mechanics up, ensuring safe, confidence-building progress.",
  },
];

export default function AdminPersonalTrainingEditor() {
  const [heroBadge, setHeroBadge] = useState("Doha, Qatar • 1-on-1 In-Home Personal Training");
  const [heroHeading, setHeroHeading] = useState("ONE-TO-ONE PERSONAL TRAINING AT YOUR HOME.");
  const [heroSubtitle, setHeroSubtitle] = useState(
    "Transform your strength, body composition, and confidence without ever stepping into a crowded gym. Coach Judy Yamout travels directly to your residence with customized equipment and undivided attention."
  );

  const [benefits, setBenefits] = useState<BenefitItem[]>(DEFAULT_BENEFITS);
  const [steps, setSteps] = useState<StepItem[]>(DEFAULT_STEPS);
  const [guaranteesText, setGuaranteesText] = useState(DEFAULT_GUARANTEES);
  const [faqs, setFaqs] = useState<FaqItemForm[]>(DEFAULT_FAQS);

  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    async function loadSection() {
      try {
        const { createClient } = await import("@/lib/supabase/client");
        const supabase = createClient();
        const { data } = await supabase
          .from("page_sections")
          .select("*")
          .eq("page_slug", "personal-training")
          .eq("section_key", "main")
          .maybeSingle();

        if (data) {
          if (data.title) setHeroHeading(data.title);
          if (data.subtitle) setHeroSubtitle(data.subtitle);
          const c = typeof data.content === "string" ? JSON.parse(data.content) : data.content;
          if (c?.heroBadge) setHeroBadge(c.heroBadge);
          if (Array.isArray(c?.benefits) && c.benefits.length > 0) setBenefits(c.benefits);
          if (Array.isArray(c?.steps) && c.steps.length > 0) setSteps(c.steps);
          if (Array.isArray(c?.guarantees) && c.guarantees.length > 0) {
            setGuaranteesText(c.guarantees.join("\n"));
          }
          if (Array.isArray(c?.faqs) && c.faqs.length > 0) setFaqs(c.faqs);
        }
      } catch (err) {
        console.error("Failed to load personal-training sections:", err);
      }
    }
    loadSection();
  }, []);

  const handleSave = async (status: "draft" | "published") => {
    setSaving(true);
    setStatusMsg(null);

    try {
      const guarantees = guaranteesText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean);

      const res = await savePageSectionAction(
        "personal-training",
        "main",
        heroHeading,
        heroSubtitle,
        {
          heroBadge,
          benefits,
          steps,
          guarantees,
          faqs,
        },
        null,
        true,
        status
      );

      if (res.success) {
        setStatusMsg({
          type: "success",
          text:
            status === "published"
              ? "Personal Training page published to /personal-training."
              : "Saved as draft.",
        });
      } else {
        setStatusMsg({ type: "error", text: res.message || "Failed to save changes." });
      }
    } catch {
      setStatusMsg({ type: "error", text: "An unexpected error occurred." });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div suppressHydrationWarning className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold tracking-wider text-[var(--color-burgundy)] uppercase">
            PERSONAL TRAINING PAGE
          </h1>
          <p className="text-xs text-gray-500 font-mono mt-0.5">
            Edit hero copy, 4 in-home benefits, 4 coaching steps, guarantees, and FAQs for /personal-training.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/personal-training"
            target="_blank"
            className="flex items-center gap-1.5 rounded-lg border border-[#E8DFD8] bg-white px-3.5 py-2 text-xs font-semibold text-[var(--color-burgundy)] hover:bg-gray-50 transition-colors"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>View Live Page</span>
          </Link>
          <button
            type="button"
            onClick={() => handleSave("published")}
            disabled={saving}
            className="flex items-center gap-1.5 rounded-lg bg-[var(--color-burgundy)] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-sm hover:bg-[var(--color-burgundy)]/90 disabled:opacity-50 transition-colors"
          >
            <Save className="h-4 w-4" />
            <span>{saving ? "Saving..." : "Publish Live"}</span>
          </button>
        </div>
      </div>

      {statusMsg && (
        <div
          className={`flex items-center gap-2 rounded-lg p-3 text-xs ${
            statusMsg.type === "success"
              ? "border border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border border-red-200 bg-red-50 text-red-800"
          }`}
        >
          {statusMsg.type === "success" ? (
            <CheckCircle className="h-4 w-4 shrink-0 text-emerald-600" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
          )}
          <span>{statusMsg.text}</span>
        </div>
      )}

      {/* Hero Section */}
      <AdminCard title="Hero Copy" description="Top Deep Burgundy banner on /personal-training">
        <div className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold uppercase tracking-wider text-[var(--color-burgundy)] mb-1">
              Location Badge
            </label>
            <input
              type="text"
              value={heroBadge}
              onChange={(e) => setHeroBadge(e.target.value)}
              className="w-full rounded-lg border border-[#E8DFD8] p-2.5 text-xs focus:border-[var(--color-burgundy)] focus:outline-none"
            />
          </div>
          <div>
            <label className="block font-semibold uppercase tracking-wider text-[var(--color-burgundy)] mb-1">
              Main Headline
            </label>
            <input
              type="text"
              value={heroHeading}
              onChange={(e) => setHeroHeading(e.target.value)}
              className="w-full rounded-lg border border-[#E8DFD8] p-2.5 text-xs font-semibold focus:border-[var(--color-burgundy)] focus:outline-none"
            />
          </div>
          <div>
            <label className="block font-semibold uppercase tracking-wider text-[var(--color-burgundy)] mb-1">
              Hero Description
            </label>
            <textarea
              rows={3}
              value={heroSubtitle}
              onChange={(e) => setHeroSubtitle(e.target.value)}
              className="w-full rounded-lg border border-[#E8DFD8] p-2.5 text-xs focus:border-[var(--color-burgundy)] focus:outline-none"
            />
          </div>
        </div>
      </AdminCard>

      {/* 4 Benefits Cards */}
      <AdminCard title="4 Core Benefits Cards" description="2x2 cards shown on Dusty Blush section">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {benefits.map((b, idx) => (
            <div key={idx} className="rounded-lg border border-[#E8DFD8] bg-[#FBF8F5] p-4 space-y-2.5">
              <input
                type="text"
                value={b.eyebrow}
                onChange={(e) =>
                  setBenefits(benefits.map((item, i) => (i === idx ? { ...item, eyebrow: e.target.value } : item)))
                }
                placeholder="Eyebrow (e.g. 01 / Total Privacy)"
                className="w-full rounded border border-[#E8DFD8] bg-white p-2 text-xs font-mono"
              />
              <input
                type="text"
                value={b.title}
                onChange={(e) =>
                  setBenefits(benefits.map((item, i) => (i === idx ? { ...item, title: e.target.value } : item)))
                }
                placeholder="Benefit title"
                className="w-full rounded border border-[#E8DFD8] bg-white p-2 text-xs font-bold"
              />
              <textarea
                rows={3}
                value={b.description}
                onChange={(e) =>
                  setBenefits(benefits.map((item, i) => (i === idx ? { ...item, description: e.target.value } : item)))
                }
                placeholder="Benefit description"
                className="w-full rounded border border-[#E8DFD8] bg-white p-2 text-xs"
              />
            </div>
          ))}
        </div>
      </AdminCard>

      {/* 4 Steps & Guarantees */}
      <AdminCard title="How Your Training Unfolds (Steps & Guarantees)">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs mb-5">
          {steps.map((s, idx) => (
            <div key={idx} className="rounded-lg border border-[#E8DFD8] bg-[#FBF8F5] p-4 space-y-2.5">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={s.number}
                  onChange={(e) =>
                    setSteps(steps.map((item, i) => (i === idx ? { ...item, number: e.target.value } : item)))
                  }
                  className="w-16 rounded border border-[#E8DFD8] bg-white p-2 text-xs font-bold text-center"
                />
                <input
                  type="text"
                  value={s.title}
                  onChange={(e) =>
                    setSteps(steps.map((item, i) => (i === idx ? { ...item, title: e.target.value } : item)))
                  }
                  className="flex-1 rounded border border-[#E8DFD8] bg-white p-2 text-xs font-bold"
                />
              </div>
              <textarea
                rows={2}
                value={s.description}
                onChange={(e) =>
                  setSteps(steps.map((item, i) => (i === idx ? { ...item, description: e.target.value } : item)))
                }
                className="w-full rounded border border-[#E8DFD8] bg-white p-2 text-xs"
              />
            </div>
          ))}
        </div>

        <div className="text-xs">
          <label className="block font-semibold uppercase tracking-wider text-[var(--color-burgundy)] mb-1">
            Service Guarantee Bullet Points (one per line)
          </label>
          <textarea
            rows={4}
            value={guaranteesText}
            onChange={(e) => setGuaranteesText(e.target.value)}
            className="w-full rounded-lg border border-[#E8DFD8] p-2.5 text-xs font-mono focus:border-[var(--color-burgundy)] focus:outline-none"
          />
        </div>
      </AdminCard>

      {/* FAQs */}
      <AdminCard
        title="In-Home FAQs"
        description="Questions shown in the bottom accordion on /personal-training"
      >
        <div className="space-y-4 text-xs">
          {faqs.map((faq, idx) => (
            <div key={faq.id} className="rounded-lg border border-[#E8DFD8] bg-[#FBF8F5] p-4 space-y-2">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={faq.question}
                  onChange={(e) =>
                    setFaqs(faqs.map((f, i) => (i === idx ? { ...f, question: e.target.value } : f)))
                  }
                  placeholder="Question"
                  className="flex-1 rounded border border-[#E8DFD8] bg-white p-2 text-xs font-semibold"
                />
                <button
                  type="button"
                  onClick={() => setFaqs(faqs.filter((_, i) => i !== idx))}
                  className="rounded p-2 text-red-500 hover:bg-red-50"
                  aria-label="Remove FAQ"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <textarea
                rows={2}
                value={faq.answer}
                onChange={(e) =>
                  setFaqs(faqs.map((f, i) => (i === idx ? { ...f, answer: e.target.value } : f)))
                }
                placeholder="Answer"
                className="w-full rounded border border-[#E8DFD8] bg-white p-2 text-xs"
              />
            </div>
          ))}

          <button
            type="button"
            onClick={() =>
              setFaqs([
                ...faqs,
                { id: `faq-${Date.now()}`, question: "NEW QUESTION?", answer: "" },
              ])
            }
            className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-[var(--color-burgundy)]/40 px-3.5 py-2 text-xs font-semibold text-[var(--color-burgundy)] hover:bg-[#FBF8F5]"
          >
            <Plus className="h-3.5 w-3.5" /> Add FAQ Item
          </button>
        </div>
      </AdminCard>
    </div>
  );
}
