import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Concierge & Maison Coordinates",
  description:
    "Connect with the VAULT VOGUE Concierge for archival acquisitions, sizing guidance, order telemetry, and private atelier appointments.",
  alternates: {
    canonical: "/contact-us",
  },
  openGraph: {
    title: "Contact Concierge & Maison Coordinates | VAULT VOGUE",
    description:
      "Connect with the VAULT VOGUE Concierge for archival acquisitions, sizing guidance, order telemetry, and private atelier appointments.",
  },
};

export default function ContactUsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
