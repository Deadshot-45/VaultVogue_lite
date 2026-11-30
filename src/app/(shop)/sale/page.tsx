import type { Metadata } from "next";
import SalePage from "./sale-page";

export const metadata: Metadata = {
  title: "Private Archive & Seasonal Sale",
  description:
    "Explore VAULT VOGUE's Private Archive — curated archival pieces and seasonal favorites at Maison special pricing. Limited-edition luxury fashion at an exceptional value.",
  alternates: {
    canonical: "/sale",
  },
  openGraph: {
    title: "Private Archive & Seasonal Sale | VAULT VOGUE",
    description:
      "Explore VAULT VOGUE's Private Archive — curated archival pieces and seasonal favorites at Maison special pricing.",
    type: "website",
    url: "/sale",
  },
  twitter: {
    card: "summary_large_image",
    title: "Private Archive & Seasonal Sale | VAULT VOGUE",
    description:
      "Explore VAULT VOGUE's Private Archive — curated archival pieces and seasonal favorites at Maison special pricing.",
  },
};

export default function Page() {
  return <SalePage />;
}
