import { NextResponse } from "next/server";
import { isSupabaseConfigured, requireAdmin } from "@/lib/supabase/server";
import { generateUploadSignature, isCloudinaryConfigured } from "@/lib/cloudinary";

export async function POST(request: Request) {
  try {
    if (!isCloudinaryConfigured()) {
      return NextResponse.json(
        { error: "Cloudinary credentials are not configured in environment variables." },
        { status: 503 }
      );
    }

    if (isSupabaseConfigured()) {
      const admin = await requireAdmin();
      if (!admin) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
    }

    const body = await request.json();
    const rawFolder = typeof body.folder === "string" ? body.folder.trim() : "fitness-cms";
    const folder = /^[a-zA-Z0-9_-]{1,50}$/.test(rawFolder) ? rawFolder : "fitness-cms";
    const timestamp = Math.round(Date.now() / 1000);

    const paramsToSign = {
      timestamp,
      folder,
      ...(typeof body.public_id === "string" && /^[a-zA-Z0-9/_-]{1,120}$/.test(body.public_id)
        ? { public_id: body.public_id }
        : {}),
    };

    const signatureData = generateUploadSignature(paramsToSign);

    return NextResponse.json({
      success: true,
      folder,
      ...signatureData,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to generate signature";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
