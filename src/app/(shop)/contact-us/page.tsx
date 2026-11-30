import type { Metadata } from "next";
import ContactUsPage from "./contact-us-page";

export const metadata: Metadata = {
  title: "Contact Atelier Concierge",
  description:
    "Reach the VAULT VOGUE atelier desk for order assistance, private appointment booking, garment alterations, and styling consultations. Reply within 24 hours.",
  alternates: {
    canonical: "/contact-us",
  },
  openGraph: {
    title: "Contact Atelier Concierge | VAULT VOGUE",
    description:
      "Reach the VAULT VOGUE atelier desk for order assistance, private appointment booking, garment alterations, and styling consultations.",
    type: "website",
    url: "/contact-us",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Atelier Concierge | VAULT VOGUE",
    description:
      "Reach the VAULT VOGUE atelier desk for order assistance, private appointment booking, garment alterations, and styling consultations.",
  },
};

export default function Page() {
  return <ContactUsPage />;
}
