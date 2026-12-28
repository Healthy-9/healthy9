
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";

interface InventoryItem {
  productId: string;
  productName: string;
  productSlug: string;
  category: string;
  image: string;
  variantId: string;
  variantName: string;
  sku: string;
  stock: number;
  isActive: boolean;
}

interface InventorySummary {
  totalVariants: number;
  totalStock: number;
  lowStock: number;
  outOfStock: number;
}

type StockAction = "add" | "decrease";

export default function InventoryPage() {
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [summary, setSummary] = useState<InventorySummary>({
    totalVariants: 0,
    totalStock: 0,
    lowStock: 0,
    outOfStock: 0,
  });

  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [action, setAction] = useState<StockAction>("add");
  const [quantity, setQuantity] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const fetchInventory = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/admin/inventory", {
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to load inventory.");
      }

      setInventory(data.inventory || []);
      setSummary(data.summary);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchInventory();
  }, [fetchInventory]);

  const openStockDialog = (
    item: InventoryItem,
    selectedAction: StockAction
  ) => {
    setSelectedItem(item);
    setAction(selectedAction);
    setQuantity("");
    setError("");
    setMessage("");
  };

  const closeStockDialog = () => {
    if (saving) return;

    setSelectedItem(null);
    setQuantity("");
  };

  const updateStock = async () => {
    if (!selectedItem) return;

    const amount = Number(quantity);

    if (
      quantity.trim() === "" ||
      !Number.isSafeInteger(amount) ||
      amount <= 0
    ) {
      setError("Enter a valid positive whole number.");
      return;
    }

    if (action === "decrease" && amount > selectedItem.stock) {
      setError(`Available stock is only ${selectedItem.stock}.`);
      return;
    }

    try {
      setSaving(true);
      setError("");
      setMessage("");

      const response = await fetch("/api/admin/inventory/update", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productId: selectedItem.productId,
          variantId: selectedItem.variantId,
          quantity: amount,
          action,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to update stock.");
      }

      setMessage(
        action === "add"
          ? `${amount} units added. New stock: ${data.stock}.`
          : `${amount} units decreased. New stock: ${data.stock}.`
      );

      setSelectedItem(null);
      setQuantity("");

      await fetchInventory();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to update stock."
      );
    } finally {
      setSaving(false);
    }
  };

  const filteredInventory = inventory.filter((item) => {
    const query = search.toLowerCase().trim();

    const matchesSearch =
      item.productName.toLowerCase().includes(query) ||
      item.variantName.toLowerCase().includes(query) ||
      item.sku.toLowerCase().includes(query);

    const matchesFilter =
      filter === "all" ||
      (filter === "low" && item.stock > 0 && item.stock <= 5) ||
      (filter === "out" && item.stock === 0) ||
      (filter === "available" && item.stock > 5);

    return matchesSearch && matchesFilter;
  });

  const getStatus = (stock: number) => {
    if (stock === 0) {
      return {
        label: "Out of Stock",
        className: "bg-red-50 text-red-700",
      };
    }

    if (stock <= 5) {
      return {
        label: "Low Stock",
        className: "bg-yellow-50 text-yellow-700",
      };
    }

    return {
      label: "In Stock",
      className: "bg-green-50 text-green-700",
    };
  };

  return (
    <main className="min-h-screen bg-[#f7f8f6] px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-7xl">

        <Link
          href="/healthy9-control-panel/dashboard"
          className="text-sm text-[#547b65] hover:underline"
        >
          ← Back to Dashboard
        </Link>

        <div className="mt-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#78917f]">
              Store Management
            </p>

            <h1 className="mt-2 text-3xl font-semibold text-gray-900">
              Inventory Management
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Monitor and manage product variant stock.
            </p>
          </div>

          <button
            onClick={fetchInventory}
            className="rounded-lg border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
          >
            Refresh Inventory
          </button>
        </div>

        {/* SUMMARY */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Total Stock Units", value: summary.totalStock },
            { label: "Total Variants", value: summary.totalVariants },
            { label: "Low Stock", value: summary.lowStock },
            { label: "Out of Stock", value: summary.outOfStock },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-gray-200 bg-white p-5"
            >
              <p className="text-sm text-gray-500">{item.label}</p>
              <p className="mt-3 text-3xl font-semibold text-gray-900">
                {loading ? "—" : item.value}
              </p>
            </div>
          ))}
        </div>

        {message && (
          <div className="mt-6 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
            {message}
          </div>
        )}

        {error && !selectedItem && (
          <div className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* SEARCH */}
        <div className="mt-8 rounded-xl border border-gray-200 bg-white p-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-xs font-semibold text-gray-600">
                Search Product
              </label>

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search product, variant or SKU..."
                className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#78917f]"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-gray-600">
                Stock Status
              </label>

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#78917f]"
              >
                <option value="all">All Variants</option>
                <option value="available">In Stock</option>
                <option value="low">Low Stock (1–5)</option>
                <option value="out">Out of Stock</option>
              </select>
            </div>
          </div>
        </div>

        {/* INVENTORY TABLE */}
        <div className="mt-7 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">
            Product Stock
          </h2>

          <p className="text-sm text-gray-500">
            {filteredInventory.length} variants
          </p>
        </div>

        <div className="mt-4 overflow-hidden rounded-xl border border-gray-200 bg-white">
          {loading ? (
            <div className="py-20 text-center text-sm text-gray-500">
              Loading inventory...
            </div>
          ) : filteredInventory.length === 0 ? (
            <div className="py-20 text-center text-sm text-gray-500">
              No inventory items found.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[950px] text-left">
                <thead className="border-b border-gray-200 bg-[#fafbf9]">
                  <tr>
                    {[
                      "Product",
                      "Variant",
                      "SKU",
                      "Current Stock",
                      "Status",
                      "Actions",
                    ].map((heading) => (
                      <th
                        key={heading}
                        className="px-5 py-4 text-xs font-semibold uppercase text-gray-500"
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {filteredInventory.map((item) => {
                    const status = getStatus(item.stock);

                    return (
                      <tr key={item.variantId} className="hover:bg-[#fafbf9]">
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#f7f8f6]">
                              {item.image ? (
                                <img
                                  src={item.image}
                                  alt={item.productName}
                                  className="h-full w-full object-cover"
                                />
                              ) : (
                                <span>📦</span>
                              )}
                            </div>

                            <div>
                              <p className="font-semibold text-gray-800">
                                {item.productName}
                              </p>
                              <p className="mt-1 text-xs text-gray-400">
                                {item.category}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-5 py-4 text-sm text-gray-700">
                          {item.variantName}
                        </td>

                        <td className="px-5 py-4 text-xs text-gray-500">
                          {item.sku}
                        </td>

                        <td className="px-5 py-4 text-lg font-semibold text-gray-800">
                          {item.stock}
                        </td>

                        <td className="px-5 py-4">
                          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${status.className}`}>
                            {status.label}
                          </span>

                          {!item.isActive && (
                            <p className="mt-1 text-xs text-gray-400">
                              Variant inactive
                            </p>
                          )}
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            <button
                              disabled={!item.isActive}
                              onClick={() => openStockDialog(item, "add")}
                              className="rounded-md bg-green-50 px-3 py-2 text-xs font-semibold text-green-700 hover:bg-green-100 disabled:opacity-40"
                            >
                              + Add
                            </button>

                            <button
                              disabled={!item.isActive || item.stock === 0}
                              onClick={() => openStockDialog(item, "decrease")}
                              className="rounded-md bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-40"
                            >
                              − Decrease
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

        {/* STOCK UPDATE MODAL */}
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

              <h2 className="text-xl font-semibold text-gray-900">
                {action === "add" ? "Add Stock" : "Decrease Stock"}
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                {selectedItem.productName} – {selectedItem.variantName}
              </p>

              <div className="mt-5 rounded-lg bg-[#f7f8f6] p-4">
                <p className="text-xs text-gray-500">Current Stock</p>
                <p className="mt-1 text-2xl font-semibold text-gray-900">
                  {selectedItem.stock} units
                </p>
              </div>

              <label className="mt-5 block text-sm font-medium text-gray-700">
                {action === "add" ? "Quantity to Add" : "Quantity to Decrease"}
              </label>

              <input
                type="number"
                min="1"
                step="1"
                max={action === "decrease" ? selectedItem.stock : undefined}
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="Enter quantity"
                className="mt-2 w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#78917f]"
              />

              {quantity.trim() !== "" &&
                Number.isSafeInteger(Number(quantity)) &&
                Number(quantity) > 0 && (
                  <div className="mt-4 rounded-lg border border-gray-100 p-4">
                    <p className="text-xs text-gray-500">New Stock</p>
                    <p className="mt-1 text-xl font-semibold text-gray-900">
                      {action === "add"
                        ? selectedItem.stock + Number(quantity)
                        : selectedItem.stock - Number(quantity)}{" "}
                      units
                    </p>
                  </div>
                )}

              {error && (
                <p className="mt-3 text-sm text-red-600">{error}</p>
              )}

              <div className="mt-6 flex gap-3">
                <button
                  disabled={saving}
                  onClick={closeStockDialog}
                  className="flex-1 rounded-lg border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  disabled={saving}
                  onClick={updateStock}
                  className={`flex-1 rounded-lg px-4 py-3 text-sm font-semibold text-white disabled:opacity-50 ${
                    action === "add"
                      ? "bg-[#173c32] hover:bg-[#245443]"
                      : "bg-red-600 hover:bg-red-700"
                  }`}
                >
                  {saving
                    ? "Saving..."
                    : action === "add"
                    ? "Add Stock"
                    : "Decrease Stock"}
                </button>
              </div>

            </div>
          </div>
        )}

        <p className="mt-5 text-xs text-gray-400">
          Stock is managed independently for each product variant.
        </p>

      </div>
    </main>
  );
}
