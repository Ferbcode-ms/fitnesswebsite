import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy & Tracking Notice",
  description:
    "Detailed disclosure of cookies, essential storage keys, and consent controls used on the Judy Yamout personal training website.",
  alternates: {
    canonical: "/cookies",
  },
};

export default function CookiesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

