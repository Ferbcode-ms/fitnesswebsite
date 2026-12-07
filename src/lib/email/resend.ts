interface SendEmailOptions {
  to: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}

export interface EmailSendResult {
  sent: boolean;
  reason?: string;
}

const DEFAULT_FROM = "Judy Yamout Coaching <onboarding@resend.dev>";

/** Escape plain text before interpolating into HTML email markup. */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function getResendConfig() {
  const apiKey = process.env.RESEND_API_KEY?.trim() || "";
  const from = process.env.RESEND_FROM_EMAIL?.trim() || DEFAULT_FROM;
  const adminTo = process.env.RESEND_TO_EMAIL?.trim() || "";
  const canEmailClients =
    !from.toLowerCase().includes("onboarding@resend.dev") ||
    process.env.RESEND_SEND_CLIENT_CONFIRMATION === "true";

  return {
    enabled: Boolean(apiKey),
    apiKey,
    from,
    adminTo,
    canEmailClients,
  };
}

/**
 * Send a single transactional email via Resend REST API.
 * Uses native fetch so it works cleanly in Node.js and Cloudflare Workers.
 */
export async function sendResendEmail(
  options: SendEmailOptions
): Promise<EmailSendResult> {
  const { enabled, apiKey, from } = getResendConfig();
  if (!enabled) {
    return { sent: false, reason: "RESEND_API_KEY is not configured." };
  }

  const safeSubject = options.subject.replace(/[\r\n]+/g, " ").trim().slice(0, 200);
  const safeReplyTo = options.replyTo?.replace(/[\r\n]+/g, "").trim();

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [options.to],
        subject: safeSubject,
        html: options.html,
        text: options.text,
        ...(safeReplyTo ? { reply_to: safeReplyTo } : {}),
      }),
    });

    if (!res.ok) {
      const errorText = await res.text();
      console.error("Resend API error:", res.status, errorText);
      return { sent: false, reason: `Resend responded with ${res.status}` };
    }

    return { sent: true };
  } catch (err) {
    console.error("Resend network error:", err);
    return { sent: false, reason: "Network error calling Resend." };
  }
}

interface FormRow {
  label: string;
  value: string;
}

/** Build matching plain-text and responsive burgundy/cream HTML for form emails. */
export function buildNotificationEmail(
  heading: string,
  intro: string,
  rows: FormRow[]
): { html: string; text: string } {
  const safeHeading = escapeHtml(heading);
  const safeIntro = escapeHtml(intro);

  const visibleRows = rows.filter((r) => r.value.trim().length > 0);
  const htmlRows = visibleRows
    .map((r, idx) => {
      const borderStyle =
        idx < visibleRows.length - 1 ? "border-bottom:1px solid #edd8c4;" : "";
      return `<tr>
        <td style="padding:12px 0;${borderStyle}">
          <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#4a1c21;margin:0 0 4px 0;">
            ${escapeHtml(r.label)}
          </div>
          <div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#2c1107;white-space:pre-line;word-break:break-word;overflow-wrap:anywhere;">
            ${escapeHtml(r.value)}
          </div>
        </td>
      </tr>`;
    })
    .join("");

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${safeHeading}</title>
  <style>
    @media only screen and (max-width: 600px) {
      .email-outer { padding: 12px !important; }
      .email-header { padding: 18px 18px !important; }
      .email-body { padding: 18px !important; }
    }
  </style>
</head>
<body style="margin:0;padding:0;background-color:#f7ede4;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;background-color:#f7ede4;">
    <tr>
      <td align="center" class="email-outer" style="padding:24px 16px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:580px;background-color:#ffffff;border:1px solid #edd8c4;border-radius:10px;overflow:hidden;">
          <tr>
            <td class="email-header" style="background-color:#4a1c21;padding:22px 24px;">
              <p style="margin:0 0 4px 0;font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#e9c9cf;">
                Judy Yamout Coaching • Doha, Qatar
              </p>
              <h1 style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:20px;line-height:1.25;font-weight:700;letter-spacing:0.03em;text-transform:uppercase;color:#f7ede4;">
                ${safeHeading}
              </h1>
            </td>
          </tr>
          <tr>
            <td class="email-body" style="padding:22px 24px;">
              <p style="margin:0 0 16px 0;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.55;color:#2c1107;">
                ${safeIntro}
              </p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;border-collapse:collapse;">
                ${htmlRows}
              </table>
            </td>
          </tr>
          <tr>
            <td style="background-color:#f7ede4;padding:14px 24px;border-top:1px solid #edd8c4;">
              <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.4;color:#4a1c21;">
                1-on-1 In-Home Personal Training • Reply directly to contact the client.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`.trim();

  const textLines = [
    heading,
    "=".repeat(Math.min(heading.length, 48)),
    intro,
    "",
    ...visibleRows.map((r) => `${r.label}: ${r.value}`),
  ];

  return { html, text: textLines.join("\n") };
}

