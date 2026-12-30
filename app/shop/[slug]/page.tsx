"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Minus,
  Plus,
  ShoppingBag,
} from "lucide-react";

interface AppliedOffer {
  id: string;
  name: string;
  scope: "global" | "selected";
}

interface ProductVariant {
  _id: string;
  name: string;
  slug: string;
  sku: string;
  sachets: number;
  days: number;

  originalPrice: number;
  discountPercent: number;
  discountAmount: number;
  sellingPrice: number;
  appliedOffer: AppliedOffer | null;

  stock: number;
  sachetWeight?: number;
  packFormat?: string;
  packDimensions?: string;
  isDefault: boolean;
  isActive: boolean;
}

interface Product {
  _id: string;
  name: string;
  slug: string;
  subtitle: string;
  description: string;
  category: string;
  flavour?: string;
  dosage?: string;
  images: string[];
  highlights: string[];
  variants: ProductVariant[];
  ingredients: { name: string; amount: string }[];
  nutrients: {
    name: string;
    amount: string;
    approvedStatement: string;
  }[];
  nutritionInformation?: {
    status: "pending" | "verified";
    servingSize?: string;
    data?: { name: string; amount: string }[];
  };
  howToUse: string;
  taste?: string;
  fullIngredients: string;
  allergens: string[];
  warnings: string[];
  goodToKnow: string[];
  shelfLife?: string;
  storageInstructions?: string;
  faqs: { question: string; answer: string }[];
}

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
  }).format(price / 100);

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;

  const [product, setProduct] = useState<Product | null>(null);
  const [selectedVariant, setSelectedVariant] =
    useState<ProductVariant | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // CART STATES
  const [addingToCart, setAddingToCart] = useState(false);
  const [cartMessage, setCartMessage] = useState("");
  const [cartAdded, setCartAdded] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `/api/products/${encodeURIComponent(slug)}`,
          { cache: "no-store" }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Product not found.");
        }

        const data: Product = result.product;

        setProduct(data);

        const activeVariants = data.variants.filter(
          (variant) => variant.isActive
        );

        const defaultVariant =
          activeVariants.find((variant) => variant.isDefault) ||
          activeVariants[0] ||
          null;

        setSelectedVariant(defaultVariant);
        setSelectedImage(0);
        setQuantity(1);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Unable to load product."
        );
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchProduct();
    }
  }, [slug]);

  // ADD TO CART
  const handleAddToCart = async () => {
    if (!product || !selectedVariant) return;

    setAddingToCart(true);
    setCartMessage("");
    setCartAdded(false);

    try {
      const response = await fetch("/api/cart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productId: product._id,
          variantId: selectedVariant._id,
          quantity,
        }),
      });

      const result = await response.json();

      if (response.status === 401) {
        throw new Error("Please sign in to add products to your cart.");
      }

      if (!response.ok || result.success === false) {
        throw new Error(
          result.message || "Unable to add product to cart."
        );
      }

      setCartAdded(true);
      setCartMessage("Product successfully added to your cart.");
    } catch (err) {
      setCartAdded(false);
      setCartMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setAddingToCart(false);
    }
  };

  if (loading) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center bg-[#f8f8f4]">
        <p className="text-sm text-[#69716a]">Loading product...</p>
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className="flex min-h-[60vh] flex-col items-center justify-center bg-[#f8f8f4] px-6 text-center">
        <h1 className="font-serif text-3xl">Product not found.</h1>
        <p className="mt-3 text-sm text-[#69716a]">
          {error || "This product is currently unavailable."}
        </p>
        <Link
          href="/shop"
          className="mt-7 bg-[#065617] px-7 py-3 text-sm font-semibold text-white"
        >
          Back to shop
        </Link>
      </main>
    );
  }

  const images = product.images || [];

  const currentPrice = selectedVariant?.sellingPrice ?? 0;
  const currentDiscount = selectedVariant?.discountPercent ?? 0;
  const currentOriginalPrice = selectedVariant?.originalPrice ?? 0;
  const currentDiscountAmount = selectedVariant?.discountAmount ?? 0;

  const availableStock = selectedVariant?.stock ?? 0;
  const canPurchase = Boolean(selectedVariant && availableStock > 0);

  return (
    <main className="bg-[#f8f8f4] text-[#252b27]">
      {/* BREADCRUMB */}
      <div className="mx-auto max-w-7xl px-6 pt-8">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-sm text-[#66816a] hover:text-[#065617]"
        >
          <ArrowLeft size={15} />
          Back to shop
        </Link>
      </div>

      {/* PRODUCT DETAILS */}
      <section className="px-6 py-12 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-20">
          {/* PRODUCT IMAGES */}
          <div>
            <div className="relative aspect-square overflow-hidden bg-white">
              {images.length > 0 ? (
                <Image
                  src={images[selectedImage]}
                  alt={product.name}
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain p-8 md:p-12"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-gray-400">
                  Product image unavailable
                </div>
              )}
            </div>

            {images.length > 1 && (
              <div className="mt-4 grid grid-cols-4 gap-3">
                {images.map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    onClick={() => setSelectedImage(index)}
                    className={`relative aspect-square overflow-hidden border bg-white ${
                      selectedImage === index
                        ? "border-[#065617]"
                        : "border-[#dfe4da]"
                    }`}
                  >
                    <Image
                      src={image}
                      alt={`${product.name} image ${index + 1}`}
                      fill
                      unoptimized
                      sizes="120px"
                      className="object-contain p-2"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* PRODUCT INFORMATION */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#66816a]">
              {product.category}
            </p>

            <h1 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
              {product.name}
            </h1>

            {product.subtitle && (
              <p className="mt-5 text-base leading-8 text-[#69716a]">
                {product.subtitle}
              </p>
            )}

            {product.dosage && (
              <p className="mt-5 inline-block rounded-full bg-[#e8ede4] px-4 py-2 text-sm font-semibold text-[#065617]">
                {product.dosage}
              </p>
            )}

            {/* VARIANT SELECTION */}
            <div className="mt-8 border-y border-[#dfe4da] py-7">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#819080]">
                Choose your pack
              </p>

              <div className="grid gap-3 sm:grid-cols-2">
                {product.variants.map((variant) => {
                  const active = selectedVariant?._id === variant._id;

                  return (
                    <button
                      key={variant._id}
                      disabled={!variant.isActive}
                      onClick={() => {
                        setSelectedVariant(variant);
                        setQuantity(1);
                        setCartMessage("");
                        setCartAdded(false);
                      }}
                      className={`border p-5 text-left transition ${
                        active
                          ? "border-[#065617] bg-[#edf1e9]"
                          : "border-[#dfe4da] bg-white hover:border-[#065617]"
                      } ${
                        !variant.isActive
                          ? "cursor-not-allowed opacity-50"
                          : ""
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-semibold text-[#252b27]">
                            {variant.name}
                          </p>

                          <p className="mt-1 text-xs text-[#788178]">
                            {variant.sachets} sachets · {variant.days} days
                          </p>
                        </div>

                        {active && (
                          <Check size={18} className="text-[#065617]" />
                        )}
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <p className="font-serif text-2xl">
                          {formatPrice(variant.sellingPrice)}
                        </p>

                        {variant.discountPercent > 0 && (
                          <span className="rounded-full bg-[#e8ede4] px-2 py-1 text-[10px] font-semibold text-[#065617]">
                            {variant.discountPercent}% OFF
                          </span>
                        )}
                      </div>

                      {variant.discountPercent > 0 && (
                        <>
                          <p className="mt-1 text-sm text-gray-400 line-through">
                            {formatPrice(variant.originalPrice)}
                          </p>

                          <p className="mt-1 text-xs font-medium text-[#065617]">
                            You save {formatPrice(variant.discountAmount)}
                          </p>
                        </>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* SELECTED VARIANT PRICE */}
            {selectedVariant && (
              <>
                <div className="mt-6 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.15em] text-[#819080]">
                      Price
                    </p>

                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      <p className="font-serif text-4xl">
                        {formatPrice(currentPrice)}
                      </p>

                      {currentDiscount > 0 && (
                        <span className="rounded-full bg-[#e8ede4] px-3 py-1 text-xs font-semibold text-[#065617]">
                          {currentDiscount}% OFF
                        </span>
                      )}
                    </div>

                    {currentDiscount > 0 && (
                      <>
                        <p className="mt-1 text-sm text-gray-400 line-through">
                          {formatPrice(currentOriginalPrice)}
                        </p>

                        <p className="mt-1 text-sm font-medium text-[#065617]">
                          You save {formatPrice(currentDiscountAmount)}
                        </p>
                      </>
                    )}
                  </div>

                  <div className="text-right">
                    <p className="text-xs uppercase tracking-[0.15em] text-[#819080]">
                      Availability
                    </p>

                    <p className="mt-1 text-sm font-medium">
                      {availableStock > 0 ? "In stock" : "Out of stock"}
                    </p>
                  </div>
                </div>

                {/* QUANTITY AND CART */}
                {canPurchase && (
                  <div className="mt-7 flex flex-wrap gap-4">
                    <div className="flex items-center border border-[#dfe4da] bg-white">
                      <button
                        onClick={() =>
                          setQuantity((q) => Math.max(1, q - 1))
                        }
                        className="px-4 py-4"
                        aria-label="Decrease quantity"
                        disabled={addingToCart}
                      >
                        <Minus size={15} />
                      </button>

                      <span className="min-w-8 text-center text-sm">
                        {quantity}
                      </span>

                      <button
                        onClick={() =>
                          setQuantity((q) =>
                            Math.min(availableStock, q + 1)
                          )
                        }
                        className="px-4 py-4"
                        aria-label="Increase quantity"
                        disabled={addingToCart}
                      >
                        <Plus size={15} />
                      </button>
                    </div>

                    <button
                      onClick={handleAddToCart}
                      disabled={addingToCart || !canPurchase}
                      className="flex flex-1 items-center justify-center gap-3 bg-[#065617] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#044512] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <ShoppingBag size={18} />

                      {addingToCart ? "Adding..." : "Add to cart"}
                    </button>

                    {/* CART MESSAGE */}
                    {cartMessage && (
                      <div className="w-full">
                        <p
                          className={`mt-2 text-sm ${
                            cartAdded ? "text-[#065617]" : "text-red-600"
                          }`}
                        >
                          {cartMessage}
                        </p>

                        {cartAdded && (
                          <Link
                            href="/cart"
                            className="mt-2 inline-block text-sm font-semibold text-[#065617] underline underline-offset-4"
                          >
                            View Cart →
                          </Link>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {!canPurchase && (
                  <button
                    disabled
                    className="mt-7 w-full cursor-not-allowed bg-gray-300 px-6 py-4 text-sm font-semibold text-gray-600"
                  >
                    Out of stock
                  </button>
                )}

                <p className="mt-4 text-xs leading-6 text-[#819080]">
                  Price shown in GBP. Product availability is subject to
                  stock confirmation at checkout.
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      {/* PRODUCT HIGHLIGHTS */}
      {product.highlights.length > 0 && (
        <section className="bg-white px-6 py-16">
          <div className="mx-auto max-w-7xl">
            <h2 className="font-serif text-3xl md:text-4xl">
              Product highlights
            </h2>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {product.highlights.map((highlight, index) => (
                <div
                  key={index}
                  className="flex gap-3 border border-[#dfe4da] p-5"
                >
                  <Check
                    size={18}
                    className="mt-1 shrink-0 text-[#065617]"
                  />
                  <p className="text-sm leading-7 text-[#59635a]">
                    {highlight}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* DESCRIPTION */}
      <section className="px-6 py-16 md:py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-serif text-3xl md:text-4xl">
            About this product
          </h2>

          <p className="mt-6 whitespace-pre-line text-sm leading-8 text-[#69716a] md:text-base">
            {product.description}
          </p>

          {product.taste && (
            <div className="mt-8">
              <h3 className="font-serif text-2xl">Taste</h3>
              <p className="mt-3 text-sm leading-7 text-[#69716a]">
                {product.taste}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* INGREDIENTS */}
      {product.ingredients.length > 0 && (
        <section className="bg-white px-6 py-16">
          <div className="mx-auto max-w-7xl">
            <h2 className="font-serif text-3xl md:text-4xl">
              Ingredients
            </h2>

            <div className="mt-8 divide-y divide-[#dfe4da] border-y border-[#dfe4da]">
              {product.ingredients.map((ingredient, index) => (
                <div
                  key={index}
                  className="flex flex-wrap justify-between gap-3 py-5"
                >
                  <span className="font-medium">{ingredient.name}</span>
                  <span className="text-sm text-[#69716a]">
                    {ingredient.amount}
                  </span>
                </div>
              ))}
            </div>

            {product.fullIngredients && (
              <div className="mt-8">
                <h3 className="font-serif text-2xl">Full ingredients</h3>
                <p className="mt-3 whitespace-pre-line text-sm leading-7 text-[#69716a]">
                  {product.fullIngredients}
                </p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* NUTRIENTS */}
      {product.nutrients.length > 0 && (
        <section className="px-6 py-16">
          <div className="mx-auto max-w-7xl">
            <h2 className="font-serif text-3xl md:text-4xl">
              Nutrients
            </h2>

            <div className="mt-8 divide-y divide-[#dfe4da] border-y border-[#dfe4da]">
              {product.nutrients.map((nutrient, index) => (
                <div key={index} className="py-5">
                  <div className="flex flex-wrap justify-between gap-3">
                    <span className="font-medium">{nutrient.name}</span>
                    <span className="text-sm text-[#69716a]">
                      {nutrient.amount}
                    </span>
                  </div>

                  {nutrient.approvedStatement && (
                    <p className="mt-2 text-xs leading-6 text-[#819080]">
                      {nutrient.approvedStatement}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* NUTRITION INFORMATION */}
      {product.nutritionInformation?.status === "verified" && (
        <section className="bg-white px-6 py-16">
          <div className="mx-auto max-w-7xl">
            <h2 className="font-serif text-3xl md:text-4xl">
              Nutrition information
            </h2>

            {product.nutritionInformation.servingSize && (
              <p className="mt-4 text-sm text-[#69716a]">
                Serving size: {product.nutritionInformation.servingSize}
              </p>
            )}

            <div className="mt-6 divide-y divide-[#dfe4da] border-y border-[#dfe4da]">
              {product.nutritionInformation.data?.map((item, index) => (
                <div
                  key={index}
                  className="flex justify-between gap-4 py-4 text-sm"
                >
                  <span>{item.name}</span>
                  <span>{item.amount}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* HOW TO USE */}
      {product.howToUse && (
        <section className="px-6 py-16">
          <div className="mx-auto max-w-4xl">
            <h2 className="font-serif text-3xl md:text-4xl">
              How to use
            </h2>

            <p className="mt-6 whitespace-pre-line text-sm leading-8 text-[#69716a]">
              {product.howToUse}
            </p>
          </div>
        </section>
      )}

      {/* GOOD TO KNOW */}
      {product.goodToKnow.length > 0 && (
        <section className="bg-white px-6 py-16">
          <div className="mx-auto max-w-7xl">
            <h2 className="font-serif text-3xl md:text-4xl">
              Good to know
            </h2>

            <ul className="mt-7 space-y-4">
              {product.goodToKnow.map((item, index) => (
                <li key={index} className="flex gap-3 text-sm leading-7">
                  <Check
                    size={18}
                    className="mt-1 shrink-0 text-[#065617]"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ALLERGENS AND WARNINGS */}
      {(product.allergens.length > 0 || product.warnings.length > 0) && (
        <section className="px-6 py-16">
          <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2">
            {product.allergens.length > 0 && (
              <div>
                <h2 className="font-serif text-2xl">Allergens</h2>
                <ul className="mt-4 space-y-3 text-sm leading-7 text-[#69716a]">
                  {product.allergens.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {product.warnings.length > 0 && (
              <div>
                <h2 className="font-serif text-2xl">Warnings</h2>
                <ul className="mt-4 space-y-3 text-sm leading-7 text-[#69716a]">
                  {product.warnings.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {/* STORAGE */}
      {(product.shelfLife || product.storageInstructions) && (
        <section className="bg-white px-6 py-16">
          <div className="mx-auto max-w-7xl">
            <h2 className="font-serif text-3xl">Storage information</h2>

            {product.shelfLife && (
              <p className="mt-5 text-sm leading-7 text-[#69716a]">
                Shelf life: {product.shelfLife}
              </p>
            )}

            {product.storageInstructions && (
              <p className="mt-3 text-sm leading-7 text-[#69716a]">
                {product.storageInstructions}
              </p>
            )}
          </div>
        </section>
      )}

      {/* FAQ */}
      {product.faqs.length > 0 && (
        <section className="px-6 py-16 md:py-20">
          <div className="mx-auto max-w-4xl">
            <h2 className="font-serif text-3xl md:text-4xl">
              Frequently asked questions
            </h2>

            <div className="mt-8 divide-y divide-[#dfe4da] border-y border-[#dfe4da]">
              {product.faqs.map((faq, index) => (
                <details key={index} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                    {faq.question}
                    <ChevronDown
                      size={18}
                      className="shrink-0 transition group-open:rotate-180"
                    />
                  </summary>

                  <p className="mt-4 text-sm leading-7 text-[#69716a]">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* BOTTOM CTA */}
      <section className="bg-[#065617] px-6 py-16 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-3xl md:text-4xl">
            Make HEALTHY9 part of your daily routine.
          </h2>

          <p className="mt-4 text-sm leading-7 text-white/70">
            Explore the complete collection and find your preferred formula.
          </p>

          <Link
            href="/shop"
            className="mt-7 inline-flex items-center gap-3 bg-white px-7 py-4 text-sm font-semibold text-[#065617]"
          >
            Explore all products
          </Link>
        </div>
      </section>
    </main>
  );
}