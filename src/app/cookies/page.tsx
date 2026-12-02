"use client";

import { LegalPageShell } from "@/components/legal/LegalPageShell";
import { Button } from "@/components/ui/Button";
import { Cookie, Settings2 } from "lucide-react";

export default function CookiesPage() {
  const handleOpenPreferences = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open_cookie_preferences"));
    }
  };

  return (
    <LegalPageShell
      title="Cookie Policy & Tracking Notice"
      subtitle="Detailed disclosure of the cookies, storage keys, and tracking technologies utilized on our website, and how you can control your preferences."
      lastUpdated="November 2026"
    >
      <section>
        <h2>1. What Are Cookies and Storage Technologies?</h2>
        <p>
          Cookies are small text files placed on your device (computer, smartphone, or tablet) by websites that you visit. They are widely used to make websites function properly, enhance security, remember user preferences, and provide aggregated analytics to site operators.
        </p>
        <p>
          In addition to cookies, we may utilize related storage technologies such as <strong>HTML5 Local Storage</strong>, which stores data within your web browser to preserve user choices across sessions without transmitting data back to web servers automatically on every page request.
        </p>
      </section>

      {/* Interactive Preference Management Trigger */}
      <section className="rounded-lg border border-[var(--color-burgundy)]/25 bg-[var(--color-sand)]/50 p-6 my-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="flex items-center gap-2 text-[16px] font-bold text-[var(--color-burgundy)]">
              <Cookie className="h-5 w-5" aria-hidden="true" />
              Manage Your Cookie Preferences
            </h3>
            <p className="text-[14px] text-[var(--color-espresso)]/85">
              You can adjust or withdraw your consent for non-essential cookies at any time.
            </p>
          </div>
          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={handleOpenPreferences}
            className="shrink-0 flex items-center gap-2 font-[family-name:var(--font-mono)] text-[13px] uppercase tracking-wider cursor-pointer"
          >
            <Settings2 className="h-4 w-4" aria-hidden="true" />
            Open Cookie Settings
          </Button>
        </div>
      </section>

      <section>
        <h2>2. Categories of Cookies We Use</h2>
        <p>
          We categorize the cookies and storage technologies deployed on our website into three distinct categories:
        </p>

        <h3>2.1. Strictly Necessary Cookies (Essential)</h3>
        <p>
          These cookies and storage items are required for the technical operation of the website, user authentication, and cybersecurity. They cannot be disabled in our systems.
        </p>
        <ul>
          <li>
            <strong>Authentication &amp; Session:</strong> Managed via Supabase to authenticate client portal logins and administrative sessions securely.
          </li>
          <li>
            <strong>Consent Record:</strong> The <code>fitness_cookie_consent_v1</code> local storage key records your explicit cookie preferences so we can honor your privacy choices on subsequent visits.
          </li>
          <li>
            <strong>Security &amp; DDoS Mitigation:</strong> Managed by Cloudflare to distinguish legitimate human traffic from automated bot networks.
          </li>
        </ul>

        <h3>2.2. Performance &amp; Analytics Cookies</h3>
        <p>
          These technologies help us understand how visitors interact with our website by collecting aggregated, non-identifying telemetry (such as page load speeds, popular coaching service pages, and bounce rates).
        </p>
        <ul>
          <li>
            <strong>Cloudflare Web Analytics:</strong> Privacy-first, server-side telemetry that does not utilize cross-site tracking cookies or fingerprint individuals.
          </li>
          <li>
            <strong>Opt-In Status:</strong> These cookies are disabled by default until you grant affirmative consent.
          </li>
        </ul>

        <h3>2.3. Marketing &amp; Advertising Cookies</h3>
        <p>
          We do not deploy third-party advertising pixels (such as Meta Pixel or TikTok Tracker) that transmit personal health or fitness questionnaire data to third parties. If promotional retargeting pixels are introduced in the future, they will remain strictly disabled unless you grant explicit prior consent.
        </p>
      </section>

      <section>
        <h2>3. Detailed Cookie &amp; Storage Inventory</h2>
        <div className="overflow-x-auto my-4">
          <table className="w-full text-left text-[14px] border border-[var(--color-burgundy)]/20">
            <thead className="bg-[var(--color-sand)] text-[var(--color-burgundy)] font-[family-name:var(--font-mono)] uppercase text-[12px]">
              <tr>
                <th className="p-3 border-b border-[var(--color-burgundy)]/20">Cookie / Storage Key</th>
                <th className="p-3 border-b border-[var(--color-burgundy)]/20">Provider</th>
                <th className="p-3 border-b border-[var(--color-burgundy)]/20">Category</th>
                <th className="p-3 border-b border-[var(--color-burgundy)]/20">Purpose &amp; Expiry</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-burgundy)]/10">
              <tr>
                <td className="p-3 font-mono text-[12px]">fitness_cookie_consent_v1</td>
                <td className="p-3">First Party</td>
                <td className="p-3">Strictly Necessary</td>
                <td className="p-3">Stores consent choice. Expiration: 1 year.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[12px]">sb-access-token / sb-refresh-token</td>
                <td className="p-3">Supabase</td>
                <td className="p-3">Strictly Necessary</td>
                <td className="p-3">Maintains encrypted client authentication session.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[12px]">__cf_bm / cf_clearance</td>
                <td className="p-3">Cloudflare</td>
                <td className="p-3">Strictly Necessary</td>
                <td className="p-3">Bot management and security firewall. Expiration: 30 mins to 1 year.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2>4. How to Manage Cookies via Browser Settings</h2>
        <p>
          In addition to using our interactive cookie banner, you can control or delete cookies directly through your web browser settings. Most browsers allow you to:
        </p>
        <ul>
          <li>View which cookies are stored on your device and delete them individually.</li>
          <li>Block third-party cookies from being placed.</li>
          <li>Block all cookies from all websites (note that disabling all cookies may cause some interactive website features to function improperly).</li>
          <li>Clear all cookies when you close your browser.</li>
        </ul>
        <p>
          For detailed instructions on managing cookies in popular browsers, visit the official support pages:
        </p>
        <ul>
          <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer">Google Chrome</a></li>
          <li><a href="https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac" target="_blank" rel="noopener noreferrer">Apple Safari</a></li>
          <li><a href="https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop" target="_blank" rel="noopener noreferrer">Mozilla Firefox</a></li>
          <li><a href="https://support.microsoft.com/en-us/windows/manage-cookies-in-microsoft-edge-view-allow-block-delete-and-use-168dab11-0753-043d-7c16-ede5947fc64d" target="_blank" rel="noopener noreferrer">Microsoft Edge</a></li>
        </ul>
      </section>

      <section>
        <h2>5. Global Privacy Control (GPC) &amp; Do Not Track</h2>
        <p>
          We respect the <strong>Global Privacy Control (GPC)</strong> browser signal. Where a browser sends a GPC signal, our systems automatically interpret this as a valid opt-out request for non-essential cookies and analytics. We do not engage in cross-site tracking across third-party websites.
        </p>
      </section>

      <section>
        <h2>6. Contact Regarding Cookies</h2>
        <p>
          If you have any questions regarding our use of cookies or technical storage, please reach out to:
        </p>
        <div className="rounded-md border border-[var(--color-burgundy)]/20 bg-white p-4 font-[family-name:var(--font-mono)] text-[13px] leading-relaxed text-[var(--color-espresso)]">
          <p><strong>Judy Yamout Coaching</strong></p>
          <p>Attn: Privacy &amp; Data Governance</p>
          <p>Location: Doha, State of Qatar</p>
          <p>Email: <a href="mailto:coach@fitness.com" className="underline">coach@fitness.com</a></p>
          <p>Instagram: <a href="https://www.instagram.com/coach_jy_/" target="_blank" rel="noopener noreferrer" className="underline">@coach_jy_</a></p>
        </div>
      </section>
    </LegalPageShell>
  );
}
