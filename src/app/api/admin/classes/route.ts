import { NextResponse } from "next/server";
import { getClasses } from "@/lib/cms/queries";
import { isSupabaseConfigured, requireAdmin } from "@/lib/supabase/server";

export async function GET() {
  try {
    if (isSupabaseConfigured()) {
      const admin = await requireAdmin();
      if (!admin) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
    }

    const classes = await getClasses(false);
    return NextResponse.json({ classes });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to fetch classes";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
