import { NextResponse } from "next/server";
import { isSupabaseConfigured, requireAdmin } from "@/lib/supabase/server";

const DEFAULT_PAGE_SIZE = 10;
const MAX_PAGE_SIZE = 50;

export async function GET(request: Request) {
  try {
    if (!isSupabaseConfigured()) {
      return NextResponse.json({
        appointments: [],
        total: 0,
        page: 1,
        pageSize: DEFAULT_PAGE_SIZE,
        totalPages: 1,
      });
    }

    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const rawSearch = (searchParams.get("search") || "").trim().slice(0, 100);
    const search = rawSearch.replace(/[,%()]/g, " ").trim();

    const parsedPage = Number.parseInt(searchParams.get("page") || "1", 10);
    const parsedSize = Number.parseInt(searchParams.get("pageSize") || String(DEFAULT_PAGE_SIZE), 10);
    const pageSize =
      Number.isFinite(parsedSize) && parsedSize >= 1
        ? Math.min(parsedSize, MAX_PAGE_SIZE)
        : DEFAULT_PAGE_SIZE;
    let page = Number.isFinite(parsedPage) && parsedPage >= 1 ? parsedPage : 1;

    const buildQuery = () => {
      let query = admin.db
        .from("appointments")
        .select(
          "id, full_name, email, phone, session_type, location_preference, date_preference, time_of_day, notes, status, created_at, updated_at",
          { count: "exact" }
        )
        .order("created_at", { ascending: false });

      if (status && status !== "all") {
        query = query.eq("status", status);
      }

      if (search) {
        query = query.or(
          `full_name.ilike.%${search}%,email.ilike.%${search}%,session_type.ilike.%${search}%,location_preference.ilike.%${search}%,notes.ilike.%${search}%`
        );
      }
      return query;
    };

    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;
    const { data: initialData, count, error } = await buildQuery().range(from, to);

    if (error) throw error;

    let rows = initialData || [];
    const total = count ?? 0;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));

    // Handle out-of-range page numbers gracefully by clamping to last page
    if (page > totalPages && total > 0) {
      page = totalPages;
      const clampedFrom = (page - 1) * pageSize;
      const clampedRes = await buildQuery().range(clampedFrom, clampedFrom + pageSize - 1);
      if (clampedRes.error) throw clampedRes.error;
      rows = clampedRes.data || [];
    }

    return NextResponse.json({
      appointments: rows,
      total,
      page,
      pageSize,
      totalPages,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to fetch appointments";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
