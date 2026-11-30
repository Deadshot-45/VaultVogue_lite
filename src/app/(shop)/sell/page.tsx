import type { Metadata } from "next";
import SellPage from "./sell-page";

export const metadata: Metadata = {
  title: "Sell on VAULT VOGUE — Partner Your Atelier",
  description:
    "Join the VAULT VOGUE marketplace as an independent luxury label. Apply to list your archival fashion, outerwear, and accessories for discerning collectors worldwide.",
  alternates: {
    canonical: "/sell",
  },
  openGraph: {
    title: "Sell on VAULT VOGUE — Partner Your Atelier",
    description:
      "Join the VAULT VOGUE marketplace as an independent luxury label. Apply to list your archival fashion for discerning collectors worldwide.",
    type: "website",
    url: "/sell",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sell on VAULT VOGUE — Partner Your Atelier",
    description:
      "Join the VAULT VOGUE marketplace as an independent luxury label. Apply to list your archival fashion for discerning collectors worldwide.",
  },
};

export default function Page() {
  return <SellPage />;
}
