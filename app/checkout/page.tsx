
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  LockKeyhole,
  Loader2,
  ShoppingBag,
  CheckCircle2,
  AlertCircle,
  Truck,
} from "lucide-react";

interface CartItem {
  productId: string;
  variantId: string;
  name: string;
  slug: string;
  image?: string;
  variantName: string;
  sku: string;
  quantity: number;
  originalPrice: number;
  discountPercent: number;
  discountAmount: number;
  sellingPrice: number;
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

interface ShippingAddress {
  fullName: string;
  email: string;
  mobile: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  county: string;
  postcode: string;
  country: string;
}

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
  }).format(price / 100);

const initialAddress: ShippingAddress = {
  fullName: "",
  email: "",
  mobile: "",
  addressLine1: "",
  addressLine2: "",
  city: "",
  county: "",
  postcode: "",
  country: "United Kingdom",
};

export default function CheckoutPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [summary, setSummary] = useState<CartSummary>({
    subtotal: 0,
    discount: 0,
    total: 0,
    totalQuantity: 0,
  });

  const [address, setAddress] =
    useState<ShippingAddress>(initialAddress);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [orderCreated, setOrderCreated] = useState<{
    orderNumber: string;
    totalAmount: number;
  } | null>(null);

  const loadCart = useCallback(async () => {
    try {
      setError("");

      const response = await fetch("/api/cart", {
        method: "GET",
        cache: "no-store",
      });

      const result = await response.json();

      if (response.status === 401) {
        throw new Error("Please sign in before checkout.");
      }

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to load cart.");
      }

      if (!result.items || result.items.length === 0) {
        setItems([]);
        setSummary({
          subtotal: 0,
          discount: 0,
          total: 0,
          totalQuantity: 0,
        });
        return;
      }

      setItems(result.items);
      setSummary(result.summary);

      // Fetch the logged-in customer's saved details from the User model.
      // Only name, email and mobile are available in the current User schema.
      const profileResponse = await fetch("/api/cart/checkout", {
        method: "GET",
        cache: "no-store",
      });

      const profileResult = await profileResponse.json();

      if (profileResponse.status === 401) {
        throw new Error("Please sign in before checkout.");
      }

      if (!profileResponse.ok || !profileResult.success || !profileResult.customer) {
        throw new Error(
          profileResult.message || "Unable to load your saved customer details."
        );
      }

      setAddress((previous) => ({
        ...previous,
        fullName: profileResult.customer.name || "",
        email: profileResult.customer.email || "",
        mobile: profileResult.customer.mobile || "",
        // Address fields remain blank because they are not stored in User.
      }));
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load checkout details."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCart();
  }, [loadCart]);

  const handleChange = (
    field: keyof ShippingAddress,
    value: string
  ) => {
    setAddress((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleCheckout = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (submitting) return;

    setError("");
    setSubmitting(true);

    try {
      const response = await fetch("/api/cart/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          shippingAddress: address,
        }),
      });

      const result = await response.json();

      if (response.status === 401) {
        throw new Error("Please sign in before checkout.");
      }

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to create your order."
        );
      }

      setOrderCreated({
        orderNumber: result.order.orderNumber,
        totalAmount: result.order.totalAmount,
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center bg-[#f8f8f4]">
        <div className="flex items-center gap-3 text-sm text-[#69716a]">
          <Loader2 size={20} className="animate-spin" />
          Loading checkout...
        </div>
      </main>
    );
  }

  if (error && items.length === 0) {
    return (
      <main className="flex min-h-[60vh] flex-col items-center justify-center bg-[#f8f8f4] px-6 text-center">
        <AlertCircle size={40} className="text-red-500" />

        <h1 className="mt-5 font-serif text-3xl">
          Unable to continue
        </h1>

        <p className="mt-3 text-sm text-[#69716a]">{error}</p>

        <Link
          href="/cart"
          className="mt-7 bg-[#065617] px-7 py-3 text-sm font-semibold text-white"
        >
          Return to cart
        </Link>
      </main>
    );
  }

  if (items.length === 0 && !orderCreated) {
    return (
      <main className="flex min-h-[60vh] flex-col items-center justify-center bg-[#f8f8f4] px-6 text-center">
        <ShoppingBag size={40} className="text-[#065617]" />

        <h1 className="mt-5 font-serif text-3xl">
          Your cart is empty
        </h1>

        <p className="mt-3 text-sm text-[#69716a]">
          Add some products before proceeding to checkout.
        </p>

        <Link
          href="/shop"
          className="mt-7 bg-[#065617] px-7 py-3 text-sm font-semibold text-white"
        >
          Explore products
        </Link>
      </main>
    );
  }

  if (orderCreated) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[#f8f8f4] px-6 py-16">
        <div className="w-full max-w-xl border border-[#dfe4da] bg-white p-8 text-center md:p-12">
          <CheckCircle2
            size={52}
            className="mx-auto text-[#065617]"
          />

          <h1 className="mt-6 font-serif text-3xl">
            Order Created
          </h1>

          <p className="mt-4 text-sm leading-7 text-[#69716a]">
            Your order has been created successfully. Payment
            is still pending. Online payment will be available
            after the payment gateway is connected.
          </p>

          <div className="mt-7 border border-[#dfe4da] bg-[#f8f8f4] p-5 text-left">
            <div className="flex justify-between gap-4 text-sm">
              <span className="text-[#69716a]">Order number</span>
              <strong>{orderCreated.orderNumber}</strong>
            </div>

            <div className="mt-4 flex justify-between gap-4 text-sm">
              <span className="text-[#69716a]">Order amount</span>
              <strong>
                {formatPrice(orderCreated.totalAmount)}
              </strong>
            </div>

            <div className="mt-4 flex justify-between gap-4 text-sm">
              <span className="text-[#69716a]">Payment status</span>
              <span className="font-semibold text-amber-700">
                Pending
              </span>
            </div>
          </div>

          <Link
            href="/shop"
            className="mt-8 inline-flex bg-[#065617] px-8 py-4 text-sm font-semibold text-white"
          >
            Continue shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f8f8f4] text-[#252b27]">
      {/* HEADER */}
      <section className="border-b border-[#dfe4da] bg-white px-6 py-12 md:py-14">
        <div className="mx-auto max-w-7xl">
          <Link
            href="/cart"
            className="inline-flex items-center gap-2 text-sm text-[#66816a] hover:text-[#065617]"
          >
            <ArrowLeft size={15} />
            Return to cart
          </Link>

          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#66816a]">
              Secure checkout
            </p>

            <h1 className="mt-3 font-serif text-4xl md:text-5xl">
              Checkout
            </h1>

            <p className="mt-3 text-sm text-[#69716a]">
              Enter your delivery details to continue.
            </p>
          </div>
        </div>
      </section>

      {/* CHECKOUT CONTENT */}
      <section className="px-6 py-12 md:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_400px]">
          {/* ADDRESS FORM */}
          <div>
            <div className="mb-8">
              <h2 className="font-serif text-2xl">
                Delivery Information
              </h2>

              <p className="mt-2 text-sm text-[#819080]">
                Please provide your UK delivery address.
              </p>
            </div>

            {error && (
              <div className="mb-6 border border-red-200 bg-red-50 px-5 py-3 text-sm text-red-700">
                {error}
              </div>
            )}

            <form onSubmit={handleCheckout}>
              <div className="space-y-6">
                {/* CONTACT DETAILS */}
                <div className="border border-[#dfe4da] bg-white p-6 md:p-8">
                  <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.12em] text-[#66816a]">
                    Contact Details
                  </h3>

                  <div className="grid gap-5 md:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-medium">
                        Full Name *
                      </label>

                      <input
                        required
                        minLength={2}
                        maxLength={100}
                        type="text"
                        autoComplete="name"
                        value={address.fullName}
                        readOnly={Boolean(address.fullName)}
                        onChange={(e) =>
                          handleChange("fullName", e.target.value)
                        }
                        placeholder="Enter your full name"
                        className={`w-full border border-[#dfe4da] px-4 py-3 text-sm outline-none focus:border-[#065617] ${
                          address.fullName ? "bg-[#f3f4ef] text-[#69716a]" : "bg-[#fcfcfa]"
                        }`}
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium">
                        Email Address *
                      </label>

                      <input
                        required
                        type="email"
                        autoComplete="email"
                        value={address.email}
                        readOnly={Boolean(address.email)}
                        onChange={(e) =>
                          handleChange("email", e.target.value)
                        }
                        placeholder="your@email.com"
                        className={`w-full border border-[#dfe4da] px-4 py-3 text-sm outline-none focus:border-[#065617] ${
                          address.email ? "bg-[#f3f4ef] text-[#69716a]" : "bg-[#fcfcfa]"
                        }`}
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="mb-2 block text-sm font-medium">
                        Mobile Number *
                      </label>

                      <input
                        required
                        type="tel"
                        autoComplete="tel"
                        value={address.mobile}
                        onChange={(e) =>
                          handleChange("mobile", e.target.value)
                        }
                        placeholder="+44..."
                        className="w-full border border-[#dfe4da] bg-[#fcfcfa] px-4 py-3 text-sm outline-none focus:border-[#065617]"
                      />
                    </div>
                  </div>
                </div>

                {/* DELIVERY ADDRESS */}
                <div className="border border-[#dfe4da] bg-white p-6 md:p-8">
                  <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.12em] text-[#66816a]">
                    Delivery Address
                  </h3>

                  <div className="space-y-5">
                    <div>
                      <label className="mb-2 block text-sm font-medium">
                        Address Line 1 *
                      </label>

                      <input
                        required
                        autoComplete="address-line1"
                        value={address.addressLine1}
                        onChange={(e) =>
                          handleChange("addressLine1", e.target.value)
                        }
                        placeholder="House number and street name"
                        className="w-full border border-[#dfe4da] bg-[#fcfcfa] px-4 py-3 text-sm outline-none focus:border-[#065617]"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium">
                        Address Line 2
                      </label>

                      <input
                        autoComplete="address-line2"
                        value={address.addressLine2}
                        onChange={(e) =>
                          handleChange("addressLine2", e.target.value)
                        }
                        placeholder="Apartment, flat, building (optional)"
                        className="w-full border border-[#dfe4da] bg-[#fcfcfa] px-4 py-3 text-sm outline-none focus:border-[#065617]"
                      />
                    </div>

                    <div className="grid gap-5 md:grid-cols-2">
                      <div>
                        <label className="mb-2 block text-sm font-medium">
                          City *
                        </label>

                        <input
                          required
                          autoComplete="address-level2"
                          value={address.city}
                          onChange={(e) =>
                            handleChange("city", e.target.value)
                          }
                          placeholder="City"
                          className="w-full border border-[#dfe4da] bg-[#fcfcfa] px-4 py-3 text-sm outline-none focus:border-[#065617]"
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-medium">
                          County
                        </label>

                        <input
                          autoComplete="address-level1"
                          value={address.county}
                          onChange={(e) =>
                            handleChange("county", e.target.value)
                          }
                          placeholder="County (optional)"
                          className="w-full border border-[#dfe4da] bg-[#fcfcfa] px-4 py-3 text-sm outline-none focus:border-[#065617]"
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-medium">
                          Postcode *
                        </label>

                        <input
                          required
                          autoComplete="postal-code"
                          value={address.postcode}
                          onChange={(e) =>
                            handleChange("postcode", e.target.value)
                          }
                          placeholder="e.g. W1D 2DW"
                          className="w-full border border-[#dfe4da] bg-[#fcfcfa] px-4 py-3 text-sm uppercase outline-none focus:border-[#065617]"
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-medium">
                          Country *
                        </label>

                        <input
                          readOnly
                          value="United Kingdom"
                          className="w-full border border-[#dfe4da] bg-[#f3f4ef] px-4 py-3 text-sm text-[#69716a] outline-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* SHIPPING INFORMATION */}
                <div className="flex gap-4 border border-[#dfe4da] bg-white p-6">
                  <Truck
                    size={23}
                    className="shrink-0 text-[#065617]"
                  />

                  <div>
                    <h3 className="text-sm font-semibold">
                      Free UK Shipping
                    </h3>

                    <p className="mt-1 text-xs leading-6 text-[#819080]">
                      Shipping is free on all orders. Your parcel
                      will be dispatched using our delivery service.
                    </p>
                  </div>
                </div>

                {/* SUBMIT */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex w-full items-center justify-center gap-3 bg-[#065617] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#044512] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Creating Order...
                    </>
                  ) : (
                    <>
                      <LockKeyhole size={17} />
                      Continue to Order
                    </>
                  )}
                </button>

                <p className="text-center text-xs leading-6 text-[#819080]">
                  Your order will be created first. Online payment
                  will be available once the payment gateway is
                  integrated.
                </p>
              </div>
            </form>
          </div>

          {/* ORDER SUMMARY */}
          <aside className="h-fit border border-[#dfe4da] bg-white p-6 md:p-7">
            <h2 className="font-serif text-2xl">
              Order Summary
            </h2>

            <p className="mt-2 text-xs text-[#819080]">
              {summary.totalQuantity}{" "}
              {summary.totalQuantity === 1 ? "item" : "items"}
            </p>

            <div className="mt-6 divide-y divide-[#dfe4da]">
              {items.map((item) => (
                <div
                  key={item.variantId}
                  className="flex gap-4 py-5"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden bg-[#f8f8f4]">
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        unoptimized
                        sizes="80px"
                        className="object-contain p-2"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <ShoppingBag
                          size={23}
                          className="text-[#819080]"
                        />
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="font-serif text-base">
                      {item.name}
                    </p>

                    <p className="mt-1 text-xs text-[#819080]">
                      {item.variantName}
                    </p>

                    <p className="mt-1 text-xs text-[#819080]">
                      Qty: {item.quantity}
                    </p>

                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold">
                        {formatPrice(item.lineTotal)}
                      </span>

                      {item.lineDiscount > 0 && (
                        <span className="text-xs text-[#065617]">
                          Saved {formatPrice(item.lineDiscount)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-4 border-t border-[#dfe4da] pt-6">
              <div className="flex justify-between gap-4 text-sm">
                <span className="text-[#69716a]">Subtotal</span>
                <span>{formatPrice(summary.subtotal)}</span>
              </div>

              <div className="flex justify-between gap-4 text-sm">
                <span className="text-[#69716a]">Discount</span>
                <span className="font-medium text-[#065617]">
                  -{formatPrice(summary.discount)}
                </span>
              </div>

              <div className="flex justify-between gap-4 text-sm">
                <span className="text-[#69716a]">Shipping</span>
                <span className="font-semibold text-[#065617]">
                  FREE
                </span>
              </div>
            </div>

            <div className="mt-6 flex justify-between gap-4 border-t border-[#dfe4da] pt-6">
              <span className="font-semibold">Total</span>

              <span className="font-serif text-2xl font-semibold">
                {formatPrice(summary.total)}
              </span>
            </div>

            <div className="mt-6 border-t border-[#dfe4da] pt-5">
              <p className="text-xs leading-6 text-[#819080]">
                All prices are displayed in GBP. Discounts are
                calculated using currently active offers.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
