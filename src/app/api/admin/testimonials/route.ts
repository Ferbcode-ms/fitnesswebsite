import { NextResponse } from "next/server";
import { getTestimonials } from "@/lib/cms/queries";
import { isSupabaseConfigured, requireAdmin } from "@/lib/supabase/server";

export async function GET() {
  try {
    if (isSupabaseConfigured()) {
      const admin = await requireAdmin();
      if (!admin) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
    }

    const testimonials = await getTestimonials("all", false);
    return NextResponse.json({ testimonials });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to fetch testimonials";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
