import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense, cache } from "react";
import { ProductDetailPage } from "@/features/products/components/ProductDetailPage";
import { serverFetch } from "@/lib/services/serverApi";
import { mapProduct } from "@/lib/queries/useGetProducts";
import { mapApiProductToVariantProduct } from "@/lib/utility/category-adapter";
import type { VariantProduct } from "@/features/storefront/types/variant";
import { DEFAULT_SITE_URL, generateProductSchema } from "@/lib/seo";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
};

type ResponseById = {
  success: string | boolean;
  message: string;
  code?: number;
  data: any;
};

const getProduct = cache(async (id: string): Promise<VariantProduct | null> => {
  let rawProduct: any = null;

  // 1. Fetch real product by ID from backend API
  try {
    const response = await serverFetch<ResponseById>(`/products/getById/${id}`);
    rawProduct = response?.data || response;
  } catch (error) {
    console.warn("API product lookup failed for ID:", id, error);
  }

  // 2. If not found by direct ID, search in case slug or code was provided
  if (!rawProduct || (!rawProduct._id && !rawProduct.id)) {
    try {
      const searchRes = await serverFetch<any>(
        `/products/getAll?search=${encodeURIComponent(id)}&limit=1`,
      );
      const searchList = searchRes?.data || searchRes;
      if (Array.isArray(searchList) && searchList.length > 0) {
        rawProduct = searchList[0];
      }
    } catch {
      // ignore
    }
  }

  if (!rawProduct || (!rawProduct._id && !rawProduct.id)) {
    return null;
  }

  rawProduct._id = rawProduct._id || rawProduct.id;
  const uiProduct = mapProduct(rawProduct as any);
  const activeProduct: VariantProduct =
    mapApiProductToVariantProduct(uiProduct);

  if (rawProduct.variants && (!activeProduct.variants || activeProduct.variants.length === 0)) {
    activeProduct.variants = rawProduct.variants;
  }

  return activeProduct;
});

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const { id } = await props.params;
  const product = await getProduct(id);

  if (!product) {
    return {
      title: "Archival Garment Silhouette",
      description:
        "Curated collection piece designed for timeless, modern editorial fashion.",
      alternates: {
        canonical: `/products/${id}`,
      },
    };
  }

  const title = product.name;
  const description =
    product.description ||
    `Explore ${product.name} from the VAULT VOGUE Atelier. High-density tailoring and archival craft.`;
  const images = (product.colors || [])
    .map((c) => c.image)
    .filter((img): img is string => typeof img === "string" && img.length > 0);

  return {
    title,
    description,
    alternates: {
      canonical: `/products/${id}`,
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: `/products/${id}`,
      images: images.length > 0 ? images.map((url) => ({ url, alt: title })) : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: images.length > 0 ? images : undefined,
    },
  };
}

export default async function ProductPage(props: PageProps) {
  const { id } = await props.params;
  if (props.searchParams) {
    await props.searchParams;
  }

  const activeProduct = await getProduct(id);

  // If product does not exist in API, trigger 404
  if (!activeProduct) {
    notFound();
  }

  const siteUrl =
    process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL;

  // Schema.org Structured Data
  const productSchema = generateProductSchema(
    {
      name: activeProduct.name,
      description: activeProduct.description,
      category: activeProduct.category,
      code: activeProduct.code,
      price: activeProduct.price,
      currency: "INR",
      slugOrId: activeProduct.slug || activeProduct.id,
      images: (activeProduct.colors || [])
        .map((c) => c.image)
        .filter((img): img is string => typeof img === "string" && img.length > 0),
    },
    siteUrl
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <Suspense
        fallback={
          <div className="mx-auto min-h-[70vh] max-w-[1440px] animate-pulse px-4 py-12 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div className="aspect-[3/4] bg-(--vault-panel) border border-(--vault-line)" />
              <div className="space-y-6 pt-4">
                <div className="h-4 w-1/4 bg-(--vault-line)" />
                <div className="h-10 w-3/4 bg-(--vault-line)" />
                <div className="h-6 w-1/3 bg-(--vault-line)" />
                <div className="h-20 w-full bg-(--vault-line)" />
              </div>
            </div>
          </div>
        }
      >
        <ProductDetailPage product={activeProduct} />
      </Suspense>
    </>
  );
}
