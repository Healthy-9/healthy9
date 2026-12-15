
"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronDown,
  SlidersHorizontal,
} from "lucide-react";

type Flavour = "All" | "Mango" | "Strawberry" | "Unflavoured";
type PackSize = "All" | "45-day" | "15-day";

const products = [
  {
    id: "mango",
    name: "Marine Collagen – Mango",
    flavour: "Mango" as const,
    slug: "/shop/marine-collagen-mango",
    image: "/images/ProductImage/marine-collagen-mango.png",
    collagen: "5,000 mg",
    description:
      "5,000 mg marine collagen with hyaluronic acid, vitamin C, vitamin E, niacin and biotin.",
    type: "Flavoured formula",
  },
  {
    id: "strawberry",
    name: "Marine Collagen – Strawberry",
    flavour: "Strawberry" as const,
    slug: "/shop/marine-collagen-strawberry",
    image: "/images/ProductImage/StrawberryFlavour.png",
    collagen: "5,000 mg",
    description:
      "5,000 mg marine collagen with hyaluronic acid, vitamin C, vitamin E, niacin and biotin.",
    type: "Flavoured formula",
  },
  {
    id: "pure",
    name: "Pure Marine Collagen – Unflavoured",
    flavour: "Unflavoured" as const,
    slug: "/shop/pure-marine-collagen",
    image: "/images/pure-marine-collagen.png",
    collagen: "8,000 mg",
    description:
      "8,000 mg marine collagen. One ingredient, nothing else.",
    type: "Single ingredient",
  },
];

const packOptions = {
  "45-day": {
    sachets: 45,
    price: "£39.99",
    perDay: "89p",
  },
  "15-day": {
    sachets: 15,
    price: "£19.99",
    perDay: "£1.33",
  },
};

export default function ShopPage() {
  const [selectedFlavour, setSelectedFlavour] =
    useState<Flavour>("All");

  const [selectedPack, setSelectedPack] =
    useState<PackSize>("All");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const flavourMatch =
        selectedFlavour === "All" ||
        product.flavour === selectedFlavour;

      return flavourMatch;
    });
  }, [selectedFlavour]);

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
              Three marine collagen products, each in a 45-day box or a
              15-day pack. One sachet a day, nothing complicated.
            </p>

            <p className="shrink-0 text-sm text-white/75">
              From <span className="font-semibold text-white">89p a day</span>
            </p>
          </div>
        </div>
      </section>

      {/* PRODUCT COLLECTION */}
      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto max-w-7xl">

          {/* SECTION HEADING */}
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
              {filteredProducts.length} products available
            </p>
          </div>

          {/* FILTERS */}
          <div className="mb-10 border-y border-[#dfe4da] py-6">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

              {/* FLAVOUR FILTER */}
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <SlidersHorizontal size={15} className="text-[#065617]" />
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

              {/* PACK FILTER */}
              <div>
                <div className="mb-3 text-xs font-semibold uppercase tracking-[0.15em]">
                  Pack size
                </div>

                <div className="flex flex-wrap gap-2">
                  {(
                    ["All", "45-day", "15-day"] as PackSize[]
                  ).map((pack) => (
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
                  ))}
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

          {/* PRODUCT GRID */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product, index) => (
              <article
                key={product.id}
                className="group flex flex-col"
              >
                {/* PRODUCT IMAGE */}
                <Link
                  href={product.slug}
                  className="relative block aspect-[4/4.4] overflow-hidden bg-white"
                >
                  <div className="absolute left-5 top-5 z-10 rounded-full bg-white/90 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#065617]">
                    {product.type}
                  </div>

                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-contain p-8 transition duration-700 group-hover:scale-105"
                  />
                </Link>

                {/* PRODUCT INFORMATION */}
                <div className="flex flex-1 flex-col pt-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="mb-2 text-xs uppercase tracking-[0.15em] text-[#819080]">
                        {product.flavour}
                      </p>

                      <h3 className="font-serif text-2xl leading-snug">
                        {product.name}
                      </h3>
                    </div>

                    <span className="shrink-0 rounded-full bg-[#e8ede4] px-3 py-1.5 text-xs font-semibold text-[#065617]">
                      {product.collagen}
                    </span>
                  </div>

                  <p className="mt-4 min-h-[72px] text-sm leading-7 text-[#69716a]">
                    {product.description}
                  </p>

                  {/* PACK PRICES */}
                  <div className="mt-5 border-t border-[#e0e5dc] pt-5">
                    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#819080]">
                      Choose your pack
                    </p>

                    <div className="grid grid-cols-2 gap-3">
                      {(
                        ["45-day", "15-day"] as const
                      )
                        .filter(
                          (pack) =>
                            selectedPack === "All" ||
                            selectedPack === pack
                        )
                        .map((pack) => {
                          const option = packOptions[pack];

                          return (
                            <div
                              key={pack}
                              className="border border-[#dfe4da] bg-white p-4"
                            >
                              <p className="text-xs text-[#788178]">
                                {option.sachets} sachets
                              </p>

                              <p className="mt-1 font-serif text-2xl text-[#252b27]">
                                {option.price}
                              </p>

                              <p className="mt-1 text-xs text-[#66816a]">
                                {option.perDay} / day
                              </p>
                            </div>
                          );
                        })}
                    </div>
                  </div>

                  <Link
                    href={product.slug}
                    className="mt-6 inline-flex w-full items-center justify-between bg-[#065617] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#043f10]"
                  >
                    View product
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </article>
            ))}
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
                want: "A plain, single-ingredient option with our highest collagen amount",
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
                want: "The lowest cost per day",
                choose: "Any 45-day box",
                detail: "About 89p per day",
                href: "/shop",
              },
            ].map((item, index) => (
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

                <p className="text-sm text-[#69716a]">
                  {item.detail}
                </p>

                <span className="hidden h-9 w-9 items-center justify-center rounded-full bg-[#edf1e9] text-[#065617] md:flex">
                  <Check size={17} />
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICE EXPLANATION */}
      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 md:grid-cols-[1fr_1fr] md:items-center">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#66816a]">
                Clear pricing
              </p>

              <h2 className="max-w-lg font-serif text-4xl leading-tight md:text-5xl">
                Know what each day costs.
              </h2>

              <p className="mt-5 max-w-md text-sm leading-7 text-[#69716a]">
                Both pack sizes contain individually sealed sachets.
                The price per day is calculated using one sachet each day.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#065617] p-6 text-white md:p-8">
                <p className="text-xs uppercase tracking-[0.15em] text-white/65">
                  45-day box
                </p>

                <p className="mt-5 font-serif text-4xl md:text-5xl">
                  £39.99
                </p>

                <p className="mt-3 text-sm text-[#d7e5ce]">
                  About 89p a day
                </p>

                <p className="mt-6 text-xs text-white/60">
                  45 sachets
                </p>
              </div>

              <div className="border border-[#dfe4da] bg-white p-6 md:p-8">
                <p className="text-xs uppercase tracking-[0.15em] text-[#819080]">
                  15-day pack
                </p>

                <p className="mt-5 font-serif text-4xl md:text-5xl">
                  £19.99
                </p>

                <p className="mt-3 text-sm text-[#66816a]">
                  About £1.33 a day
                </p>

                <p className="mt-6 text-xs text-[#819080]">
                  15 sachets
                </p>
              </div>
            </div>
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
