
"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    ArrowLeft,
    Minus,
    Plus,
    ShoppingBag,
    Trash2,
    Loader2,
    ShoppingCart,
} from "lucide-react";

interface AppliedOffer {
    id: string;
    name: string;
    scope: "global" | "selected";
}

interface CartItem {
    productId: string;
    variantId: string;
    name: string;
    slug: string;
    image?: string;
    variantName: string;
    sku: string;
    quantity: number;
    stock: number;
    originalPrice: number;
    discountPercent: number;
    discountAmount: number;
    sellingPrice: number;
    appliedOffer: AppliedOffer | null;
    lineSubtotal: number;
    lineDiscount: number;
    lineTotal: number;
}

interface CartSummary {
    subtotal: number;
    discount: number;
    total: number;
    totalQuantity: number;
}

const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-GB", {
        style: "currency",
        currency: "GBP",
    }).format(price / 100);

export default function CartPage() {
    const [items, setItems] = useState<CartItem[]>([]);
    const [summary, setSummary] = useState<CartSummary>({
        subtotal: 0,
        discount: 0,
        total: 0,
        totalQuantity: 0,
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [updatingVariant, setUpdatingVariant] = useState<string | null>(
        null
    );
    const [removingVariant, setRemovingVariant] = useState<string | null>(
        null
    );
    const [notice, setNotice] = useState("");

    const loadCart = useCallback(async () => {
        try {
            setError("");

            const response = await fetch("/api/cart", {
                method: "GET",
                cache: "no-store",
            });

            const result = await response.json();

            if (response.status === 401) {
                throw new Error("Please sign in to view your cart.");
            }

            if (!response.ok || !result.success) {
                throw new Error(result.message || "Unable to load your cart.");
            }

            setItems(result.items || []);
            setSummary(
                result.summary || {
                    subtotal: 0,
                    discount: 0,
                    total: 0,
                    totalQuantity: 0,
                }
            );
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadCart();
    }, [loadCart]);

    const updateQuantity = async (
        variantId: string,
        quantity: number
    ) => {
        if (quantity < 1) return;

        setUpdatingVariant(variantId);
        setNotice("");
        setError("");

        try {
            const response = await fetch(
                `/api/cart/${encodeURIComponent(variantId)}`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ quantity }),
                }
            );

            const result = await response.json();

            if (response.status === 401) {
                throw new Error("Please sign in to update your cart.");
            }

            if (!response.ok || !result.success) {
                throw new Error(
                    result.message || "Unable to update quantity."
                );
            }

            await loadCart();
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to update quantity."
            );
        } finally {
            setUpdatingVariant(null);
        }
    };

    const removeItem = async (variantId: string) => {
        setRemovingVariant(variantId);
        setNotice("");
        setError("");

        try {
            const response = await fetch(
                `/api/cart/${encodeURIComponent(variantId)}`,
                {
                    method: "DELETE",
                }
            );

            const result = await response.json();

            if (response.status === 401) {
                throw new Error("Please sign in to update your cart.");
            }

            if (!response.ok || !result.success) {
                throw new Error(
                    result.message || "Unable to remove product."
                );
            }

            setNotice("Product removed from your cart.");
            await loadCart();
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to remove product."
            );
        } finally {
            setRemovingVariant(null);
        }
    };

    if (loading) {
        return (
            <main className="flex min-h-[60vh] items-center justify-center bg-[#f8f8f4]">
                <div className="flex items-center gap-3 text-sm text-[#69716a]">
                    <Loader2 size={20} className="animate-spin" />
                    Loading your cart...
                </div>
            </main>
        );
    }

    if (error && items.length === 0) {
        return (
            <main className="flex min-h-[60vh] flex-col items-center justify-center bg-[#f8f8f4] px-6 text-center">
                <ShoppingCart size={42} className="text-[#819080]" />

                <h1 className="mt-5 font-serif text-3xl">
                    Unable to load cart
                </h1>

                <p className="mt-3 max-w-md text-sm leading-7 text-[#69716a]">
                    {error}
                </p>

                <button
                    onClick={() => {
                        setLoading(true);
                        loadCart();
                    }}
                    className="mt-7 bg-[#065617] px-7 py-3 text-sm font-semibold text-white"
                >
                    Try again
                </button>

                <Link
                    href="/shop"
                    className="mt-4 text-sm font-medium text-[#065617]"
                >
                    Continue shopping
                </Link>
            </main>
        );
    }

    if (items.length === 0) {
        return (
            <main className="flex min-h-[65vh] flex-col items-center justify-center bg-[#f8f8f4] px-6 text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#e8ede4]">
                    <ShoppingBag size={34} className="text-[#065617]" />
                </div>

                <h1 className="mt-7 font-serif text-3xl md:text-4xl">
                    Your cart is empty
                </h1>

                <p className="mt-4 max-w-md text-sm leading-7 text-[#69716a]">
                    You haven't added any products to your cart yet.
                    Explore our collection and find your preferred formula.
                </p>

                <Link
                    href="/shop"
                    className="mt-8 inline-flex items-center gap-3 bg-[#065617] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#044512]"
                >
                    <ShoppingBag size={18} />
                    Explore products
                </Link>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-[#f8f8f4] text-[#252b27]">
            {/* PAGE HEADER */}
            <section className="border-b border-[#dfe4da] bg-white px-6 py-12 md:py-16">
                <div className="mx-auto max-w-7xl">
                    <Link
                        href="/shop"
                        className="inline-flex items-center gap-2 text-sm text-[#66816a] hover:text-[#065617]"
                    >
                        <ArrowLeft size={15} />
                        Continue shopping
                    </Link>

                    <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#66816a]">
                                Your selection
                            </p>

                            <h1 className="mt-3 font-serif text-4xl md:text-5xl">
                                Shopping Cart
                            </h1>
                        </div>

                        <p className="text-sm text-[#69716a]">
                            {summary.totalQuantity}{" "}
                            {summary.totalQuantity === 1 ? "item" : "items"}
                        </p>
                    </div>
                </div>
            </section>

            {/* CART CONTENT */}
            <section className="px-6 py-12 md:py-16">
                <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_380px]">
                    {/* CART ITEMS */}
                    <div>
                        {error && (
                            <div className="mb-5 border border-red-200 bg-red-50 px-5 py-3 text-sm text-red-700">
                                {error}
                            </div>
                        )}

                        {notice && (
                            <div className="mb-5 border border-[#dfe4da] bg-white px-5 py-3 text-sm text-[#065617]">
                                {notice}
                            </div>
                        )}

                        <div className="mb-5 hidden grid-cols-[1fr_120px_120px] gap-4 border-b border-[#dfe4da] pb-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#819080] md:grid">
                            <span>Product</span>
                            <span className="text-center">Quantity</span>
                            <span className="text-right">Total</span>
                        </div>

                        <div className="divide-y divide-[#dfe4da]">
                            {items.map((item) => {
                                const isUpdating =
                                    updatingVariant === item.variantId;

                                const isRemoving =
                                    removingVariant === item.variantId;

                                const isBusy = isUpdating || isRemoving;

                                return (
                                    <div
                                        key={item.variantId}
                                        className="grid gap-5 py-7 md:grid-cols-[1fr_120px_120px] md:items-center"
                                    >
                                        {/* PRODUCT */}
                                        <div className="flex gap-5">
                                            <Link
                                                href={`/shop/${item.slug}`}
                                                className="relative h-28 w-28 shrink-0 overflow-hidden bg-white"
                                            >
                                                {item.image ? (
                                                    <Image
                                                        src={item.image}
                                                        alt={item.name}
                                                        fill
                                                        unoptimized
                                                        sizes="112px"
                                                        className="object-contain p-2"
                                                    />
                                                ) : (
                                                    <div className="flex h-full items-center justify-center">
                                                        <ShoppingBag
                                                            size={25}
                                                            className="text-[#819080]"
                                                        />
                                                    </div>
                                                )}
                                            </Link>

                                            <div className="min-w-0 flex-1">
                                                <Link
                                                    href={`/shop/${item.slug}`}
                                                    className="font-serif text-xl hover:text-[#065617]"
                                                >
                                                    {item.name}
                                                </Link>

                                                <p className="mt-2 text-sm text-[#69716a]">
                                                    {item.variantName}
                                                </p>

                                                <p className="mt-1 text-xs text-[#819080]">
                                                    SKU: {item.sku}
                                                </p>

                                                <div className="mt-3 flex flex-wrap items-center gap-2">
                                                    <span className="text-sm font-semibold">
                                                        {formatPrice(item.sellingPrice)}
                                                    </span>

                                                    {item.discountPercent > 0 && (
                                                        <>
                                                            <span className="text-xs text-gray-400 line-through">
                                                                {formatPrice(item.originalPrice)}
                                                            </span>

                                                            <span className="text-[10px] font-semibold text-[#065617]">
                                                                {item.discountPercent}% OFF
                                                            </span>
                                                        </>
                                                    )}
                                                </div>

                                                <button
                                                    onClick={() => removeItem(item.variantId)}
                                                    disabled={isBusy}
                                                    className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-[#819080] transition hover:text-red-600 disabled:opacity-50"
                                                >
                                                    {isRemoving ? (
                                                        <Loader2
                                                            size={14}
                                                            className="animate-spin"
                                                        />
                                                    ) : (
                                                        <Trash2 size={14} />
                                                    )}
                                                    Remove
                                                </button>
                                            </div>
                                        </div>

                                        {/* QUANTITY */}
                                        <div className="flex items-center justify-between md:justify-center">
                                            <span className="text-xs text-[#819080] md:hidden">
                                                Quantity
                                            </span>

                                            <div className="flex items-center border border-[#dfe4da] bg-white">
                                                <button
                                                    onClick={() =>
                                                        updateQuantity(
                                                            item.variantId,
                                                            item.quantity - 1
                                                        )
                                                    }
                                                    disabled={isBusy || item.quantity <= 1}
                                                    aria-label="Decrease quantity"
                                                    className="px-3 py-3 disabled:opacity-40"
                                                >
                                                    <Minus size={14} />
                                                </button>

                                                <span className="min-w-8 text-center text-sm">
                                                    {isUpdating ? "..." : item.quantity}
                                                </span>

                                                <button
                                                    onClick={() =>
                                                        updateQuantity(
                                                            item.variantId,
                                                            item.quantity + 1
                                                        )
                                                    }
                                                    disabled={
                                                        isBusy || item.quantity >= item.stock
                                                    }
                                                    aria-label="Increase quantity"
                                                    className="px-3 py-3 disabled:opacity-40"
                                                >
                                                    <Plus size={14} />
                                                </button>
                                            </div>
                                        </div>

                                        {/* LINE TOTAL */}
                                        <div className="flex items-center justify-between md:justify-end">
                                            <span className="text-xs text-[#819080] md:hidden">
                                                Total
                                            </span>

                                            <div className="text-right">
                                                <p className="font-semibold">
                                                    {formatPrice(item.lineTotal)}
                                                </p>

                                                {item.lineDiscount > 0 && (
                                                    <p className="mt-1 text-xs text-[#065617]">
                                                        Saved {formatPrice(item.lineDiscount)}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <Link
                            href="/shop"
                            className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#065617] hover:underline"
                        >
                            <ArrowLeft size={15} />
                            Continue shopping
                        </Link>
                    </div>

                    {/* ORDER SUMMARY */}
                    <aside className="h-fit border border-[#dfe4da] bg-white p-6 md:p-7">
                        <h2 className="font-serif text-2xl">
                            Order Summary
                        </h2>

                        <div className="mt-7 space-y-5 border-b border-[#dfe4da] pb-6">
                            <div className="flex justify-between gap-4 text-sm">
                                <span className="text-[#69716a]">
                                    Subtotal
                                </span>
                                <span className="font-medium">
                                    {formatPrice(summary.subtotal)}
                                </span>
                            </div>

                            <div className="flex justify-between gap-4 text-sm">
                                <span className="text-[#69716a]">
                                    Discount
                                </span>
                                <span className="font-medium text-[#065617]">
                                    -{formatPrice(summary.discount)}
                                </span>
                            </div>
                        </div>

                        <div className="flex justify-between gap-4 py-6">
                            <span className="font-semibold">Total</span>
                            <span className="font-serif text-2xl font-semibold">
                                {formatPrice(summary.total)}
                            </span>
                        </div>

                        <Link
                            href="/checkout"
                            className="flex w-full items-center justify-center gap-3 bg-[#065617] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#044512]"
                        >
                            Proceed to Checkout
                        </Link>

                        <p className="mt-4 text-center text-xs leading-6 text-[#819080]">
                            Shipping charges and final delivery details will
                            be calculated during checkout.
                        </p>

                        <div className="mt-6 border-t border-[#dfe4da] pt-5">
                            <p className="text-xs leading-6 text-[#819080]">
                                Prices are displayed in GBP. Your cart prices
                                reflect the currently active offers.
                            </p>
                        </div>
                    </aside>
                </div>
            </section>
        </main>
    );
}
