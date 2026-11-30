import type { Metadata } from "next";
import RefundPage from "./refund-page";

export const metadata: Metadata = {
  title: "Refund & Return Policy",
  description:
    "VAULT VOGUE offers a 7-day full refund on unworn, unaltered garments with intact NFC seals. Learn about eligibility, timelines, and how to initiate a return.",
  alternates: {
    canonical: "/refund-policy",
  },
  openGraph: {
    title: "Refund & Return Policy | VAULT VOGUE",
    description:
      "7-day full refund on unworn, unaltered garments with intact NFC seals. Learn about eligibility and how to initiate a return.",
    type: "website",
    url: "/refund-policy",
  },
};

export default function Page() {
  return <RefundPage />;
}
