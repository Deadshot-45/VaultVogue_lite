import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Atelier Size Guide & Measurements",
  description:
    "Comprehensive silhouette sizing and garment measurement guide for VAULT VOGUE tailored outerwear, trousers, knitwear, and runway pieces.",
  alternates: {
    canonical: "/size-guide",
  },
  openGraph: {
    title: "Atelier Size Guide & Measurements | VAULT VOGUE",
    description:
      "Comprehensive silhouette sizing and garment measurement guide for VAULT VOGUE tailored outerwear, trousers, knitwear, and runway pieces.",
  },
};

export default function SizeGuideLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
