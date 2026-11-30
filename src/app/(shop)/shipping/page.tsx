import type { Metadata } from "next";
import ShippingPage from "./shipping-page";

export const metadata: Metadata = {
  title: "Shipping & Dispatch Policy",
  description:
    "VAULT VOGUE dispatches all orders within 24–48 hours. Domestic delivery in 2–4 days via Blue Dart Air Priority. International in 3–7 days via DHL Express, duties pre-cleared (DDP).",
  alternates: {
    canonical: "/shipping",
  },
  openGraph: {
    title: "Shipping & Dispatch Policy | VAULT VOGUE",
    description:
      "All orders dispatched within 24–48 hours. Domestic 2–4 days, international 3–7 days via DHL Express with duties pre-cleared.",
    type: "website",
    url: "/shipping",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shipping & Dispatch Policy | VAULT VOGUE",
    description:
      "All orders dispatched within 24–48 hours. Domestic 2–4 days, international 3–7 days via DHL Express with duties pre-cleared.",
  },
};

export default function Page() {
  return <ShippingPage />;
}
