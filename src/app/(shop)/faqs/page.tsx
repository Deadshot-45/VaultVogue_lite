import type { Metadata } from "next";
import FaqsPage from "./faqs-page";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about VAULT VOGUE shipping timelines, order modifications, NFC garment authentication, sizing, payment methods, and return eligibility.",
  alternates: {
    canonical: "/faqs",
  },
  openGraph: {
    title: "FAQ — Shipping, Orders & Authentication | VAULT VOGUE",
    description:
      "Answers to common questions about VAULT VOGUE shipping timelines, order modifications, NFC garment authentication, sizing, and payment methods.",
    type: "website",
    url: "/faqs",
  },
  twitter: {
    card: "summary_large_image",
    title: "FAQ — Shipping, Orders & Authentication | VAULT VOGUE",
    description:
      "Answers to common questions about VAULT VOGUE shipping timelines, order modifications, NFC garment authentication, sizing, and payment methods.",
  },
};

export default function Page() {
  return <FaqsPage />;
}
