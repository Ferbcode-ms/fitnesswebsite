import { NextResponse } from "next/server";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { getSiteSettings } from "@/lib/cms/queries";
import { siteConfig } from "@/config/site";
import {
  buildNotificationEmail,
  getResendConfig,
  sendResendEmail,
} from "@/lib/email/resend";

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
  website?: string;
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

    // Silent honeypot drop for automated spam bots
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({
        success: true,
        message: "Your in-home training enquiry has been received!",
      });
    }

    const errors: Record<string, string> = {};

    const fullName = (body.fullName || "").trim().slice(0, 120);
    const email = (body.email || "").trim().slice(0, 180);
    const phone = (body.phone || "").trim().slice(0, 40);
    const selectedPackage = (body.selectedPackage || body.sessionType || "Initial In-Home Consultation & Assessment").slice(0, 120);
    const serviceLocation = (body.serviceLocation || body.locationPreference || "").trim().slice(0, 160);
    const fitnessGoals = (body.fitnessGoals || "").trim().slice(0, 200);
    const preferredDays = (body.preferredDays || body.datePreference || "").trim().slice(0, 120);
    const preferredTime = (body.preferredTime || body.timeOfDay || "Morning (6:00 AM - 10:00 AM)").slice(0, 80);
    const additionalInfo = (body.additionalInfo || body.notes || "").trim().slice(0, 2000);

    if (!fullName || fullName.length < 2) {
      errors.fullName = "Please enter your full name.";
    }

    if (!email) {
      errors.email = "Please enter your email address.";
    } else if (!EMAIL_REGEX.test(email)) {
      errors.email = "Please enter a valid email address.";
    }

    if (!phone || phone.replace(/\D/g, "").length < 6) {
      errors.phone = "Please enter a valid phone number (at least 6 digits).";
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

    // Resolve Admin email from CMS settings or defaults
    let cmsContactEmail = "";
    try {
      const settings = await getSiteSettings();
      if (settings?.contact_email) {
        cmsContactEmail = settings.contact_email;
      }
    } catch (settingsErr) {
      console.error("Failed to load site settings for contact details:", settingsErr);
    }

    // Send email notifications via Resend when configured
    let emailSent = false;
    const resendConfig = getResendConfig();
    if (resendConfig.enabled) {
      const adminEmail =
        resendConfig.adminTo || cmsContactEmail || siteConfig.contactEmail;

      const adminEmailContent = buildNotificationEmail(
        "New In-Home Training Enquiry",
        "A client submitted a 1-on-1 in-home personal training booking request.",
        [
          { label: "Client Name", value: fullName },
          { label: "Email", value: email },
          { label: "Phone / WhatsApp", value: phone },
          { label: "Selected Package", value: selectedPackage },
          { label: "Home Location", value: serviceLocation },
          { label: "Fitness Goals", value: fitnessGoals || "General Fitness & Health" },
          { label: "Preferred Days", value: preferredDays || "Flexible" },
          { label: "Preferred Time", value: preferredTime },
          { label: "Additional Notes", value: additionalInfo },
        ]
      );

      const adminResult = await sendResendEmail({
        to: adminEmail,
        subject: `New Booking Enquiry: ${fullName} (${selectedPackage})`,
        html: adminEmailContent.html,
        text: adminEmailContent.text,
        replyTo: email,
      });
      emailSent = adminResult.sent;

      if (resendConfig.canEmailClients) {
        const clientEmailContent = buildNotificationEmail(
          "Booking Request Received",
          `Hi ${fullName}, thank you for contacting Coach Judy Yamout. We have received your in-home personal training request and will confirm your schedule shortly.`,
          [
            { label: "Selected Package", value: selectedPackage },
            { label: "Home Location", value: serviceLocation },
            { label: "Preferred Days", value: preferredDays || "Flexible" },
            { label: "Preferred Time", value: preferredTime },
          ]
        );

        await sendResendEmail({
          to: email,
          subject: "Your In-Home Personal Training Request — Judy Yamout",
          html: clientEmailContent.html,
          text: clientEmailContent.text,
          replyTo: adminEmail,
        });
      }
    }

    return NextResponse.json({
      success: true,
      message: "Your in-home training enquiry has been received! Coach Judy Yamout will review your schedule and follow up shortly.",
      appointmentId,
      emailSent,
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
