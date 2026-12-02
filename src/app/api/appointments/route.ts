import { NextResponse } from "next/server";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { getSiteSettings } from "@/lib/cms/queries";
import { siteConfig } from "@/config/site";
import { formatPhoneForWhatsApp } from "@/lib/utils";

interface AppointmentRequestBody {
  fullName?: string;
  email?: string;
  phone?: string;
  selectedPackage?: string;
  fitnessGoals?: string;
  serviceLocation?: string;
  preferredDays?: string;
  preferredTime?: string;
  additionalInfo?: string;
  // Legacy / fallback fields
  sessionType?: string;
  locationPreference?: string;
  datePreference?: string;
  timeOfDay?: string;
  notes?: string;
}

const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

export async function POST(request: Request) {
  try {
    const body: AppointmentRequestBody = await request.json();

    const errors: Record<string, string> = {};

    const fullName = (body.fullName || "").trim();
    const email = (body.email || "").trim();
    const phone = (body.phone || "").trim();
    const selectedPackage = body.selectedPackage || body.sessionType || "Initial In-Home Consultation & Assessment";
    const serviceLocation = (body.serviceLocation || body.locationPreference || "").trim();
    const fitnessGoals = (body.fitnessGoals || "").trim();
    const preferredDays = (body.preferredDays || body.datePreference || "").trim();
    const preferredTime = body.preferredTime || body.timeOfDay || "Morning (6:00 AM - 10:00 AM)";
    const additionalInfo = (body.additionalInfo || body.notes || "").trim();

    if (!fullName) {
      errors.fullName = "Please enter your full name.";
    }

    if (!email) {
      errors.email = "Please enter your email address.";
    } else if (!EMAIL_REGEX.test(email)) {
      errors.email = "Please enter a valid email address.";
    }

    if (!phone) {
      errors.phone = "Phone or WhatsApp number is required for booking.";
    }

    if (!serviceLocation) {
      errors.serviceLocation = "Please specify your home location / district in Doha (e.g. The Pearl, West Bay, Lusail).";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          success: false,
          errors,
          message: "Please complete all required fields.",
        },
        { status: 400 }
      );
    }

    // Consolidated structured notes for database and admin dashboard display
    const consolidatedNotes = [
      fitnessGoals ? `Goals: ${fitnessGoals}` : null,
      preferredDays ? `Preferred Days: ${preferredDays}` : null,
      additionalInfo ? `Notes: ${additionalInfo}` : null,
    ]
      .filter(Boolean)
      .join(" | ");

    // Insert into Supabase appointments table
    let appointmentId: string | undefined;
    if (isSupabaseConfigured()) {
      try {
        const supabase = process.env.SUPABASE_SERVICE_ROLE_KEY ? createAdminClient() : await createClient();
        const { data: inserted, error: dbErr } = await supabase
          .from("appointments")
          .insert({
            full_name: fullName,
            email: email,
            phone: phone || null,
            session_type: selectedPackage,
            location_preference: `In-Home: ${serviceLocation}`,
            date_preference: preferredDays || "Flexible",
            time_of_day: preferredTime,
            notes: consolidatedNotes || null,
            status: "new",
          })
          .select("id")
          .single();

        if (dbErr) {
          console.error("Supabase appointment insert error:", dbErr);
        } else if (inserted) {
          appointmentId = inserted.id;
        }
      } catch (dbErr) {
        console.error("Supabase appointment insert error:", dbErr);
      }
    }

    // Resolve Admin WhatsApp Phone Number from CMS settings, env, or default
    let adminPhone = siteConfig.phoneNumber;
    try {
      const settings = await getSiteSettings();
      if (settings?.phone_number) {
        adminPhone = settings.phone_number;
      }
    } catch (settingsErr) {
      console.error("Failed to load site settings for WhatsApp phone:", settingsErr);
    }
    if (process.env.ADMIN_WHATSAPP_NUMBER) {
      adminPhone = process.env.ADMIN_WHATSAPP_NUMBER;
    }

    // Compose formatted WhatsApp message for Judy Yamout
    const messageLines = [
      `*NEW 1-ON-1 IN-HOME TRAINING ENQUIRY*`,
      `----------------------------------------`,
      `*Client Name:* ${fullName}`,
      `*Phone / WhatsApp:* ${phone}`,
      `*Email:* ${email}`,
      `*Selected Package:* ${selectedPackage}`,
      `*Home Location (Doha):* ${serviceLocation}`,
      `*Fitness Goals:* ${fitnessGoals || "General Fitness & Health"}`,
      `*Preferred Training Days:* ${preferredDays || "Flexible"}`,
      `*Preferred Time:* ${preferredTime}`,
    ];
    if (additionalInfo) {
      messageLines.push(`*Additional Information:* ${additionalInfo}`);
    }
    messageLines.push(`----------------------------------------`);
    messageLines.push(`_Submitted via Judy Yamout In-Home Training Booking Portal_`);

    const waText = messageLines.join("\n");
    const waNumber = formatPhoneForWhatsApp(adminPhone);
    const whatsappUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(waText)}`;

    return NextResponse.json({
      success: true,
      message: "Your in-home training enquiry has been received! We will connect with you via WhatsApp to confirm your schedule.",
      appointmentId,
      whatsappUrl,
      adminPhone,
      details: {
        fullName,
        email,
        phone,
        selectedPackage,
        serviceLocation,
        preferredDays,
        preferredTime,
      },
    });
  } catch (err) {
    console.error("Error processing in-home appointment request:", err);
    return NextResponse.json(
      { success: false, message: "Internal server error. Please try again later." },
      { status: 500 }
    );
  }
}
