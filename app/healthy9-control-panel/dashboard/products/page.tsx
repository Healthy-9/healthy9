
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";

interface ProductVariant {
  name?: string;
  originalPrice?: number;
  salePrice?: number;
  stock?: number;
  isActive?: boolean;
}

interface Product {
  _id: string;
  name: string;
  slug: string;
  category?: string;
  images?: unknown[];
  variants?: ProductVariant[];
  status: "draft" | "active" | "archived";
  createdAt?: string;
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const params = new URLSearchParams();

      if (search.trim()) {
        params.set("search", search.trim());
      }

      if (status !== "all") {
        params.set("status", status);
      }

      const response = await fetch(
        `/api/admin/products?${params.toString()}`,
        { cache: "no-store" }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to load products.");
      }

      setProducts(data.products || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }, [search, status]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleDelete = async (product: Product) => {
    const confirmed = window.confirm(
      `Are you sure you want to archive "${product.name}"?`
    );

    if (!confirmed) return;

    try {
      setDeletingId(product._id);
      setError("");

      const response = await fetch(
        `/api/admin/products/${product._id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to archive product.");
      }

      await fetchProducts();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to archive product."
      );
    } finally {
      setDeletingId(null);
    }
  };

  const getPrice = (product: Product) => {
    const prices = (product.variants || [])
      .filter((variant) => variant.isActive !== false)
      .map((variant) => variant.salePrice ?? variant.originalPrice)
      .filter(
        (price): price is number =>
          typeof price === "number" && price >= 0
      );

    if (!prices.length) return null;

    return Math.min(...prices);
  };

  const getStock = (product: Product) => {
    return (product.variants || []).reduce(
      (total, variant) => total + (variant.stock || 0),
      0
    );
  };

  const getImage = (product: Product) => {
    const image = product.images?.[0];

    if (typeof image === "string") return image;

    if (image && typeof image === "object") {
      const item = image as Record<string, unknown>;

      if (typeof item.url === "string") return item.url;
      if (typeof item.src === "string") return item.src;
    }

    return "";
  };

  const formatPrice = (price: number | null) => {
    if (price === null) return "—";

    return new Intl.NumberFormat("en-GB", {
      style: "currency",
      currency: "GBP",
    }).format(price / 100);
  };

  return (
    <main className="min-h-screen bg-[#f7f8f6] px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-7xl">

        {/* BACK AND HEADER */}
        <Link
          href="/healthy9-control-panel/dashboard"
          className="text-sm text-[#547b65] hover:underline"
        >
          ← Back to Dashboard
        </Link>

        <div className="mt-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#78917f]">
              Product Management
            </p>

            <h1 className="mt-2 text-3xl font-semibold text-gray-900">
              All Products
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              View, edit and manage all your store products.
            </p>
          </div>

          <Link
            href="/healthy9-control-panel/dashboard/products/new"
            className="inline-flex items-center justify-center rounded-lg bg-[#173c32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#245443]"
          >
            + Add New Product
          </Link>
        </div>

        {/* FILTERS */}
        <div className="mt-8 rounded-xl border border-gray-200 bg-white p-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-[1fr_220px_auto]">

            <form
              onSubmit={(e) => {
                e.preventDefault();
                fetchProducts();
              }}
            >
              <label className="mb-2 block text-xs font-semibold text-gray-600">
                Search Products
              </label>

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by product name, slug or category..."
                className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#78917f]"
              />
            </form>

            <div>
              <label className="mb-2 block text-xs font-semibold text-gray-600">
                Product Status
              </label>

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#78917f]"
              >
                <option value="all">All Products</option>
                <option value="active">Active</option>
                <option value="draft">Draft</option>
                <option value="archived">Archived</option>
              </select>
            </div>

            <div className="flex items-end">
              <button
                type="button"
                onClick={fetchProducts}
                className="w-full rounded-lg border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 md:w-auto"
              >
                Search
              </button>
            </div>

          </div>
        </div>

        {/* ERROR */}
        {error && (
          <div className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* PRODUCT COUNT */}
        <div className="mt-7 flex items-center justify-between">
          <p className="text-sm font-medium text-gray-700">
            Products ({products.length})
          </p>

          <button
            onClick={fetchProducts}
            className="text-sm font-medium text-[#547b65] hover:underline"
          >
            Refresh
          </button>
        </div>

        {/* PRODUCTS TABLE */}
        <div className="mt-4 overflow-hidden rounded-xl border border-gray-200 bg-white">

          {loading ? (
            <div className="py-20 text-center text-sm text-gray-500">
              Loading products...
            </div>
          ) : products.length === 0 ? (
            <div className="py-20 text-center">
              <div className="text-4xl">🛍️</div>

              <h3 className="mt-4 font-semibold text-gray-800">
                No products found
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Try changing your search or add a new product.
              </p>

              <Link
                href="/healthy9-control-panel/dashboard/products/new"
                className="mt-5 inline-block rounded-lg bg-[#173c32] px-5 py-3 text-sm font-semibold text-white"
              >
                Add New Product
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left">

                <thead className="border-b border-gray-200 bg-[#fafbf9]">
                  <tr>
                    <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Product
                    </th>

                    <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Category
                    </th>

                    <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Variants
                    </th>

                    <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Price
                    </th>

                    <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Stock
                    </th>

                    <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Status
                    </th>

                    <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">

                  {products.map((product) => {
                    const image = getImage(product);
                    const price = getPrice(product);
                    const stock = getStock(product);

                    return (
                      <tr
                        key={product._id}
                        className="transition hover:bg-[#fafbf9]"
                      >
                        {/* PRODUCT */}
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">

                            <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-gray-100 bg-[#f7f8f6]">
                              {image ? (
                                <img
                                  src={image}
                                  alt={product.name}
                                  className="h-full w-full object-cover"
                                />
                              ) : (
                                <span className="text-2xl">📦</span>
                              )}
                            </div>

                            <div>
                              <p className="font-semibold text-gray-800">
                                {product.name}
                              </p>

                              <p className="mt-1 text-xs text-gray-400">
                                {product.slug}
                              </p>
                            </div>

                          </div>
                        </td>

                        {/* CATEGORY */}
                        <td className="px-5 py-4 text-sm text-gray-600">
                          {product.category || "—"}
                        </td>

                        {/* VARIANTS */}
                        <td className="px-5 py-4 text-sm text-gray-600">
                          {product.variants?.length || 0}
                        </td>

                        {/* PRICE */}
                        <td className="px-5 py-4 text-sm font-semibold text-gray-800">
                          {formatPrice(price)}
                        </td>

                        {/* STOCK */}
                        <td className="px-5 py-4 text-sm text-gray-600">
                          {stock}
                        </td>

                        {/* STATUS */}
                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                              product.status === "active"
                                ? "bg-green-50 text-green-700"
                                : product.status === "draft"
                                ? "bg-yellow-50 text-yellow-700"
                                : "bg-gray-100 text-gray-600"
                            }`}
                          >
                            {product.status}
                          </span>
                        </td>

                        {/* ACTIONS */}
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3 text-sm">

                            <Link
                              href={`/shop/${product.slug}`}
                              target="_blank"
                              className="font-medium text-[#547b65] hover:underline"
                            >
                              View
                            </Link>

                            <Link
                              href={`/healthy9-control-panel/dashboard/products/${product._id}`}
                              className="font-medium text-blue-600 hover:underline"
                            >
                              Edit
                            </Link>

                            <button
                              type="button"
                              disabled={
                                deletingId === product._id ||
                                product.status === "archived"
                              }
                              onClick={() => handleDelete(product)}
                              className="font-medium text-red-600 hover:underline disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              {deletingId === product._id
                                ? "Archiving..."
                                : "Delete"}
                            </button>

                          </div>
                        </td>
                      </tr>
                    );
                  })}

                </tbody>
              </table>
            </div>
          )}

        </div>

        {/* FOOTER NOTE */}
        <p className="mt-5 text-xs text-gray-400">
          Deleting a product archives it instead of permanently removing it
          from the database.
        </p>

      </div>
    </main>
  );
}
