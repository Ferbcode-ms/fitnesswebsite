"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { AdminCard } from "@/components/admin/AdminCard";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { saveServiceAction, deleteServiceAction } from "@/lib/cms/actions";
import {
  Plus,
  Edit2,
  Trash2,
  CheckCircle,
  AlertCircle,
  X,
  Eye,
} from "lucide-react";

interface PackageItem {
  id: string;
  title: string;
  service_type: "online" | "in_person" | "hybrid";
  badge?: string | null;
  summary: string;
  features: string[];
  pricing_tier?: string | null;
  cta_text: string;
  cta_link: string;
  order_index: number;
  status: "draft" | "published";
}

const PACKAGE_PRESETS: Array<Omit<PackageItem, "id">> = [
  {
    title: "Single Session",
    service_type: "in_person",
    badge: "60 Minutes per Session",
    summary:
      "Ideal for an initial assessment, movement screen, or flexible occasional training in your private home.",
    features: [
      "Coach travels directly to your home in Doha",
      "Full movement & posture assessment",
      "All resistance equipment provided",
      "Hands-on technique & biomechanics coaching",
      "Post-session workout & mobility recommendations",
    ],
    pricing_tier: "[QAR ___ / Session]",
    cta_text: "Book Single Session",
    cta_link: "/appointments?package=single-session",
    order_index: 1,
    status: "published",
  },
  {
    title: "8 Sessions Package",
    service_type: "in_person",
    badge: "60 Minutes per Session",
    summary:
      "Designed to establish consistent strength foundations, correct movement imbalances, and initiate noticeable body recomposition.",
    features: [
      "8 in-home 1-on-1 training sessions in Doha",
      "Comprehensive goal roadmap & body measurements",
      "Custom workout splits adapted to your schedule",
      "Equipment brought to your doorstep every session",
      "Priority recurring weekly time slot reservation",
    ],
    pricing_tier: "[QAR ___]",
    cta_text: "Select 8 Sessions Package",
    cta_link: "/appointments?package=8-sessions",
    order_index: 2,
    status: "published",
  },
  {
    title: "12 Sessions Package",
    service_type: "in_person",
    badge: "60 Minutes per Session",
    summary:
      "Our premier body recomposition and competition posing package. Dedicated to serious physical sculpting, strength peaking, and postural excellence.",
    features: [
      "12 in-home 1-on-1 training sessions in Doha",
      "Full progressive overload periodization plan",
      "Includes IFBB Elite Pro competition posing (if requested)",
      "Weekly body composition & measurement tracking",
      "All specialized training equipment provided",
      "Guaranteed premium morning or evening time slot",
      "Flexible rescheduling policy (24 hours notice)",
    ],
    pricing_tier: "[QAR ___]",
    cta_text: "Select 12 Sessions Package",
    cta_link: "/appointments?package=12-sessions",
    order_index: 3,
    status: "published",
  },
];

function isLegacyService(item: PackageItem): boolean {
  return (
    item.service_type !== "in_person" ||
    /studio|online|remote|hybrid/i.test(
      `${item.title} ${item.badge ?? ""} ${item.pricing_tier ?? ""}`
    )
  );
}

export default function AdminPackagesManager() {
  const [items, setItems] = useState<PackageItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingItem, setEditingItem] = useState<PackageItem | null>(null);
  const [featuresText, setFeaturesText] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const loadServices = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/services");
      if (res.ok) {
        const data = await res.json();
        setItems(data.services || []);
      }
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadServices();
  }, []);

  const activePackages = items.filter((item) => !isLegacyService(item));

  const openCreateModal = (preset?: Omit<PackageItem, "id">) => {
    const base = preset || {
      title: "",
      service_type: "in_person" as const,
      badge: "60 Minutes per Session",
      summary: "",
      features: [
        "1-on-1 in-home personal training in Doha",
        "All equipment brought to your home",
      ],
      pricing_tier: "QAR ",
      cta_text: "Select Package",
      cta_link: "/appointments",
      order_index: activePackages.length + 1,
      status: "published" as const,
    };

    setEditingItem({ id: "", ...base });
    setFeaturesText(base.features.join("\n"));
    setIsModalOpen(true);
    setStatusMsg(null);
  };

  const openEditModal = (item: PackageItem) => {
    setEditingItem({ ...item, service_type: "in_person" });
    setFeaturesText((item.features || []).join("\n"));
    setIsModalOpen(true);
    setStatusMsg(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;

    setSaving(true);
    setStatusMsg(null);

    const parsedFeatures = featuresText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    const payload = {
      ...(editingItem.id ? { id: editingItem.id } : {}),
      title: editingItem.title,
      service_type: "in_person" as const,
      badge: editingItem.badge || null,
      summary: editingItem.summary,
      features: parsedFeatures,
      pricing_tier: editingItem.pricing_tier || null,
      cta_text: editingItem.cta_text || "Select Package",
      cta_link: editingItem.cta_link || "/appointments",
      order_index: Number(editingItem.order_index) || 1,
      status: editingItem.status,
    };

    const res = await saveServiceAction(payload);
    if (res.success) {
      setStatusMsg({
        type: "success",
        text: "Package saved and live /pricing page updated.",
      });
      setIsModalOpen(false);
      await loadServices();
    } else {
      setStatusMsg({ type: "error", text: res.message || "Failed to save package." });
    }
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this package?")) return;
    setStatusMsg(null);

    const res = await deleteServiceAction(id);
    if (res.success) {
      setItems((prev) => prev.filter((item) => item.id !== id));
      setStatusMsg({ type: "success", text: "Package deleted." });
    } else {
      setStatusMsg({ type: "error", text: res.message || "Failed to delete package." });
    }
  };

  return (
    <div suppressHydrationWarning className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold tracking-wider text-[var(--color-burgundy)] uppercase">
            IN-HOME PACKAGES &amp; PRICING
          </h1>
          <p className="text-xs text-gray-500 font-mono mt-0.5">
            Manage the 1-on-1 Doha in-home training packages displayed live on /pricing.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/pricing"
            target="_blank"
            className="flex items-center gap-1.5 rounded-lg border border-[#E8DFD8] bg-white px-3.5 py-2 text-xs font-semibold text-[var(--color-burgundy)] hover:bg-gray-50 transition-colors"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>View /pricing</span>
          </Link>
          <button
            type="button"
            onClick={() => openCreateModal()}
            className="flex items-center gap-1.5 rounded-lg bg-[var(--color-burgundy)] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-sm hover:bg-[var(--color-burgundy)]/90 transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span>Add Package</span>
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

      {loading ? (
        <AdminCard>
          <p className="text-xs text-gray-500 py-8 text-center">Loading packages from Supabase...</p>
        </AdminCard>
      ) : activePackages.length === 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PACKAGE_PRESETS.map((preset) => (
            <AdminCard key={preset.title} className="flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-gray-500 block">
                      {preset.badge}
                    </span>
                    <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-[var(--color-burgundy)]">
                      {preset.title}
                    </h3>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-mono font-bold uppercase text-emerald-700">
                    Default
                  </span>
                </div>

                <div className="text-base font-bold text-[var(--color-burgundy)]">
                  {preset.pricing_tier}
                </div>

                <ul className="space-y-1 text-[11px] text-gray-600 pt-1">
                  {preset.features.slice(0, 5).map((feat, i) => (
                    <li key={i}>✓ {feat}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 pt-3 border-t border-[#E8DFD8] flex justify-end">
                <button
                  type="button"
                  onClick={() => openCreateModal(preset)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-burgundy)]/30 bg-[#FBF8F5] px-3 py-1.5 text-xs font-semibold text-[var(--color-burgundy)] hover:bg-[var(--color-cream)]"
                >
                  <Edit2 className="h-3.5 w-3.5" /> Edit Package
                </button>
              </div>
            </AdminCard>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activePackages.map((item) => (
            <AdminCard key={item.id} className="flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-gray-500 block">
                      {item.badge || "60 Minutes per Session"}
                    </span>
                    <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-[var(--color-burgundy)]">
                      {item.title}
                    </h3>
                  </div>
                  <StatusBadge status={item.status} />
                </div>

                <div className="text-base font-bold text-[var(--color-burgundy)]">
                  {item.pricing_tier || "[QAR ___]"}
                </div>

                <p className="text-xs text-gray-600 line-clamp-2">{item.summary}</p>

                {item.features?.length > 0 && (
                  <ul className="space-y-1 text-[11px] text-gray-600 pt-1">
                    {item.features.slice(0, 5).map((feat, i) => (
                      <li key={i}>✓ {feat}</li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="mt-5 pt-3 border-t border-[#E8DFD8] flex items-center justify-between text-xs">
                <span className="font-mono text-gray-400">Order #{item.order_index}</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openEditModal(item)}
                    className="inline-flex items-center gap-1 rounded px-2.5 py-1.5 text-[var(--color-burgundy)] hover:bg-[#FBF8F5] font-semibold"
                  >
                    <Edit2 className="h-3.5 w-3.5" /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    className="inline-flex items-center gap-1 rounded px-2.5 py-1.5 text-red-600 hover:bg-red-50 font-semibold"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Delete
                  </button>
                </div>
              </div>
            </AdminCard>
          ))}
        </div>
      )}

      {isModalOpen && editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto">
          <div className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-xl space-y-4 my-8">
            <div className="flex items-center justify-between border-b border-[#E8DFD8] pb-3">
              <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold uppercase text-[var(--color-burgundy)]">
                {editingItem.id ? "Edit In-Home Package" : "Save In-Home Package"}
              </h2>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="rounded p-1 text-gray-500 hover:bg-gray-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[var(--color-burgundy)] mb-1">
                    Package Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingItem.title}
                    onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                    placeholder="e.g. 8 Sessions Package"
                    className="w-full rounded-lg border border-[#E8DFD8] p-2.5"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[var(--color-burgundy)] mb-1">
                    Duration Subtitle
                  </label>
                  <input
                    type="text"
                    value={editingItem.badge || ""}
                    onChange={(e) => setEditingItem({ ...editingItem, badge: e.target.value })}
                    placeholder="60 Minutes per Session"
                    className="w-full rounded-lg border border-[#E8DFD8] p-2.5"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block font-semibold text-[var(--color-burgundy)] mb-1">
                    Price Display (QAR)
                  </label>
                  <input
                    type="text"
                    value={editingItem.pricing_tier || ""}
                    onChange={(e) =>
                      setEditingItem({ ...editingItem, pricing_tier: e.target.value })
                    }
                    placeholder="e.g. QAR 2,400"
                    className="w-full rounded-lg border border-[#E8DFD8] p-2.5"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[var(--color-burgundy)] mb-1">
                    Order
                  </label>
                  <input
                    type="number"
                    value={editingItem.order_index}
                    onChange={(e) =>
                      setEditingItem({
                        ...editingItem,
                        order_index: parseInt(e.target.value, 10) || 1,
                      })
                    }
                    className="w-full rounded-lg border border-[#E8DFD8] p-2.5"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[var(--color-burgundy)] mb-1">
                  Summary *
                </label>
                <textarea
                  rows={2}
                  required
                  value={editingItem.summary}
                  onChange={(e) => setEditingItem({ ...editingItem, summary: e.target.value })}
                  className="w-full rounded-lg border border-[#E8DFD8] p-2.5"
                />
              </div>

              <div>
                <label className="block font-semibold text-[var(--color-burgundy)] mb-1">
                  Included Checklist Items (one per line)
                </label>
                <textarea
                  rows={5}
                  value={featuresText}
                  onChange={(e) => setFeaturesText(e.target.value)}
                  className="w-full rounded-lg border border-[#E8DFD8] p-2.5 font-mono"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[var(--color-burgundy)] mb-1">
                    Button Text
                  </label>
                  <input
                    type="text"
                    value={editingItem.cta_text}
                    onChange={(e) => setEditingItem({ ...editingItem, cta_text: e.target.value })}
                    className="w-full rounded-lg border border-[#E8DFD8] p-2.5"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[var(--color-burgundy)] mb-1">
                    Status
                  </label>
                  <select
                    value={editingItem.status}
                    onChange={(e) =>
                      setEditingItem({
                        ...editingItem,
                        status: e.target.value as "draft" | "published",
                      })
                    }
                    className="w-full rounded-lg border border-[#E8DFD8] p-2.5 bg-white"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#E8DFD8]">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-lg border border-[#E8DFD8] px-4 py-2 font-semibold text-gray-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-[var(--color-burgundy)] px-5 py-2 font-bold text-white hover:bg-[var(--color-burgundy)]/90 disabled:opacity-50"
                >
                  {saving ? "Saving..." : "Save Package"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
