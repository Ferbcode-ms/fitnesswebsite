import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/contact/ContactSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { getSiteSettings, buildPageMetadata } from "@/lib/cms/queries";

export const revalidate = 3600;

const defaultMetadata: Metadata = {
  title: "Contact & In-Home Inquiries | Judy Yamout",
  description:
    "Get in touch with Coach Judy Yamout. Inquire about private one-to-one in-home personal training and IFBB posing across Doha, Qatar.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact & In-Home Inquiries | Judy Yamout Personal Training",
    description:
      "Get in touch with Coach Judy Yamout. Inquire about private one-to-one in-home personal training and IFBB posing across Doha, Qatar.",
    url: "/contact",
  },
};

export function generateMetadata() {
  return buildPageMetadata("contact", defaultMetadata);
}

export default async function ContactPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <JsonLd
        type="breadcrumbs"
        breadcrumbs={[
          { name: "Home", item: "/" },
          { name: "Contact", item: "/contact" },
        ]}
      />
      <ContactSection settings={settings} />
    </>
  );
}
