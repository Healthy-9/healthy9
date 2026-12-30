"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

import ProductForm, {
  emptyProduct,
  type ProductFormData,
} from "@/components/admin/ProductForm";

export default function EditProductClient() {
  const params = useParams<{ id: string }>();
  const id = params.id;

  const [product, setProduct] = useState<ProductFormData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`/api/admin/products/${id}`, {
          credentials: "include",
          cache: "no-store",
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Unable to fetch product.");
        }

        const data = result.product;

        const formData: ProductFormData = {
          ...emptyProduct,
          ...data,

          images: data.images || [],
          highlights: data.highlights || [],
          ingredients: data.ingredients || [],
          nutrients: data.nutrients || [],
          allergens: data.allergens || [],
          warnings: data.warnings || [],
          goodToKnow: data.goodToKnow || [],
          faqs: data.faqs || [],

          variants: (data.variants || []).map(
            (variant: Record<string, unknown>) => ({
              name: String(variant.name || ""),
              slug: String(variant.slug || ""),
              sku: String(variant.sku || ""),
              sachets: Number(variant.sachets || 1),
              days: Number(variant.days || 1),

              originalPrice: (
                Number(variant.originalPrice || 0) / 100
              ).toFixed(2),

              salePrice:
                variant.salePrice !== undefined &&
                variant.salePrice !== null
                  ? (Number(variant.salePrice) / 100).toFixed(2)
                  : "",

              stock: Number(variant.stock || 0),

              sachetWeight:
                variant.sachetWeight !== undefined
                  ? String(variant.sachetWeight)
                  : "",

              packFormat: String(variant.packFormat || ""),
              packDimensions: String(variant.packDimensions || ""),
              isDefault: Boolean(variant.isDefault),
              isActive: Boolean(variant.isActive),
            })
          ),

          nutritionInformation: {
            status:
              data.nutritionInformation?.status === "verified"
                ? "verified"
                : "pending",

            servingSize: data.nutritionInformation?.servingSize || "",
            data: data.nutritionInformation?.data || [],
          },
        };

        setProduct(formData);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load product."
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchProduct();
  }, [id]);

  return (
    <main className="min-h-screen bg-[#f7f8f6] px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/healthy9-control-panel/dashboard/products"
          className="text-sm text-[#547b65] hover:underline"
        >
          ← Back to products
        </Link>

        <div className="mb-8 mt-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#78917f]">
            Product Management
          </p>

          <h1 className="mt-2 text-3xl font-semibold text-gray-900">
            Edit Product
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Update product details, pricing, variants and stock.
          </p>
        </div>

        {loading && (
          <div className="rounded-xl border border-gray-200 bg-white p-10 text-center text-sm text-gray-500">
            Loading product...
          </div>
        )}

        {!loading && error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">
            {error}
          </div>
        )}

        {!loading && product && (
          <ProductForm
            key={id}
            initialData={product}
            productId={id}
          />
        )}
      </div>
    </main>
  );
}