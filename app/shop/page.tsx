
"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, SlidersHorizontal } from "lucide-react";

type Flavour = "All" | "Mango" | "Strawberry" | "Unflavoured";
type PackSize = "All" | "45-day" | "15-day";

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
}

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
  }).format(price / 100);

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedFlavour, setSelectedFlavour] =
    useState<Flavour>("All");
  const [selectedPack, setSelectedPack] =
    useState<PackSize>("All");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/products?limit=50", {
          cache: "no-store",
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Unable to load products.");
        }

        setProducts(result.products || []);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const flavour = (product.flavour || "").toLowerCase();

      const flavourMatch =
        selectedFlavour === "All" ||
        flavour === selectedFlavour.toLowerCase();

      const packMatch =
        selectedPack === "All" ||
        product.variants.some(
          (variant) =>
            variant.days === Number.parseInt(selectedPack, 10)
        );

      return flavourMatch && packMatch;
    });
  }, [products, selectedFlavour, selectedPack]);

  const resetFilters = () => {
    setSelectedFlavour("All");
    setSelectedPack("All");
  };

  return (
    <main className="bg-[#f8f8f4] text-[#252b27]">
      {/* HERO */}
      <section className="bg-[#065617] px-6 py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
            The HEALTHY9 collection
          </p>

          <h1 className="max-w-4xl font-serif text-5xl leading-[1.08] md:text-7xl">
            Shop HEALTHY9.
            <span className="mt-2 block italic text-[#d7e5ce]">
              Find your formula.
            </span>
          </h1>

          <div className="mt-9 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <p className="max-w-2xl text-base leading-8 text-white/75 md:text-lg">
              Explore our marine collagen collection. Choose your
              preferred formula and pack size.
            </p>

            <p className="shrink-0 text-sm text-white/75">
              Explore the collection
            </p>
          </div>
        </div>
      </section>

      {/* PRODUCT COLLECTION */}
      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#66816a]">
                Explore the range
              </p>

              <h2 className="font-serif text-3xl md:text-4xl">
                Find what suits you.
              </h2>
            </div>

            <p className="text-sm text-[#778078]">
              {loading
                ? "Loading products..."
                : `${filteredProducts.length} products available`}
            </p>
          </div>

          {/* FILTERS */}
          <div className="mb-10 border-y border-[#dfe4da] py-6">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <SlidersHorizontal
                    size={15}
                    className="text-[#065617]"
                  />
                  <span className="text-xs font-semibold uppercase tracking-[0.15em]">
                    Flavour
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {(
                    ["All", "Mango", "Strawberry", "Unflavoured"] as Flavour[]
                  ).map((flavour) => (
                    <button
                      key={flavour}
                      onClick={() => setSelectedFlavour(flavour)}
                      className={`rounded-full border px-5 py-2.5 text-sm transition ${
                        selectedFlavour === flavour
                          ? "border-[#065617] bg-[#065617] text-white"
                          : "border-[#dce2d8] bg-white text-[#59635a] hover:border-[#065617]"
                      }`}
                    >
                      {flavour === "All" ? "All flavours" : flavour}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-3 text-xs font-semibold uppercase tracking-[0.15em]">
                  Pack size
                </div>

                <div className="flex flex-wrap gap-2">
                  {(["All", "45-day", "15-day"] as PackSize[]).map(
                    (pack) => (
                      <button
                        key={pack}
                        onClick={() => setSelectedPack(pack)}
                        className={`rounded-full border px-5 py-2.5 text-sm transition ${
                          selectedPack === pack
                            ? "border-[#065617] bg-[#065617] text-white"
                            : "border-[#dce2d8] bg-white text-[#59635a] hover:border-[#065617]"
                        }`}
                      >
                        {pack === "All" ? "All sizes" : pack}
                      </button>
                    )
                  )}
                </div>
              </div>

              <button
                onClick={resetFilters}
                className="self-start text-sm font-medium text-[#065617] underline underline-offset-4 lg:self-end"
              >
                Clear filters
              </button>
            </div>
          </div>

          {/* LOADING */}
          {loading && (
            <div className="py-24 text-center">
              <p className="text-sm text-[#69716a]">
                Loading HEALTHY9 products...
              </p>
            </div>
          )}

          {/* ERROR */}
          {!loading && error && (
            <div className="py-20 text-center">
              <p className="text-lg text-red-600">{error}</p>
              <button
                onClick={() => window.location.reload()}
                className="mt-4 text-sm font-semibold text-[#065617] underline"
              >
                Try again
              </button>
            </div>
          )}

          {/* PRODUCT GRID */}
          {!loading && !error && (
            <>
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {filteredProducts.map((product) => {
                  const variants = product.variants.filter((variant) => {
                    return (
                      selectedPack === "All" ||
                      variant.days === Number.parseInt(selectedPack, 10)
                    );
                  });

                  const image = product.images?.[0];

                  return (
                    <article
                      key={product._id}
                      className="group flex flex-col"
                    >
                      <Link
                        href={`/shop/${product.slug}`}
                        className="relative block aspect-[4/4.4] overflow-hidden bg-white"
                      >
                        <div className="absolute left-5 top-5 z-10 rounded-full bg-white/90 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#065617]">
                          {product.category}
                        </div>

                        {image ? (
                          <Image
                            src={image}
                            alt={product.name}
                            fill
                            unoptimized
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-contain p-8 transition duration-700 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-sm text-gray-400">
                            Product image unavailable
                          </div>
                        )}
                      </Link>

                      <div className="flex flex-1 flex-col pt-6">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="mb-2 text-xs uppercase tracking-[0.15em] text-[#819080]">
                              {product.flavour || product.category}
                            </p>

                            <h3 className="font-serif text-2xl leading-snug">
                              {product.name}
                            </h3>
                          </div>

                          {product.dosage && (
                            <span className="shrink-0 rounded-full bg-[#e8ede4] px-3 py-1.5 text-xs font-semibold text-[#065617]">
                              {product.dosage}
                            </span>
                          )}
                        </div>

                        <p className="mt-4 min-h-[72px] text-sm leading-7 text-[#69716a]">
                          {product.subtitle || product.description}
                        </p>

                        {/* PACK PRICES */}
                        <div className="mt-5 border-t border-[#e0e5dc] pt-5">
                          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#819080]">
                            Choose your pack
                          </p>

                          {variants.length > 0 ? (
                            <div className="grid grid-cols-2 gap-3">
                              {variants.map((variant) => (
                                <div
                                  key={variant._id}
                                  className="border border-[#dfe4da] bg-white p-4"
                                >
                                  <p className="text-xs text-[#788178]">
                                    {variant.sachets} sachets
                                  </p>

                                  <div className="mt-1 flex flex-wrap items-center gap-2">
                                    <p className="font-serif text-2xl text-[#252b27]">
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
                                      <p className="mt-1 text-xs text-gray-400 line-through">
                                        {formatPrice(variant.originalPrice)}
                                      </p>

                                      <p className="mt-1 text-xs font-medium text-[#065617]">
                                        You save{" "}
                                        {formatPrice(variant.discountAmount)}
                                      </p>
                                    </>
                                  )}

                                  <p className="mt-1 text-xs text-[#66816a]">
                                    {variant.days}-day pack
                                  </p>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <p className="text-sm text-[#69716a]">
                              No pack available.
                            </p>
                          )}
                        </div>

                        <Link
                          href={`/shop/${product.slug}`}
                          className="mt-6 inline-flex w-full items-center justify-between bg-[#065617] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#043f10]"
                        >
                          View product
                          <ArrowRight size={18} />
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>

              {filteredProducts.length === 0 && (
                <div className="py-20 text-center">
                  <p className="font-serif text-2xl">No products found.</p>
                  <button
                    onClick={resetFilters}
                    className="mt-4 text-sm font-semibold text-[#065617] underline"
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* WHICH ONE IS RIGHT FOR ME */}
      <section className="bg-white px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#66816a]">
              A simple choice
            </p>

            <h2 className="font-serif text-4xl leading-tight md:text-5xl">
              Which one is right for me?
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#69716a] md:text-base">
              Start with what matters most to you: flavour, ingredients or
              the pack size you prefer.
            </p>
          </div>

          <div className="border-t border-[#dfe4da]">
            {[
              {
                want: "A fruity flavour with added vitamins",
                choose: "Marine Collagen – Mango or Strawberry",
                detail: "5,000 mg marine collagen",
                href: "/shop/marine-collagen-mango",
              },
              {
                want: "A plain, single-ingredient option",
                choose: "Pure Marine Collagen – Unflavoured",
                detail: "8,000 mg marine collagen",
                href: "/shop/pure-marine-collagen",
              },
              {
                want: "To try HEALTHY9 first",
                choose: "Any 15-day pack",
                detail: "15 individually sealed sachets",
                href: "/shop",
              },
              {
                want: "A longer daily supply",
                choose: "Any 45-day box",
                detail: "45 individually sealed sachets",
                href: "/shop",
              },
            ].map((item) => (
              <div
                key={item.want}
                className="grid gap-4 border-b border-[#dfe4da] py-7 md:grid-cols-[1fr_1fr_0.8fr_40px] md:items-center md:gap-8"
              >
                <div>
                  <p className="mb-2 text-xs uppercase tracking-[0.15em] text-[#8b948c]">
                    If you want...
                  </p>
                  <p className="font-serif text-xl leading-snug md:text-2xl">
                    {item.want}
                  </p>
                </div>

                <div>
                  <p className="mb-2 text-xs uppercase tracking-[0.15em] text-[#8b948c]">
                    Choose...
                  </p>
                  <Link
                    href={item.href}
                    className="font-medium text-[#065617] hover:underline"
                  >
                    {item.choose}
                  </Link>
                </div>

                <p className="text-sm text-[#69716a]">{item.detail}</p>

                <span className="hidden h-9 w-9 items-center justify-center rounded-full bg-[#edf1e9] text-[#065617] md:flex">
                  <Check size={17} />
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#e9ede3] px-6 py-16 text-center md:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-3xl leading-tight md:text-4xl">
            Your daily routine starts with a simple choice.
          </h2>

          <p className="mt-4 text-sm leading-7 text-[#69716a]">
            Explore the HEALTHY9 range and find your preferred formula.
          </p>

          <Link
            href="#"
            onClick={(event) => {
              event.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="mt-7 inline-flex items-center gap-3 bg-[#065617] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#043f10]"
          >
            Back to products <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
