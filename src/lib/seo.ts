/**
 * Normalizes any URL by ensuring valid protocol and stripping trailing slashes.
 * Safely handles missing protocols (e.g. VERCEL_URL without https://),
 * empty strings, or invalid inputs.
 */
export function sanitizeBaseUrl(url?: string): string {
  const fallback = "https://vault-vogue-lite.vercel.app";
  if (!url || typeof url !== "string" || !url.trim()) {
    return fallback;
  }

  let clean = url.trim().replace(/\/+$/, "");

  // If protocol is missing (e.g. "vault-vogue-lite.vercel.app" or VERCEL_URL)
  if (!/^https?:\/\//i.test(clean)) {
    clean = `https://${clean}`;
  }

  try {
    const parsed = new URL(clean);
    return parsed.origin;
  } catch {
    return fallback;
  }
}

/**
 * Returns a guaranteed valid URL object for metadataBase.
 */
export function getMetadataBase(url?: string): URL {
  const clean = sanitizeBaseUrl(url);
  try {
    return new URL(clean);
  } catch {
    return new URL("https://vault-vogue-lite.vercel.app");
  }
}

export const DEFAULT_SITE_URL = sanitizeBaseUrl(
  process.env.SITE_URL ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined) ||
    "https://vault-vogue-lite.vercel.app"
);

export interface SiteEntityConfig {
  baseUrl?: string;
  name?: string;
  legalName?: string;
  description?: string;
  logoUrl?: string;
  sameAs?: string[];
  contactEmail?: string;
}

/**
 * Builds an interconnected Schema.org @graph connecting WebSite and Organization
 * for E-E-A-T and Generative Engine Optimization (GEO).
 */
export function generateSiteSchemaGraph(config: SiteEntityConfig = {}) {
  const cleanBaseUrl = sanitizeBaseUrl(config.baseUrl || DEFAULT_SITE_URL);
  const name = config.name || "VAULT VOGUE";
  const legalName = config.legalName || "VAULT VOGUE Atelier & Maison";
  const description =
    config.description ||
    "Curated luxury fashion archive featuring technical outerwear, sculpted tailoring, and editorial silhouettes with cryptographic NFC provenance.";
  const orgId = `${cleanBaseUrl}/#organization`;
  const websiteId = `${cleanBaseUrl}/#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: cleanBaseUrl,
        name,
        description,
        inLanguage: "en-US",
        publisher: { "@id": orgId },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${cleanBaseUrl}/products?search={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "Organization",
        "@id": orgId,
        name,
        legalName,  
        url: cleanBaseUrl,
        logo: config.logoUrl || `${cleanBaseUrl}/og-image.jpg`,
        description,
        email: config.contactEmail ? `mailto:${config.contactEmail}` : undefined,
        sameAs: config.sameAs || [
          "https://instagram.com/vaultvogue",
          "https://twitter.com/vaultvogue",
        ],
      },
    ],
  };
}

/**
 * Environment-aware robots rules.
 * Disallows indexing on preview/staging deployments to prevent duplicate content penalties.
 * Restricts sensitive administrative, cart, and authentication paths on production.
 */
export function getRobotsConfig(
  baseUrl: string = DEFAULT_SITE_URL,
  isProduction: boolean = true
) {
  const cleanBaseUrl = sanitizeBaseUrl(baseUrl);

  if (!isProduction) {
    return {
      rules: [
        {
          userAgent: "*",
          disallow: "/",
        },
      ],
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin",
          "/admin/*",
          "/seller",
          "/seller/*",
          "/api/*",
          "/account",
          "/account/*",
          "/checkout",
          "/orders",
          "/orders/*",
          "/payments/*",
          "/forgot-password",
          "/success",
        ],
      },
    ],
    sitemap: `${cleanBaseUrl}/sitemap.xml`,
  };
}

export interface DynamicSitemapItem {
  id: string;
  slug?: string;
  updatedAt?: Date | string;
  changeFrequency?:
    | "always"
    | "hourly"
    | "daily"
    | "weekly"
    | "monthly"
    | "yearly"
    | "never";
  priority?: number;
}

/**
 * Static storefront route definitions with priorities and refresh schedules.
 */
export const STATIC_STOREFRONT_ROUTES = [
  { path: "", priority: 1.0, changeFrequency: "daily" as const },
  { path: "men", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "women", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "kids", priority: 0.8, changeFrequency: "weekly" as const },
  { path: "sale", priority: 0.8, changeFrequency: "daily" as const },
  { path: "products", priority: 0.8, changeFrequency: "daily" as const },
  { path: "sell", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "about", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "contact-us", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "faqs", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "size-guide", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "help", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "shipping", priority: 0.5, changeFrequency: "monthly" as const },
  { path: "returns", priority: 0.5, changeFrequency: "monthly" as const },
  { path: "refund-policy", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "privacy-policy", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "terms-and-conditions", priority: 0.3, changeFrequency: "yearly" as const },
  // Note: /success, /account, /checkout, /orders intentionally excluded (transactional/authenticated)
];

/**
 * Builds canonical sitemap entries combining core storefront and dynamic items.
 */
export function getSitemapConfig(
  baseUrl: string = DEFAULT_SITE_URL,
  dynamicProducts: DynamicSitemapItem[] = [],
  baseDate: Date = new Date()
) {
  const cleanBaseUrl = sanitizeBaseUrl(baseUrl);

  const staticEntries = STATIC_STOREFRONT_ROUTES.map((route) => ({
    url: route.path ? `${cleanBaseUrl}/${route.path}` : `${cleanBaseUrl}/`,
    lastModified: baseDate,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const dynamicEntries = dynamicProducts.map((product) => {
    const routeIdentifier = product.slug || product.id;
    return {
      url: `${cleanBaseUrl}/products/${routeIdentifier.replace(/^\/+/, "")}`,
      lastModified: product.updatedAt ? new Date(product.updatedAt) : baseDate,
      changeFrequency: product.changeFrequency || ("weekly" as const),
      priority: product.priority ?? 0.8,
    };
  });

  return [...staticEntries, ...dynamicEntries];
}

export interface ProductSchemaInput {
  name: string;
  description?: string;
  code?: string;
  category?: string;
  price: number | string;
  images?: string[];
  slugOrId: string;
  currency?: string;
  inStock?: boolean;
}

/**
 * Formats a Schema.org Product entity with Offer.
 */
export function generateProductSchema(
  product: ProductSchemaInput,
  baseUrl: string = DEFAULT_SITE_URL
) {
  const cleanBaseUrl = sanitizeBaseUrl(baseUrl);
  const canonicalUrl = `${cleanBaseUrl}/products/${product.slugOrId}`;

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images && product.images.length > 0 ? product.images : undefined,
    description: product.description,
    category: product.category,
    sku: product.code,
    offers: {
      "@type": "Offer",
      price: product.price.toString(),
      priceCurrency: product.currency || "INR",
      priceValidUntil: "2027-12-31",
      availability: product.inStock !== false ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      url: canonicalUrl,
      seller: {
        "@type": "Organization",
        name: "VAULT VOGUE Maison",
      },
    },
  };
}
