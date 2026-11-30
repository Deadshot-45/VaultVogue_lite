import type { Metadata } from "next";
import HelpPage from "./help-page";

export const metadata: Metadata = {
  title: "Help Center",
  description:
    "VAULT VOGUE Help Center — find answers about shipping, orders, returns, garment authentication, sizing, and payment. Contact our concierge for personal assistance.",
  alternates: {
    canonical: "/help",
  },
  openGraph: {
    title: "Help Center | VAULT VOGUE",
    description:
      "Find answers about shipping, orders, returns, garment authentication, sizing, and payment. Contact concierge for personal assistance.",
    type: "website",
    url: "/help",
  },
  twitter: {
    card: "summary_large_image",
    title: "Help Center | VAULT VOGUE",
    description:
      "Find answers about shipping, orders, returns, authentication, and sizing. Contact VAULT VOGUE concierge.",
  },
};

export default function Page() {
  return <HelpPage />;
}
