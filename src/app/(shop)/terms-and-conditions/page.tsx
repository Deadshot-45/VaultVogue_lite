import type { Metadata } from "next";
import TermsPage from "./terms-page";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "VAULT VOGUE terms and conditions governing purchase protocols, payment obligations, intellectual property, dispute resolution, and maison usage charter.",
  alternates: {
    canonical: "/terms-and-conditions",
  },
  openGraph: {
    title: "Terms & Conditions | VAULT VOGUE",
    description:
      "VAULT VOGUE terms and conditions governing purchase protocols, payment obligations, intellectual property, and dispute resolution.",
    type: "website",
    url: "/terms-and-conditions",
  },
};

export default function Page() {
  return <TermsPage />;
}
