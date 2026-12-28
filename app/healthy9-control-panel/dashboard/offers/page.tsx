
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

interface Offer {
    _id: string;
    name: string;
    discountPercent: number;
    scope: "global" | "selected";
    status: "active" | "inactive";
    startAt?: string | null;
    endAt?: string | null;
    createdAt?: string;
}

interface ProductVariant {
    _id: string;
    name: string;
    sku: string;
    originalPrice: number;
    stock: number;
    isActive: boolean;
    offerId?: string | { _id: string } | null;
}

interface Product {
    _id: string;
    name: string;
    slug: string;
    variants: ProductVariant[];
}

const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition focus:border-gray-900";

const buttonClass =
    "rounded-lg px-4 py-2.5 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50";

function getOfferId(value: ProductVariant["offerId"]) {
    if (!value) return "";
    return typeof value === "string" ? value : value._id;
}

function formatPrice(pence: number) {
    return new Intl.NumberFormat("en-GB", {
        style: "currency",
        currency: "GBP",
    }).format(pence / 100);
}

function formatDate(value?: string | null) {
    if (!value) return "No date limit";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "Invalid date";

    return date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
}

export default function OffersPage() {
    const [offers, setOffers] = useState<Offer[]>([]);
    const [products, setProducts] = useState<Product[]>([]);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [assigning, setAssigning] = useState(false);

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const [editingOfferId, setEditingOfferId] = useState<string | null>(
        null
    );

    const [name, setName] = useState("");
    const [discountPercent, setDiscountPercent] = useState("20");
    const [scope, setScope] = useState<"global" | "selected">("selected");
    const [status, setStatus] = useState<"active" | "inactive">("inactive");
    const [startAt, setStartAt] = useState("");
    const [endAt, setEndAt] = useState("");

    const [selectedOfferId, setSelectedOfferId] = useState("");
    const [selectedProductId, setSelectedProductId] = useState("");
    const [selectedVariantIds, setSelectedVariantIds] = useState<string[]>(
        []
    );

    const selectedProduct = useMemo(
        () => products.find((product) => product._id === selectedProductId),
        [products, selectedProductId]
    );

    const selectedOffer = useMemo(
        () => offers.find((offer) => offer._id === selectedOfferId),
        [offers, selectedOfferId]
    );

    const loadData = useCallback(async () => {
        setLoading(true);
        setError("");

        try {
            const [offersResponse, productsResponse] = await Promise.all([
                fetch("/api/admin/offers", { cache: "no-store" }),
                fetch("/api/admin/products", { cache: "no-store" }),
            ]);

            // const offersData = await offersResponse.json();
            // const productsData = await productsResponse.json();

            const offersText = await offersResponse.text();
            const productsText = await productsResponse.text();

            console.log("Offers API:", offersResponse.status, offersText);
            console.log("Products API:", productsResponse.status, productsText);

            const offersData = offersText ? JSON.parse(offersText) : {};
            const productsData = productsText ? JSON.parse(productsText) : {};

            if (!offersResponse.ok || !offersData.success) {
                throw new Error(offersData.message || "Unable to load offers.");
            }

            if (!productsResponse.ok || !productsData.success) {
                throw new Error(
                    productsData.message || "Unable to load products."
                );
            }

            setOffers(offersData.offers || []);
            setProducts(productsData.products || []);
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Something went wrong."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void loadData();
    }, [loadData]);

    function resetForm() {
        setEditingOfferId(null);
        setName("");
        setDiscountPercent("20");
        setScope("selected");
        setStatus("inactive");
        setStartAt("");
        setEndAt("");
    }

    function editOffer(offer: Offer) {
        setEditingOfferId(offer._id);
        setName(offer.name);
        setDiscountPercent(String(offer.discountPercent));
        setScope(offer.scope);
        setStatus(offer.status);

        setStartAt(
            offer.startAt
                ? new Date(offer.startAt).toISOString().slice(0, 16)
                : ""
        );

        setEndAt(
            offer.endAt
                ? new Date(offer.endAt).toISOString().slice(0, 16)
                : ""
        );

        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    async function saveOffer(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setSaving(true);
        setMessage("");
        setError("");

        try {
            const payload = {
                name: name.trim(),
                discountPercent: Number(discountPercent),
                scope,
                status,
                startAt: startAt ? new Date(startAt).toISOString() : null,
                endAt: endAt ? new Date(endAt).toISOString() : null,
            };

            const url = editingOfferId
                ? `/api/admin/offers/${editingOfferId}`
                : "/api/admin/offers";

            const response = await fetch(url, {
                method: editingOfferId ? "PATCH" : "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Unable to save offer.");
            }

            setMessage(
                editingOfferId
                    ? "Offer updated successfully."
                    : "Offer created successfully."
            );

            resetForm();
            await loadData();
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Unable to save offer."
            );
        } finally {
            setSaving(false);
        }
    }

    async function toggleOfferStatus(offer: Offer) {
        setError("");
        setMessage("");

        try {
            const nextStatus =
                offer.status === "active" ? "inactive" : "active";

            const response = await fetch(`/api/admin/offers/${offer._id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status: nextStatus }),
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Unable to update offer status.");
            }

            setMessage(`Offer ${nextStatus === "active" ? "activated" : "deactivated"}.`);
            await loadData();
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Unable to update offer."
            );
        }
    }

    async function deleteOffer(offer: Offer) {
        const confirmed = window.confirm(
            `Delete "${offer.name}"? This cannot be undone.`
        );

        if (!confirmed) return;

        setError("");
        setMessage("");

        try {
            const response = await fetch(`/api/admin/offers/${offer._id}`, {
                method: "DELETE",
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Unable to delete offer.");
            }

            setMessage("Offer deleted successfully.");

            if (editingOfferId === offer._id) resetForm();
            if (selectedOfferId === offer._id) {
                setSelectedOfferId("");
                setSelectedVariantIds([]);
            }

            await loadData();
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Unable to delete offer."
            );
        }
    }

    function toggleVariant(variantId: string) {
        setSelectedVariantIds((current) =>
            current.includes(variantId)
                ? current.filter((id) => id !== variantId)
                : [...current, variantId]
        );
    }

    async function assignOffer() {
        if (!selectedOffer || !selectedProductId || selectedVariantIds.length === 0) {
            setError("Select an offer, product and at least one variant.");
            return;
        }

        if (selectedOffer.scope !== "selected") {
            setError("Only selected offers can be assigned manually.");
            return;
        }

        setAssigning(true);
        setError("");
        setMessage("");

        try {
            const response = await fetch(
                `/api/admin/offers/${selectedOfferId}/assign`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        productId: selectedProductId,
                        variantIds: selectedVariantIds,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Unable to assign offer.");
            }

            setMessage("Offer assigned to selected variants.");
            setSelectedVariantIds([]);
            await loadData();
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Unable to assign offer."
            );
        } finally {
            setAssigning(false);
        }
    }

    async function removeOfferFromVariants() {
        if (!selectedOffer || !selectedProductId || selectedVariantIds.length === 0) {
            setError("Select an offer, product and at least one variant.");
            return;
        }

        setAssigning(true);
        setError("");
        setMessage("");

        try {
            const response = await fetch(
                `/api/admin/offers/${selectedOfferId}/assign`,
                {
                    method: "DELETE",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        productId: selectedProductId,
                        variantIds: selectedVariantIds,
                    }),
                }
            );

            const responseText = await response.text();

            let data: {
                success?: boolean;
                message?: string;
            };

            try {
                data = responseText
                    ? JSON.parse(responseText)
                    : {};
            } catch {
                throw new Error(
                    `API returned invalid response. HTTP Status: ${response.status}. Response: ${responseText.slice(0, 300)}`
                );
            }

            if (!response.ok || !data.success) {
                throw new Error(
                    data.message || `Unable to assign offer. HTTP Status: ${response.status}`
                );
            }

            setMessage("Offer removed from selected variants.");
            setSelectedVariantIds([]);
            await loadData();
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Unable to remove offer."
            );
        } finally {
            setAssigning(false);
        }
    }

    const selectedOfferVariants =
        selectedProduct?.variants.filter((variant) =>
            selectedVariantIds.includes(variant._id)
        ) || [];

    return (
        <main className="mx-auto w-full max-w-7xl space-y-8 p-4 sm:p-6 lg:p-8">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">
                        Healthy9 Control Panel
                    </p>
                    <h1 className="mt-1 text-2xl font-bold text-gray-900">
                        Offers Management
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Create discounts and manage product offer assignments.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => void loadData()}
                    className={`${buttonClass} border border-gray-300 bg-white text-gray-700 hover:bg-gray-50`}
                >
                    Refresh Data
                </button>
            </div>

            {message && (
                <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
                    {message}
                </div>
            )}

            {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                </div>
            )}

            {/* CREATE / EDIT OFFER */}

            <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="mb-5 flex items-center justify-between gap-3">
                    <div>
                        <h2 className="text-lg font-semibold text-gray-900">
                            {editingOfferId ? "Edit Offer" : "Create New Offer"}
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Set the offer name, discount and validity.
                        </p>
                    </div>

                    {editingOfferId && (
                        <button
                            type="button"
                            onClick={resetForm}
                            className="text-sm font-medium text-gray-600 underline"
                        >
                            Cancel Edit
                        </button>
                    )}
                </div>

                <form onSubmit={saveOffer} className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                Offer Name
                            </label>
                            <input
                                className={inputClass}
                                value={name}
                                onChange={(event) => setName(event.target.value)}
                                placeholder="Example: New Year Sale"
                                maxLength={100}
                                required
                            />
                        </div>

                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                Discount Percentage
                            </label>
                            <div className="relative">
                                <input
                                    className={`${inputClass} pr-10`}
                                    type="number"
                                    min="1"
                                    max="99"
                                    step="0.01"
                                    value={discountPercent}
                                    onChange={(event) =>
                                        setDiscountPercent(event.target.value)
                                    }
                                    required
                                />
                                <span className="absolute right-3 top-2.5 text-sm text-gray-500">
                                    %
                                </span>
                            </div>
                        </div>

                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                Offer Type
                            </label>
                            <select
                                className={inputClass}
                                value={scope}
                                onChange={(event) =>
                                    setScope(event.target.value as "global" | "selected")
                                }
                            >
                                <option value="selected">Selected Products / Variants</option>
                                <option value="global">Global - All Eligible Products</option>
                            </select>
                            <p className="mt-1 text-xs text-gray-500">
                                Selected offers must be assigned to variants separately.
                            </p>
                        </div>

                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                Initial Status
                            </label>
                            <select
                                className={inputClass}
                                value={status}
                                onChange={(event) =>
                                    setStatus(event.target.value as "active" | "inactive")
                                }
                            >
                                <option value="inactive">Inactive</option>
                                <option value="active">Active</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                Start Date (Optional)
                            </label>
                            <input
                                className={inputClass}
                                type="datetime-local"
                                value={startAt}
                                onChange={(event) => setStartAt(event.target.value)}
                            />
                        </div>

                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                End Date (Optional)
                            </label>
                            <input
                                className={inputClass}
                                type="datetime-local"
                                value={endAt}
                                onChange={(event) => setEndAt(event.target.value)}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={saving}
                        className={`${buttonClass} bg-gray-900 text-white hover:bg-gray-700`}
                    >
                        {saving
                            ? "Saving..."
                            : editingOfferId
                                ? "Update Offer"
                                : "Create Offer"}
                    </button>
                </form>
            </section>

            {/* OFFERS LIST */}

            <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                <div className="border-b border-gray-200 p-5">
                    <h2 className="text-lg font-semibold text-gray-900">
                        All Offers
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        {offers.length} offer{offers.length === 1 ? "" : "s"} found.
                    </p>
                </div>

                {loading ? (
                    <div className="p-8 text-center text-sm text-gray-500">
                        Loading offers...
                    </div>
                ) : offers.length === 0 ? (
                    <div className="p-8 text-center text-sm text-gray-500">
                        No offers created yet.
                    </div>
                ) : (
                    <div className="divide-y divide-gray-100">
                        {offers.map((offer) => (
                            <div
                                key={offer._id}
                                className="flex flex-col justify-between gap-4 p-5 lg:flex-row lg:items-center"
                            >
                                <div className="min-w-0">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h3 className="font-semibold text-gray-900">
                                            {offer.name}
                                        </h3>

                                        <span
                                            className={`rounded-full px-2.5 py-1 text-xs font-medium ${offer.status === "active"
                                                ? "bg-green-100 text-green-700"
                                                : "bg-gray-100 text-gray-600"
                                                }`}
                                        >
                                            {offer.status}
                                        </span>

                                        <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
                                            {offer.scope === "global" ? "Global" : "Selected"}
                                        </span>
                                    </div>

                                    <p className="mt-1 text-2xl font-bold text-gray-900">
                                        {offer.discountPercent}% OFF
                                    </p>

                                    <p className="mt-1 text-xs text-gray-500">
                                        {formatDate(offer.startAt)} – {formatDate(offer.endAt)}
                                    </p>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    <button
                                        type="button"
                                        onClick={() => editOffer(offer)}
                                        className={`${buttonClass} border border-gray-300 text-gray-700 hover:bg-gray-50`}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => void toggleOfferStatus(offer)}
                                        className={`${buttonClass} border border-gray-300 text-gray-700 hover:bg-gray-50`}
                                    >
                                        {offer.status === "active" ? "Deactivate" : "Activate"}
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => void deleteOffer(offer)}
                                        className={`${buttonClass} border border-red-200 text-red-600 hover:bg-red-50`}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {/* SELECTED OFFER ASSIGNMENT */}

            <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="mb-5">
                    <h2 className="text-lg font-semibold text-gray-900">
                        Assign Offer to Products
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Select a selected offer, choose a product and assign it to
                        specific variants.
                    </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            Select Offer
                        </label>
                        <select
                            className={inputClass}
                            value={selectedOfferId}
                            onChange={(event) => {
                                setSelectedOfferId(event.target.value);
                                setSelectedVariantIds([]);
                            }}
                        >
                            <option value="">Choose an offer</option>
                            {offers
                                .filter((offer) => offer.scope === "selected")
                                .map((offer) => (
                                    <option key={offer._id} value={offer._id}>
                                        {offer.name} ({offer.discountPercent}%)
                                    </option>
                                ))}
                        </select>
                    </div>

                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            Select Product
                        </label>
                        <select
                            className={inputClass}
                            value={selectedProductId}
                            onChange={(event) => {
                                setSelectedProductId(event.target.value);
                                setSelectedVariantIds([]);
                            }}
                        >
                            <option value="">Choose a product</option>
                            {products.map((product) => (
                                <option key={product._id} value={product._id}>
                                    {product.name}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {selectedProduct && (
                    <div className="mt-5">
                        <h3 className="mb-3 text-sm font-semibold text-gray-800">
                            Select Variants
                        </h3>

                        <div className="space-y-2">
                            {selectedProduct.variants.map((variant) => {
                                const assignedOfferId = getOfferId(variant.offerId);
                                const assignedOffer = offers.find(
                                    (offer) => offer._id === assignedOfferId
                                );

                                const checked = selectedVariantIds.includes(variant._id);

                                return (
                                    <label
                                        key={variant._id}
                                        className="flex cursor-pointer flex-col gap-2 rounded-lg border border-gray-200 p-3 sm:flex-row sm:items-center sm:justify-between"
                                    >
                                        <div className="flex items-start gap-3">
                                            <input
                                                type="checkbox"
                                                className="mt-1 h-4 w-4 accent-gray-900"
                                                checked={checked}
                                                onChange={() => toggleVariant(variant._id)}
                                            />

                                            <div>
                                                <p className="text-sm font-medium text-gray-900">
                                                    {variant.name}
                                                </p>
                                                <p className="mt-0.5 text-xs text-gray-500">
                                                    SKU: {variant.sku} · Stock: {variant.stock}
                                                </p>
                                                <p className="mt-0.5 text-xs text-gray-500">
                                                    Original price: {formatPrice(variant.originalPrice)}
                                                </p>
                                            </div>
                                        </div>

                                        <span className="text-xs text-gray-500">
                                            {assignedOffer
                                                ? `Assigned: ${assignedOffer.name}`
                                                : assignedOfferId
                                                    ? "Assigned to another offer"
                                                    : "No selected offer"}
                                        </span>
                                    </label>
                                );
                            })}
                        </div>

                        <div className="mt-4 flex flex-wrap gap-2">
                            <button
                                type="button"
                                disabled={
                                    assigning ||
                                    !selectedOffer ||
                                    selectedOffer.scope !== "selected" ||
                                    selectedVariantIds.length === 0
                                }
                                onClick={() => void assignOffer()}
                                className={`${buttonClass} bg-gray-900 text-white hover:bg-gray-700`}
                            >
                                {assigning ? "Please wait..." : "Assign Offer"}
                            </button>

                            <button
                                type="button"
                                disabled={
                                    assigning ||
                                    !selectedOffer ||
                                    selectedVariantIds.length === 0
                                }
                                onClick={() => void removeOfferFromVariants()}
                                className={`${buttonClass} border border-red-200 text-red-600 hover:bg-red-50`}
                            >
                                Remove Offer
                            </button>
                        </div>

                        {selectedVariantIds.length > 0 && (
                            <p className="mt-2 text-xs text-gray-500">
                                {selectedVariantIds.length} variant(s) selected.
                            </p>
                        )}

                        {selectedOfferVariants.length > 0 && (
                            <p className="mt-1 text-xs text-gray-500">
                                Selected variants will be checked against existing assignments
                                before the offer is saved.
                            </p>
                        )}
                    </div>
                )}
            </section>
        </main>
    );
}
