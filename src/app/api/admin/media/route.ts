import { NextResponse } from "next/server";
import { isSupabaseConfigured, requireAdmin } from "@/lib/supabase/server";

const DEFAULT_PAGE_SIZE = 12;
const MAX_PAGE_SIZE = 48;

export async function GET(request: Request) {
  try {
    if (!isSupabaseConfigured()) {
      return NextResponse.json({
        assets: [],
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
        .from("media_assets")
        .select(
          "id, public_id, secure_url, resource_type, width, height, format, alt_text, created_at",
          { count: "exact" }
        )
        .order("created_at", { ascending: false });

      if (search) {
        query = query.or(`public_id.ilike.%${search}%,alt_text.ilike.%${search}%`);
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

    if (page > totalPages && total > 0) {
      page = totalPages;
      const clampedFrom = (page - 1) * pageSize;
      const clampedRes = await buildQuery().range(clampedFrom, clampedFrom + pageSize - 1);
      if (clampedRes.error) throw clampedRes.error;
      rows = clampedRes.data || [];
    }

    return NextResponse.json({
      assets: rows,
      total,
      page,
      pageSize,
      totalPages,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to fetch media assets";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
