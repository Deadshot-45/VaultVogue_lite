import type { Metadata } from "next";
import PrivacyPage from "./privacy-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "VAULT VOGUE privacy policy detailing how client data is collected, stored, processed, and protected under applicable data protection regulations.",
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | VAULT VOGUE",
    description:
      "VAULT VOGUE privacy policy detailing how client data is collected, stored, processed, and protected.",
    type: "website",
    url: "/privacy-policy",
  },
};

export default function Page() {
  return <PrivacyPage />;
}
