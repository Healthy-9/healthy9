
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";

const products = [
  {
    name: "Marine Collagen",
    flavour: "Mango",
    slug: "/shop/marine-collagen-mango",
    image: "/images/MangoV.webp",
    description:
      "5,000 mg marine collagen with hyaluronic acid, vitamin C, vitamin E, niacin and biotin. Mango flavour.",
    price: "£19.99",
    label: "FRUITY & REFRESHING",
    accent: "bg-[#fbf1df]",
    labelColor: "text-[#a77b37]",
  },
  {
    name: "Marine Collagen",
    flavour: "Strawberry",
    slug: "/shop/marine-collagen-strawberry",
    image: "/images/StrawberryV.webp",
    // image: "/images/NutralV.webp",
    description:
    "5,000 mg marine collagen with hyaluronic acid, vitamin C, vitamin E, niacin and biotin. Strawberry flavour.",
    price: "£19.99",
    label: "SWEET & DELICIOUS",
    accent: "bg-[#f8eaea]",
    labelColor: "text-[#a65c65]",
  },
  {
    name: "Pure Marine Collagen",
    flavour: "Unflavoured",
    slug: "/shop/pure-marine-collagen",
    image: "/images/NutralV.webp",
    description:
      "8,000 mg of marine collagen and nothing else. A single ingredient, easy to add to anything.",
    price: "£19.99",
    label: "PURE & SIMPLE",
    accent: "bg-[#e9eee6]",
    labelColor: "text-[#426449]",
  },
];

export default function ProductShowcase() {
  return (
    <section className="bg-[#2b1d22] px-5 py-20 md:px-10 lg:py-24">

      <div className="mx-auto max-w-[1440px]">

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-[650px] text-center">

          <span className="text-xs font-semibold tracking-[0.2em] text-[#065617]">
            FIND YOUR EVERYDAY FAVOURITE
          </span>

          <h2 className="mt-4 font-serif text-4xl leading-tight text-white sm:text-5xl">
            Choose your{" "}
            <span className="italic text-[#065617]">
              HEALTHY9
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-[#747c75] sm:text-base">
            Three products. Two pack sizes. One simple daily habit.
          </p>

        </div>

        {/* Product Cards */}
        <div className="grid gap-7 w-4/5 mx-auto md:grid-cols-2 lg:grid-cols-3">

          {products.map((product, index) => (
            <div
              key={product.slug}
              className="group overflow-hidden rounded-2xl border border-[#e9e9e2] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >

              {/* Product Image */}
              <div
                className={`relative flex aspect-[4/3] items-center justify-center overflow-hidden ${product.accent}`}
              >

                <span
                  className={`absolute left-5 top-5 z-10 text-[10px] font-semibold tracking-[0.15em] ${product.labelColor}`}
                >
                  {product.label}
                </span>

                <img
                  src={product.image}
                  alt={`${product.name} - ${product.flavour}`}
                  className="h-full w-full object-contain p-5 transition-transform duration-500 group-hover:scale-105"
                />

              </div>

              {/* Product Details */}
              <div className="p-6 sm:p-7">

                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#8a928b]">
                  {product.flavour}
                </p>

                <h3 className="font-serif text-2xl text-[#252b27]">
                  {product.name}
                  {index !== 2 && (
                    <span className="text-[#065617]">
                      {" "}– {product.flavour}
                    </span>
                  )}
                </h3>

                <p className="mt-4 min-h-[84px] text-sm leading-7 text-[#747c75]">
                  {product.description}
                </p>

                {/* Price & Button */}
                <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#ededeb] pt-5">

                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-[#8a928b]">
                      Starting from
                    </p>

                    <p className="mt-1 font-serif text-2xl text-[#252b27]">
                      {product.price}
                    </p>
                  </div>

                  <Link
                    href={product.slug}
                    className="group/btn inline-flex items-center gap-2 bg-[#065617] px-5 py-3.5 text-xs font-medium text-white transition hover:bg-[#043e10]"
                  >
                    Shop {index === 2 ? "Pure" : product.flavour}

                    <ArrowUpRight
                      size={15}
                      className="transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1"
                    />
                  </Link>

                </div>

              </div>

            </div>
          ))}

        </div>

        {/* Pack Size Information */}
        <div className="mt-16 overflow-hidden rounded-2xl bg-[#065617] px-6 py-10 text-white md:px-12 md:py-12">

          <div className="mx-auto max-w-[850px] text-center">

            <span className="text-[11px] font-semibold tracking-[0.2em] text-[#c8dfc6]">
              FIND YOUR PERFECT PACK
            </span>

            <h3 className="mt-4 font-serif text-3xl sm:text-4xl">
              Your routine, your way.
            </h3>

            <p className="mt-4 text-sm leading-7 text-white/75">
              Choose the pack size that works for you. Start small or
              commit to a longer daily routine.
            </p>

            <div className="mt-9 grid gap-5 sm:grid-cols-2">

              {/* 15 Day Pack */}
              <div className="rounded-xl border border-white/20 bg-white/10 p-6 text-left">

                <p className="text-xs font-medium tracking-wider text-white/70">
                  TRY IT OUT
                </p>

                <h4 className="mt-3 font-serif text-3xl">
                  15-Day Pack
                </h4>

                <p className="mt-2 text-2xl font-semibold">
                  £19.99
                </p>

                <p className="mt-2 text-xs text-white/65">
                  A simple way to discover your favourite.
                </p>

              </div>

              {/* 45 Day Pack */}
              <div className="relative rounded-xl border border-[#dce9d6] bg-[#f8f8f4] p-6 text-left text-[#252b27]">

                <span className="absolute right-4 top-4 rounded-full bg-[#e5eddf] px-3 py-1 text-[9px] font-semibold tracking-wider text-[#065617]">
                  BEST VALUE
                </span>

                <p className="text-xs font-semibold tracking-wider text-[#065617]">
                  COMMIT TO YOUR ROUTINE
                </p>

                <h4 className="mt-3 font-serif text-3xl">
                  45-Day Box
                </h4>

                <p className="mt-2 text-2xl font-semibold">
                  £39.99
                </p>

                <p className="mt-2 text-xs text-[#747c75]">
                  From 89p a day.
                </p>

              </div>

            </div>

            <div className="mt-8 flex items-center justify-center gap-2 text-xs text-white/75">
              <Check size={15} />
              One sachet a day. Simple everyday routine.
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
