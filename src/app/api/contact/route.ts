import { NextResponse } from "next/server";
import { getSiteSettings } from "@/lib/cms/queries";
import { siteConfig } from "@/config/site";
import {
  buildNotificationEmail,
  getResendConfig,
  sendResendEmail,
} from "@/lib/email/resend";

interface ContactRequestBody {
  fullName?: string;
  email?: string;
  phone?: string;
  inquiryType?: string;
  message?: string;
  website?: string;
}

const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

export async function POST(request: Request) {
  try {
    const body: ContactRequestBody = await request.json();

    // Silent honeypot drop for automated spam bots
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({
        success: true,
        delivered: true,
        mode: "live_delivered",
        message: "Your message has been delivered to our coaching team.",
      });
    }

    const errors: Record<string, string> = {};
    const fullNameInput = (body.fullName || "").trim();
    const emailInput = (body.email || "").trim();
    const messageInput = (body.message || "").trim();

    if (!fullNameInput) {
      errors.fullName = "Full name is required.";
    } else if (fullNameInput.length < 2 || fullNameInput.length > 120) {
      errors.fullName = "Name must be between 2 and 120 characters.";
    }

    if (!emailInput) {
      errors.email = "Email address is required.";
    } else if (emailInput.length > 180 || !EMAIL_REGEX.test(emailInput)) {
      errors.email = "Please enter a valid email address (e.g. name@example.com).";
    }

    if (!messageInput) {
      errors.message = "Message or fitness goals description is required.";
    } else if (messageInput.length < 10 || messageInput.length > 2000) {
      errors.message = "Message must be between 10 and 2,000 characters.";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          success: false,
          errors,
          message: "Validation failed. Please check the required fields.",
        },
        { status: 400 }
      );
    }

    // Dispatch via Resend when RESEND_API_KEY is configured
    const resendConfig = getResendConfig();
    if (!resendConfig.enabled) {
      return NextResponse.json({
        success: true,
        delivered: false,
        mode: "demo_unconfigured",
        message:
          "Inquiry validated successfully. Configure RESEND_API_KEY in environment variables to enable live email delivery.",
        data: {
          fullName: body.fullName,
          email: body.email,
          inquiryType: body.inquiryType,
        },
      });
    }

    let cmsContactEmail = "";
    try {
      const settings = await getSiteSettings();
      if (settings?.contact_email) {
        cmsContactEmail = settings.contact_email;
      }
    } catch (settingsErr) {
      console.error("Failed to load site settings for contact email:", settingsErr);
    }

    const adminEmail =
      resendConfig.adminTo || cmsContactEmail || siteConfig.contactEmail;
    const fullName = body.fullName!.trim();
    const clientEmail = body.email!.trim();
    const phone = (body.phone || "").trim();
    const inquiryType = (body.inquiryType || "General Enquiry").trim();
    const messageText = body.message!.trim();

    const adminEmailContent = buildNotificationEmail(
      "New Contact Form Message",
      "A visitor submitted a message through your website contact form.",
      [
        { label: "Name", value: fullName },
        { label: "Email", value: clientEmail },
        { label: "Phone / WhatsApp", value: phone },
        { label: "Inquiry Type", value: inquiryType },
        { label: "Message", value: messageText },
      ]
    );

    const adminResult = await sendResendEmail({
      to: adminEmail,
      subject: `Contact Form: ${fullName} — ${inquiryType}`,
      html: adminEmailContent.html,
      text: adminEmailContent.text,
      replyTo: clientEmail,
    });

    if (!adminResult.sent) {
      return NextResponse.json(
        {
          success: false,
          delivered: false,
          message: "Could not deliver your message right now. Please try again or contact us via WhatsApp.",
        },
        { status: 502 }
      );
    }

    if (resendConfig.canEmailClients) {
      const clientEmailContent = buildNotificationEmail(
        "Message Received",
        `Hi ${fullName}, thank you for reaching out to Coach Judy Yamout. We have received your message and will reply shortly.`,
        [
          { label: "Topic", value: inquiryType },
          { label: "Your Message", value: messageText },
        ]
      );

      await sendResendEmail({
        to: clientEmail,
        subject: "We Received Your Message — Judy Yamout Coaching",
        html: clientEmailContent.html,
        text: clientEmailContent.text,
        replyTo: adminEmail,
      });
    }

    return NextResponse.json({
      success: true,
      delivered: true,
      mode: "live_delivered",
      message: "Your message has been delivered to our coaching team.",
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "An unexpected error occurred while processing your request.",
      },
      { status: 500 }
    );
  }
}

