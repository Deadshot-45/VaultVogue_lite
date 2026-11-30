import { test, describe } from "node:test";
import assert from "node:assert/strict";
import {
  sanitizeBaseUrl,
  getRobotsConfig,
  getSitemapConfig,
  generateSiteSchemaGraph,
  generateProductSchema,
} from "../src/lib/seo.ts";

describe("SEO Architecture Verification", () => {
  describe("sanitizeBaseUrl", () => {
    test("strips trailing slashes correctly", () => {
      assert.equal(sanitizeBaseUrl("https://vaultvogue.com/"), "https://vaultvogue.com");
      assert.equal(sanitizeBaseUrl("https://vaultvogue.com///"), "https://vaultvogue.com");
      assert.equal(sanitizeBaseUrl("https://vaultvogue.com"), "https://vaultvogue.com");
    });

    test("handles protocol-less and invalid URLs gracefully without throwing", () => {
      assert.equal(sanitizeBaseUrl("vault-vogue-lite.vercel.app"), "https://vault-vogue-lite.vercel.app");
      assert.equal(sanitizeBaseUrl(""), "https://vault-vogue-lite.vercel.app");
      assert.equal(sanitizeBaseUrl(undefined), "https://vault-vogue-lite.vercel.app");
    });
  });

  describe("getRobotsConfig", () => {
    test("disallows all crawlers on preview / non-production environments", () => {
      const previewConfig = getRobotsConfig("https://vaultvogue.com", false);
      assert.equal(previewConfig.rules.length, 1);
      assert.equal(previewConfig.rules[0].userAgent, "*");
      assert.equal(previewConfig.rules[0].disallow, "/");
      assert.equal("sitemap" in previewConfig, false);
    });

    test("allows indexing on production while disallowing sensitive and administrative routes", () => {
      const prodConfig = getRobotsConfig("https://vaultvogue.com", true);
      assert.equal(prodConfig.rules.length, 1);
      const rule = prodConfig.rules[0];
      assert.equal(rule.userAgent, "*");
      if ("allow" in rule) {
        assert.equal(rule.allow, "/");
      }

      const disallowed = rule.disallow;
      assert.ok(Array.isArray(disallowed));
      assert.ok(disallowed.includes("/admin"));
      assert.ok(disallowed.includes("/admin/*"));
      assert.ok(disallowed.includes("/seller"));
      assert.ok(disallowed.includes("/seller/*"));
      assert.ok(disallowed.includes("/api/*"));
      assert.ok(disallowed.includes("/account"));
      assert.ok(disallowed.includes("/checkout"));
      assert.ok(disallowed.includes("/orders"));
      assert.ok(disallowed.includes("/payments/*"));
      assert.ok(disallowed.includes("/forgot-password"));
      assert.ok(disallowed.includes("/success"));

      assert.equal(prodConfig.sitemap, "https://vaultvogue.com/sitemap.xml");
    });
  });

  describe("getSitemapConfig", () => {
    test("generates all static storefront routes with correct canonical base", () => {
      const sitemap = getSitemapConfig("https://vaultvogue.com/");
      assert.ok(sitemap.length >= 15);

      const home = sitemap.find((e) => e.url === "https://vaultvogue.com/");
      assert.ok(home);
      assert.equal(home.priority, 1.0);

      const men = sitemap.find((e) => e.url === "https://vaultvogue.com/men");
      assert.ok(men);
      assert.equal(men.priority, 0.9);

      const sale = sitemap.find((e) => e.url === "https://vaultvogue.com/sale");
      assert.ok(sale);
      assert.equal(sale.priority, 0.8);
    });

    test("appends dynamic product entries with canonical URLs", () => {
      const dynamicItems = [
        { id: "garment-101", slug: "archival-bomber-jacket", priority: 0.8 },
        { id: "garment-102", priority: 0.8 },
      ];
      const sitemap = getSitemapConfig("https://vaultvogue.com", dynamicItems);

      const product1 = sitemap.find(
        (e) => e.url === "https://vaultvogue.com/products/archival-bomber-jacket"
      );
      assert.ok(product1);

      const product2 = sitemap.find(
        (e) => e.url === "https://vaultvogue.com/products/garment-102"
      );
      assert.ok(product2);
    });
  });

  describe("generateSiteSchemaGraph", () => {
    test("creates linked WebSite and Organization nodes with valid publisher @id", () => {
      const schema = generateSiteSchemaGraph({
        baseUrl: "https://vaultvogue.com",
        name: "VAULT VOGUE",
      });

      assert.equal(schema["@context"], "https://schema.org");
      const nodes = schema["@graph"];
      const website = nodes.find((n) => n["@type"] === "WebSite") as any;
      const org = nodes.find((n) => n["@type"] === "Organization") as any;

      assert.ok(website);
      assert.ok(org);
      assert.equal(website["@id"], "https://vaultvogue.com/#website");
      assert.equal(org["@id"], "https://vaultvogue.com/#organization");
      assert.equal(website?.publisher?.["@id"], org["@id"]);
      assert.equal(
        website?.potentialAction?.target?.urlTemplate,
        "https://vaultvogue.com/products?search={search_term_string}"
      );
    });
  });

  describe("generateProductSchema", () => {
    test("formats valid Product entity with Offer details", () => {
      const schema = generateProductSchema(
        {
          name: "Structured Wool Coat",
          description: "Virgin Italian wool tailored coat.",
          code: "VV-COAT-01",
          category: "Outerwear",
          price: 24900,
          currency: "INR",
          slugOrId: "structured-wool-coat",
          images: ["https://images.unsplash.com/photo-1509631179647-0177331693ae"],
          inStock: true,
        },
        "https://vaultvogue.com"
      );

      assert.equal(schema["@context"], "https://schema.org");
      assert.equal(schema["@type"], "Product");
      assert.equal(schema.name, "Structured Wool Coat");
      assert.equal(schema.sku, "VV-COAT-01");
      assert.equal(schema.offers["@type"], "Offer");
      assert.equal(schema.offers.price, "24900");
      assert.equal(schema.offers.priceCurrency, "INR");
      assert.equal(schema.offers.availability, "https://schema.org/InStock");
      assert.equal(schema.offers.url, "https://vaultvogue.com/products/structured-wool-coat");
      assert.equal(schema.offers.seller.name, "VAULT VOGUE Maison");
    });
  });
});

