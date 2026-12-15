
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  Check,
  ChevronDown,
  Minus,
  Plus,
  ShoppingBag,
  Truck,
} from "lucide-react";

const packs = [
  {
    id: "45-day",
    name: "45-day box",
    sachets: 45,
    price: 39.99,
    dailyPrice: "89p",
    description: "Best value",
  },
  {
    id: "15-day",
    name: "15-day pack",
    sachets: 15,
    price: 19.99,
    dailyPrice: "£1.33",
    description: "A smaller pack to get started",
  },
];

const faqs = [
  {
    question: "Does it contain anything other than collagen?",
    answer:
      "The only ingredient is hydrolysed marine collagen powder. Confirm the complete ingredient declaration with the manufacturer before publication.",
  },
  {
    question: "How is it different from Mango and Strawberry?",
    answer:
      "It has 8,000 mg of marine collagen, no added flavour, and no added vitamins or hyaluronic acid.",
  },
  {
    question: "Is it flavoured?",
    answer:
      "No. It is unflavoured, so it takes on the taste of whatever you mix it with.",
  },
];

export default function PureMarineCollagenPage() {
  const [selectedPack, setSelectedPack] = useState("45-day");
  const [quantity, setQuantity] = useState(1);

  const selected = packs.find((pack) => pack.id === selectedPack)!;

  const handleAddToBasket = () => {
    const cartItem = {
      productId: "pure-marine-collagen",
      productName: "HEALTHY9 Pure Marine Collagen – Unflavoured",
      pack: selected.id,
      sachets: selected.sachets,
      unitPrice: selected.price,
      quantity,
      image: "/images/pure-marine-collagen.png",
    };

    // Connect this to your existing cart context/API.
    // This currently prepares the item; it does not add it to a live cart.
    console.log("Cart item ready:", cartItem);
  };

  return (
    <main className="bg-[#f8f8f4] text-[#252b27]">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl px-5 pt-7 text-sm text-[#777d75]">
        <Link href="/" className="hover:text-[#065617]">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/shop" className="hover:text-[#065617]">Shop</Link>
        <span className="mx-2">/</span>
        <span className="text-[#252b27]">Pure Marine Collagen</span>
      </div>

      {/* Product overview */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-12 lg:grid-cols-2 lg:gap-20 lg:py-20">
        <div className="relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-[28px] bg-[#f0eee6] p-8 md:min-h-[600px]">
          <Image
            src="/images/pure-marine-collagen.png"
            alt="HEALTHY9 Pure Marine Collagen Unflavoured"
            width={650}
            height={650}
            priority
            className="h-auto max-h-[540px] w-full object-contain"
          />
          <span className="absolute bottom-6 left-6 rounded-full bg-white px-4 py-2 text-xs font-medium tracking-wide">
            UNFLAVOURED · SINGLE INGREDIENT
          </span>
        </div>

        <div className="flex flex-col justify-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#065617]">
            HEALTHY9 · PURE MARINE COLLAGEN
          </p>

          <h1 className="max-w-xl text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
            HEALTHY9 Pure Marine Collagen – Unflavoured
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-8 text-[#646b63]">
            8,000 mg of hydrolysed marine collagen per sachet.
            One ingredient. Nothing else.
          </p>

          <div className="my-8 h-px bg-[#dedfd7]" />

          <p className="mb-4 text-sm font-semibold">Choose your pack</p>

          <div className="space-y-3">
            {packs.map((pack) => (
              <button
                type="button"
                key={pack.id}
                onClick={() => setSelectedPack(pack.id)}
                className={`flex w-full items-center justify-between rounded-2xl border p-5 text-left transition ${
                  selectedPack === pack.id
                    ? "border-[#065617] bg-[#edf3eb] ring-1 ring-[#065617]"
                    : "border-[#dedfd7] bg-white hover:border-[#9ba99a]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                      selectedPack === pack.id
                        ? "border-[#065617] bg-[#065617] text-white"
                        : "border-[#b9beb6]"
                    }`}
                  >
                    {selectedPack === pack.id && <Check size={12} />}
                  </span>

                  <div>
                    <p className="font-semibold">{pack.name}</p>
                    <p className="mt-1 text-sm text-[#737a71]">
                      {pack.sachets} individually sealed sachets
                    </p>
                    <p className="mt-1 text-xs text-[#065617]">
                      {pack.description}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-xl font-semibold">
                    £{pack.price.toFixed(2)}
                  </p>
                  <p className="mt-1 text-xs text-[#737a71]">
                    About {pack.dailyPrice} / day
                  </p>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <div className="flex h-14 items-center rounded-full border border-[#d9dcd4] bg-white">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-4 text-[#555d55]"
              >
                <Minus size={16} />
              </button>
              <span className="min-w-6 text-center font-medium">{quantity}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => q + 1)}
                className="px-4 text-[#555d55]"
              >
                <Plus size={16} />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToBasket}
              className="flex h-14 flex-1 items-center justify-center gap-3 rounded-full bg-[#065617] px-7 font-semibold text-white transition hover:bg-[#034312]"
            >
              <ShoppingBag size={18} />
              Add to Basket · £{(selected.price * quantity).toFixed(2)}
            </button>
          </div>

          <p className="mt-4 text-center text-xs text-[#737a71]">
            Food supplement. Contains fish. Individually sealed sachets.
          </p>

          <div className="mt-8 flex items-center gap-3 border-t border-[#dedfd7] pt-6 text-sm text-[#646b63]">
            <Truck size={20} className="text-[#065617]" />
            UK delivery information available at checkout.
          </div>
        </div>
      </section>

      {/* Short description and highlights */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-2 md:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#065617]">
              THE PRODUCT
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
              Just collagen. Nothing else.
            </h2>
            <p className="mt-6 leading-8 text-[#646b63]">
              Our simplest product and our highest collagen amount. Each
              individually sealed sachet contains 8,000 mg of hydrolysed
              marine collagen and nothing else. Unflavoured, so you can stir
              it into the drinks and food you already enjoy.
            </p>
          </div>

          <div className="rounded-3xl bg-[#f4f5ef] p-7 md:p-9">
            <h3 className="text-xl font-semibold">At a glance</h3>
            <ul className="mt-6 space-y-5">
              {[
                "8,000 mg of marine collagen peptides in every sachet",
                "A single ingredient: hydrolysed marine collagen powder (from fish)",
                "Unflavoured, to add to your own drink or food",
                "One sachet a day, mixed into 200–250 ml of drink or food",
                "Individually sealed sachets, easy to carry",
              ].map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-[#555d55]">
                  <Check size={18} className="mt-1 shrink-0 text-[#065617]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Ingredient amount */}
      <section className="mx-auto max-w-5xl px-5 py-16 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#065617]">
            ONE INGREDIENT
          </p>
          <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
            What&apos;s in every sachet
          </h2>
          <p className="mt-4 leading-7 text-[#737a71]">
            A straightforward ingredient list, with the amount clearly stated.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-[#dedfd7] bg-white">
          <div className="grid grid-cols-[1fr_auto] bg-[#065617] px-5 py-4 text-sm font-semibold text-white md:px-8">
            <span>Ingredient</span>
            <span>Amount per sachet</span>
          </div>
          <div className="grid grid-cols-[1fr_auto] gap-4 px-5 py-6 text-sm md:px-8">
            <span className="text-[#424a42]">
              Marine collagen peptides (hydrolysed, from fish)
            </span>
            <span className="font-semibold">8,000 mg</span>
          </div>
        </div>
      </section>

      {/* Health statements */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#065617]">
            STRAIGHTFORWARD INFORMATION
          </p>
          <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
            No added vitamins. No added minerals.
          </h2>
          <p className="mt-6 max-w-3xl leading-8 text-[#646b63]">
            No vitamins or minerals are added to this product, so we make no
            health claims for it. It is a simple, single-ingredient way to add
            marine collagen to your day.
          </p>
        </div>
      </section>

      {/* How to use */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
        <div className="relative min-h-[320px] overflow-hidden rounded-3xl bg-[#f0eee6] md:min-h-[450px]">
          <Image
            src="/images/pure-collagen-how-to-use.jpg"
            alt="Preparing an unflavoured marine collagen drink"
            fill
            className="object-cover"
          />
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#065617]">
            HOW TO USE
          </p>
          <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
            One sachet. Your choice.
          </h2>
          <p className="mt-5 leading-8 text-[#646b63]">
            Add the contents of 1 sachet to 200–250 ml of liquid or food of
            your choice, and stir. Take one sachet a day. Do not exceed the
            recommended daily intake.
          </p>

          <div className="mt-8 grid grid-cols-3 gap-4">
            {[
              ["01", "Tear", "Open one sachet."],
              ["02", "Stir", "Mix into your chosen drink or food."],
              ["03", "Repeat", "One sachet a day."],
            ].map(([number, title, description]) => (
              <div key={number} className="border-t-2 border-[#065617] pt-4">
                <span className="text-xs text-[#8a9188]">{number}</span>
                <h3 className="mt-2 font-semibold">{title}</h3>
                <p className="mt-2 text-xs leading-5 text-[#737a71]">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product details */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-5">
          <div className="mb-10 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#065617]">
              PRODUCT DETAILS
            </p>
            <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
              Everything you need to know.
            </h2>
          </div>

          <div className="space-y-0 divide-y divide-[#dedfd7] border-y border-[#dedfd7]">
            <details className="group py-6" open>
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
                Taste and mixing
                <ChevronDown className="transition group-open:rotate-180" size={20} />
              </summary>
              <p className="mt-4 text-sm leading-7 text-[#646b63]">
                Unflavoured. Stir it into water, tea, coffee, a smoothie,
                porridge or yoghurt. Mixing suggestions and taste description
                should be confirmed through sample testing before publication.
              </p>
            </details>

            <details className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
                Full ingredients
                <ChevronDown className="transition group-open:rotate-180" size={20} />
              </summary>
              <p className="mt-4 text-sm leading-7 text-[#646b63]">
                Hydrolysed Marine Collagen Powder (Fish). Confirm the complete
                ingredient declaration with the manufacturer.
              </p>
            </details>

            <details className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
                Allergen advice
                <ChevronDown className="transition group-open:rotate-180" size={20} />
              </summary>
              <p className="mt-4 text-sm leading-7 text-[#646b63]">
                Contains fish.
              </p>
            </details>

            <details className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
                Nutritional information
                <ChevronDown className="transition group-open:rotate-180" size={20} />
              </summary>
              <p className="mt-4 text-sm leading-7 text-[#646b63]">
                Verified nutritional information will be added once the
                manufacturer&apos;s laboratory data has been confirmed.
              </p>
            </details>

            <details className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
                Warnings
                <ChevronDown className="transition group-open:rotate-180" size={20} />
              </summary>
              <p className="mt-4 text-sm leading-7 text-[#646b63]">
                Do not exceed the recommended daily intake. Not suitable for
                persons under the age of 18. Consult your GP if pregnant,
                lactating, taking medication or under medical supervision.
                Food supplements are not a substitute for a varied diet and
                healthy lifestyle.
              </p>
            </details>

            <details className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
                Shelf life and storage
                <ChevronDown className="transition group-open:rotate-180" size={20} />
              </summary>
              <p className="mt-4 text-sm leading-7 text-[#646b63]">
                Best before: 24 months from the date of manufacture. The batch
                number and manufacturing date are printed on the base of the
                pack. Storage instructions to be confirmed.
              </p>
            </details>

            <details className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
                Good to know
                <ChevronDown className="transition group-open:rotate-180" size={20} />
              </summary>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-[#646b63]">
                <li>Made with fish-derived collagen. Not suitable for vegetarians, vegans or people with a fish allergy.</li>
                <li>For adults aged 18 and over.</li>
                <li>If you are pregnant, breastfeeding, taking medication or under medical supervision, speak to your GP before use.</li>
                <li>A food supplement should not replace a varied diet and a healthy lifestyle.</li>
              </ul>
            </details>

            <details className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
                Pack details
                <ChevronDown className="transition group-open:rotate-180" size={20} />
              </summary>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-[#646b63]">
                <li>45-day box: hexagonal box containing 45 sachets.</li>
                <li>15-day pack: smaller pack containing 15 sachets. Pack format and dimensions to be confirmed.</li>
                <li>Each sachet is individually sealed. Sachet weight is approximately 8 g, subject to final confirmation.</li>
              </ul>
            </details>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto max-w-5xl px-5 py-16 md:py-24">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#065617]">
            PRODUCT FAQS
          </p>
          <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
            Questions about this product
          </h2>
        </div>

        <div className="divide-y divide-[#dedfd7] border-y border-[#dedfd7]">
          {faqs.map((faq) => (
            <details key={faq.question} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                {faq.question}
                <ChevronDown className="shrink-0 transition group-open:rotate-180" size={20} />
              </summary>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-[#646b63]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Related products */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5">
          <h2 className="text-center text-3xl font-semibold md:text-4xl">
            You may also like
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <Link
              href="/shop/marine-collagen-mango"
              className="group rounded-3xl bg-[#f4f5ef] p-7 transition hover:bg-[#edf1e9]"
            >
              <div className="relative flex h-64 items-center justify-center">
                <Image
                  src="/images/marine-collagen-mango.png"
                  alt="HEALTHY9 Marine Collagen Mango"
                  width={300}
                  height={300}
                  className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-5 text-xl font-semibold">
                Marine Collagen – Mango
              </h3>
              <p className="mt-2 text-sm text-[#737a71]">
                5,000 mg marine collagen · Mango flavour
              </p>
              <p className="mt-4 font-semibold text-[#065617]">
                From £19.99 →
              </p>
            </Link>

            <Link
              href="/shop/marine-collagen-strawberry"
              className="group rounded-3xl bg-[#f4f5ef] p-7 transition hover:bg-[#edf1e9]"
            >
              <div className="relative flex h-64 items-center justify-center">
                <Image
                  src="/images/marine-collagen-strawberry.png"
                  alt="HEALTHY9 Marine Collagen Strawberry"
                  width={300}
                  height={300}
                  className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-5 text-xl font-semibold">
                Marine Collagen – Strawberry
              </h3>
              <p className="mt-2 text-sm text-[#737a71]">
                5,000 mg marine collagen · Strawberry flavour
              </p>
              <p className="mt-4 font-semibold text-[#065617]">
                From £19.99 →
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#065617] px-5 py-16 text-center text-white md:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
          HEALTHY9
        </p>
        <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold md:text-4xl">
          Keep your daily routine simple.
        </h2>
        <p className="mx-auto mt-4 max-w-xl leading-7 text-white/80">
          One ingredient, 8,000 mg per sachet. Choose your pack.
        </p>
        <Link
          href="/shop"
          className="mt-8 inline-flex rounded-full bg-white px-8 py-4 font-semibold text-[#065617] transition hover:bg-[#edf3eb]"
        >
          Explore all products
        </Link>
      </section>
    </main>
  );
}
