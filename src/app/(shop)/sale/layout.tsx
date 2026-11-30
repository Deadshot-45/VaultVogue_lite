import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Archival Sale & Private Archives",
  description:
    "Private archive acquisitions and seasonal reductions on select VAULT VOGUE garments, outerwear, and runway silhouettes.",
  alternates: {
    canonical: "/sale",
  },
  openGraph: {
    title: "Archival Sale & Private Archives | VAULT VOGUE",
    description:
      "Private archive acquisitions and seasonal reductions on select VAULT VOGUE garments, outerwear, and runway silhouettes.",
  },
};

export default function SaleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
