import type { Metadata } from "next";
import SizeGuidePage from "./size-guide-page";

export const metadata: Metadata = {
  title: "Atelier Size Guide",
  description:
    "Precise dimensional measurements for VAULT VOGUE Men's, Women's, and Kids' silhouettes — chest, shoulder, waist, sleeve, and total garment length in cm and inches.",
  alternates: {
    canonical: "/size-guide",
  },
  openGraph: {
    title: "Atelier Size Guide | VAULT VOGUE",
    description:
      "Precise dimensional measurements for VAULT VOGUE Men's, Women's, and Kids' silhouettes — chest, shoulder, waist, sleeve, and total garment length.",
    type: "website",
    url: "/size-guide",
  },
  twitter: {
    card: "summary_large_image",
    title: "Atelier Size Guide | VAULT VOGUE",
    description:
      "Precise dimensional measurements for VAULT VOGUE Men's, Women's, and Kids' silhouettes in cm and inches.",
  },
};

export default function Page() {
  return <SizeGuidePage />;
}
