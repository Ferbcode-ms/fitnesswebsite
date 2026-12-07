"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { AdminCard } from "@/components/admin/AdminCard";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { saveClassAction, deleteClassAction } from "@/lib/cms/actions";
import {
  Plus,
  Edit2,
  Trash2,
  CheckCircle,
  AlertCircle,
  X,
  Eye,
} from "lucide-react";

interface HomeProgramCard {
  id: string;
  title: string;
  subtitle: string;
  badge?: string | null;
  description: string;
  specs: string[];
  image_url: string;
  cta_text: string;
  cta_link: string;
  order_index: number;
  status: "draft" | "published";
}

export default function AdminHomeProgramsManager() {
  const [items, setItems] = useState<HomeProgramCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingItem, setEditingItem] = useState<HomeProgramCard | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [specsText, setSpecsText] = useState("");
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const loadPrograms = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/classes");
      if (res.ok) {
        const data = await res.json();
        setItems(data.classes || []);
      }
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPrograms();
  }, []);

  const openCreateModal = () => {
    const base = {
      title: "",
      subtitle: "DOHA 1-ON-1 IN-HOME TRAINING",
      description: "",
      specs: ["60-Minute Private Session", "Equipment Brought to Your Home"],
      image_url: "/images/card-foundations.jpg",
      cta_text: "BOOK SESSION",
      cta_link: "/appointments",
      order_index: items.length + 1,
      status: "published" as const,
    };
    setEditingItem({ id: "", ...base });
    setSpecsText(base.specs.join("\n"));
    setIsModalOpen(true);
    setStatusMsg(null);
  };

  const openEditModal = (item: HomeProgramCard) => {
    setEditingItem(item);
    setSpecsText((item.specs || []).join("\n"));
    setIsModalOpen(true);
    setStatusMsg(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;

    setSaving(true);
    setStatusMsg(null);

    const parsedSpecs = specsText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    const res = await saveClassAction({
      ...(editingItem.id ? { id: editingItem.id } : {}),
      title: editingItem.title,
      subtitle: editingItem.subtitle,
      badge: editingItem.badge || null,
      description: editingItem.description,
      specs: parsedSpecs,
      image_url: editingItem.image_url,
      cta_text: editingItem.cta_text || "BOOK SESSION",
      cta_link: editingItem.cta_link || "/appointments",
      order_index: Number(editingItem.order_index) || 1,
      status: editingItem.status,
    });

    if (res.success) {
      setStatusMsg({
        type: "success",
        text: "Home program card saved cleanly.",
      });
      setIsModalOpen(false);
      await loadPrograms();
    } else {
      setStatusMsg({ type: "error", text: res.message || "Failed to save program card." });
    }
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this Home folder card?")) return;
    setStatusMsg(null);

    const res = await deleteClassAction(id);
    if (res.success) {
      setItems((prev) => prev.filter((item) => item.id !== id));
      setStatusMsg({ type: "success", text: "Program card deleted." });
    } else {
      setStatusMsg({ type: "error", text: res.message || "Failed to delete card." });
    }
  };

  return (
    <div suppressHydrationWarning className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold tracking-wider text-[var(--color-burgundy)] uppercase">
            HOME PROGRAM FOLDER CARDS
          </h1>
          <p className="text-xs text-gray-500 font-mono mt-0.5">
            Manage the 3 folder-tab program cards (60-Min, 8 Sessions, 6-Week) displayed on your Home page.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-1.5 rounded-lg border border-[#E8DFD8] bg-white px-3.5 py-2 text-xs font-semibold text-[var(--color-burgundy)] hover:bg-gray-50 transition-colors"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>View Home</span>
          </Link>
          <button
            type="button"
            onClick={() => openCreateModal()}
            className="flex items-center gap-1.5 rounded-lg bg-[var(--color-burgundy)] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-sm hover:bg-[var(--color-burgundy)]/90 transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span>Add Card</span>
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
          <p className="text-xs text-gray-500 py-8 text-center">Loading folder cards...</p>
        </AdminCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <AdminCard key={item.id} className="flex flex-col justify-between">
              <div className="space-y-3">
                <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-[#FBF8F5]">
                  {item.image_url && (
                    <Image
                      src={item.image_url}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 350px"
                      className="object-cover"
                    />
                  )}
                  <div className="absolute top-2 right-2">
                    <StatusBadge status={item.status} />
                  </div>
                </div>

                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-gray-500 block">
                    {item.subtitle}
                  </span>
                  <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-[var(--color-burgundy)]">
                    {item.title}
                  </h3>
                </div>

                <p className="text-xs text-gray-600 line-clamp-2">{item.description}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E8DFD8] flex items-center justify-between text-xs">
                <span className="font-mono text-gray-400">Card #{item.order_index}</span>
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
                {editingItem.id ? "Edit Home Folder Card" : "New Home Folder Card"}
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
                    Card Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingItem.title}
                    onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                    className="w-full rounded-lg border border-[#E8DFD8] p-2.5"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[var(--color-burgundy)] mb-1">
                    Eyebrow Subtitle *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingItem.subtitle}
                    onChange={(e) => setEditingItem({ ...editingItem, subtitle: e.target.value })}
                    className="w-full rounded-lg border border-[#E8DFD8] p-2.5"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[var(--color-burgundy)] mb-1">
                  Summary Description *
                </label>
                <textarea
                  rows={2}
                  required
                  value={editingItem.description}
                  onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                  className="w-full rounded-lg border border-[#E8DFD8] p-2.5"
                />
              </div>

              <div>
                <label className="block font-semibold text-[var(--color-burgundy)] mb-1">
                  Card Bullet Points (one per line)
                </label>
                <textarea
                  rows={4}
                  value={specsText}
                  onChange={(e) => setSpecsText(e.target.value)}
                  className="w-full rounded-lg border border-[#E8DFD8] p-2.5 font-mono"
                />
              </div>

              <ImageUploader
                label="Square Card Photo"
                value={editingItem.image_url}
                onChange={(url) => setEditingItem({ ...editingItem, image_url: url })}
                helperText="Square photo (e.g. /images/card-foundations.jpg or Cloudinary upload)"
              />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-[var(--color-burgundy)] mb-1">
                    CTA Button Label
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
                    CTA Link
                  </label>
                  <input
                    type="text"
                    value={editingItem.cta_link}
                    onChange={(e) => setEditingItem({ ...editingItem, cta_link: e.target.value })}
                    className="w-full rounded-lg border border-[#E8DFD8] p-2.5"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[var(--color-burgundy)] mb-1">
                    Order &amp; Status
                  </label>
                  <div className="flex gap-1.5">
                    <input
                      type="number"
                      value={editingItem.order_index}
                      onChange={(e) =>
                        setEditingItem({
                          ...editingItem,
                          order_index: parseInt(e.target.value, 10) || 1,
                        })
                      }
                      className="w-14 rounded-lg border border-[#E8DFD8] p-2.5"
                    />
                    <select
                      value={editingItem.status}
                      onChange={(e) =>
                        setEditingItem({
                          ...editingItem,
                          status: e.target.value as "draft" | "published",
                        })
                      }
                      className="flex-1 rounded-lg border border-[#E8DFD8] p-2 bg-white"
                    >
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                    </select>
                  </div>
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
                  {saving ? "Saving..." : "Save Card"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
