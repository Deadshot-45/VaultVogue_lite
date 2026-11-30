import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Find answers to common questions regarding VAULT VOGUE archival authenticity, NFC provenance microchips, sizing, worldwide shipping, and returns.",
  alternates: {
    canonical: "/faqs",
  },
  openGraph: {
    title: "Frequently Asked Questions | VAULT VOGUE",
    description:
      "Find answers to common questions regarding VAULT VOGUE archival authenticity, NFC provenance microchips, sizing, worldwide shipping, and returns.",
  },
};

export default function FaqsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
