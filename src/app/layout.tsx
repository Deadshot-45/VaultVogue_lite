import "@/index.css";
import type { Metadata } from "next";
import { Providers } from "./providers";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import {
  DEFAULT_SITE_URL,
  generateSiteSchemaGraph,
  getMetadataBase,
  sanitizeBaseUrl,
} from "@/lib/seo";

const siteUrl = sanitizeBaseUrl(
  process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL
);

export const metadata: Metadata = {
  metadataBase: getMetadataBase(siteUrl),
  title: {
    default: "VAULT VOGUE — Curated Luxury Fashion & Archival Atelier",
    template: "%s | VAULT VOGUE",
  },
  description:
    "Curated luxury fashion archive featuring technical outerwear, sculpted tailoring, and editorial silhouettes with cryptographic NFC provenance.",
  keywords: [
    "luxury fashion",
    "archival garments",
    "editorial fashion",
    "technical outerwear",
    "high-density tailoring",
    "VAULT VOGUE",
    "cryptographic NFC apparel",
    "designer streetwear",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "VAULT VOGUE",
    title: "VAULT VOGUE — Curated Luxury Fashion & Archival Atelier",
    description:
      "Curated luxury fashion archive featuring technical outerwear, sculpted tailoring, and editorial silhouettes with cryptographic NFC provenance.",
  },
  twitter: {
    card: "summary_large_image",
    title: "VAULT VOGUE — Curated Luxury Fashion & Archival Atelier",
    description:
      "Curated luxury fashion archive featuring technical outerwear, sculpted tailoring, and editorial silhouettes with cryptographic NFC provenance.",
    creator: "@vaultvogue",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["200", "300", "400"],
  variable: "--font-montserrat",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = generateSiteSchemaGraph({ baseUrl: siteUrl });

  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      data-vault-theme="obsidian"
      className={`${cormorant.variable} ${montserrat.variable} vault-storefront dark`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link
          rel="preconnect"
          href="https://images.unsplash.com"
          crossOrigin="anonymous"
        />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <link
          rel="preconnect"
          href="https://res.cloudinary.com"
          crossOrigin="anonymous"
        />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
      </head>
      <body className="vault-storefront antialiased selection:bg-(--vault-accent) selection:text-(--vault-accent-ink)">
        <Analytics />
        {/* <SpeedInsights /> */}
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
