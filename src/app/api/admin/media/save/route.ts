import { NextResponse } from "next/server";
import { isSupabaseConfigured, requireAdmin } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    if (isSupabaseConfigured()) {
      const admin = await requireAdmin();
      if (!admin) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }

      const body = await request.json();
      const publicId = typeof body.public_id === "string" ? body.public_id.trim() : "";
      const secureUrl = typeof body.secure_url === "string" ? body.secure_url.trim() : "";

      if (!publicId || !secureUrl.startsWith("https://res.cloudinary.com/")) {
        return NextResponse.json({ error: "Invalid Cloudinary media metadata." }, { status: 400 });
      }

      const { format, width, height, bytes, alt_text, folder } = body;

      const { data, error } = await admin.db
        .from("media_assets")
        .insert({
          public_id: publicId,
          secure_url: secureUrl,
          format: typeof format === "string" ? format : null,
          width: typeof width === "number" ? width : null,
          height: typeof height === "number" ? height : null,
          bytes: typeof bytes === "number" ? bytes : null,
          alt_text: typeof alt_text === "string" ? alt_text.slice(0, 250) : null,
          folder: typeof folder === "string" ? folder : "fitness-cms",
        })
        .select()
        .single();

      if (error) throw error;
      return NextResponse.json({ success: true, asset: data });
    }

    return NextResponse.json({ success: true, message: "Demo mode: asset logged" });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to save media metadata";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
