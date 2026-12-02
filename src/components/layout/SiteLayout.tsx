"use client";

import { usePathname } from "next/navigation";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { SmoothScroll } from "./SmoothScroll";
import { SitePreloader } from "./SitePreloader";
import { PageTransition } from "./PageTransition";
import { CookieBanner } from "@/components/ui/CookieBanner";
import { cn } from "@/lib/utils";

interface SiteSettings {
  business_name?: string;
  coach_name?: string;
  tagline?: string;
  description?: string;
  contact_email?: string;
  phone_number?: string;
  location?: string;
  logo_url?: string | null;
  instagram_url?: string | null;
  facebook_url?: string | null;
  footer_text?: string | null;
}

interface SiteLayoutProps {
  children: React.ReactNode;
  settings?: SiteSettings;
}

export function SiteLayout({ children, settings }: SiteLayoutProps) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  const isHome = pathname === "/";

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <>
      <SitePreloader />
      <SmoothScroll />
      <Header settings={settings} />
      <PageTransition>
        <main
          id="main-content"
          className={cn("flex-1", !isHome && "pt-[var(--header-height-desktop)]")}
          suppressHydrationWarning
        >
          {children}
        </main>
        <Footer settings={settings} />
      </PageTransition>
      <CookieBanner />
    </>
  );
}

