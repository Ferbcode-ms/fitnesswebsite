import { NextResponse } from "next/server";
import { getServices } from "@/lib/cms/queries";
import { isSupabaseConfigured, requireAdmin } from "@/lib/supabase/server";

export async function GET() {
  try {
    if (isSupabaseConfigured()) {
      const admin = await requireAdmin();
      if (!admin) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
    }

    const services = await getServices(false);
    return NextResponse.json({ services });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to fetch services";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
