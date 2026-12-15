
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Minus,
  Plus,
  ShieldCheck,
  Truck,
} from "lucide-react";

type PackType = "45-day" | "15-day";

const packOptions = {
  "45-day": {
    label: "45-day box",
    sachets: 45,
    price: 39.99,
    perDay: "89p",
  },
  "15-day": {
    label: "15-day pack",
    sachets: 15,
    price: 19.99,
    perDay: "£1.33",
  },
};

const ingredients = [
  { name: "Marine collagen peptides (hydrolysed, from fish)", amount: "5,000 mg" },
  { name: "Hyaluronic acid (sodium hyaluronate)", amount: "200 mg" },
  { name: "Vitamin C (L-ascorbic acid)", amount: "80 mg" },
  { name: "Niacin (nicotinamide)", amount: "16 mg" },
  { name: "Biotin (D-biotin)", amount: "50 µg" },
  { name: "Vitamin E (D-alpha tocopherol)", amount: "12 mg α-TE" },
];

const nutrientStatements = [
  {
    nutrient: "Vitamin C",
    amount: "80 mg",
    statement:
      "Vitamin C contributes to normal collagen formation for the normal function of skin, cartilage and bones. Vitamin C also contributes to the reduction of tiredness and fatigue and to the protection of cells from oxidative stress.",
  },
  {
    nutrient: "Niacin",
    amount: "16 mg",
    statement:
      "Niacin contributes to the maintenance of normal skin and to the reduction of tiredness and fatigue.",
  },
  {
    nutrient: "Biotin",
    amount: "50 µg",
    statement:
      "Biotin contributes to the maintenance of normal hair and normal skin.",
  },
  {
    nutrient: "Vitamin E",
    amount: "12 mg α-TE",
    statement:
      "Vitamin E contributes to the protection of cells from oxidative stress.",
  },
  {
    nutrient: "Marine collagen peptides",
    amount: "5,000 mg",
    statement: "Included as an ingredient.",
  },
  {
    nutrient: "Hyaluronic acid",
    amount: "200 mg",
    statement: "Included as an ingredient.",
  },
];

const productFAQs = [
  {
    question: "What is the difference between Mango and Strawberry?",
    answer:
      "Only the flavour. Both contain 5,000 mg of marine collagen with the same added ingredients.",
  },
  {
    question: "Can I try it before buying a full box?",
    answer:
      "Yes. The 15-day pack gives you 15 sachets so you can build a routine first.",
  },
  {
    question: "Is there a product with just collagen?",
    answer:
      "Yes. Pure Marine Collagen – Unflavoured has 8,000 mg of marine collagen and nothing else.",
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#66816a]">
        {eyebrow}
      </p>
      <h2 className="font-serif text-3xl leading-tight md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-sm leading-7 text-[#69716a] md:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

export default function MangoProductPage() {
  const [selectedPack, setSelectedPack] = useState<PackType>("45-day");
  const [quantity, setQuantity] = useState(1);
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);

  const selected = packOptions[selectedPack];

  // Connect this handler to your existing cart context/API.
  // It currently prepares the exact product and selected variant data.
  const handleAddToBasket = () => {
    const cartItem = {
      productId: "marine-collagen-mango",
      productName: "HEALTHY9 Marine Collagen – Mango",
      pack: selectedPack,
      sachets: selected.sachets,
      unitPrice: selected.price,
      quantity,
      image: "/images/marine-collagen-mango.png",
    };

    // TODO: Replace with your existing addToCart(cartItem) function.
    console.log("Cart item ready:", cartItem);
  };

  return (
    <main className="bg-[#f8f8f4] text-[#252b27]">

      {/* PRODUCT OVERVIEW */}
      <section className="px-6 pb-20 pt-10 md:pb-28 md:pt-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 text-xs text-[#849084]">
            <Link href="/" className="hover:text-[#065617]">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/shop" className="hover:text-[#065617]">Shop</Link>
            <span className="mx-2">/</span>
            <span className="text-[#252b27]">Marine Collagen Mango</span>
          </div>

          <div className="grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">

            {/* IMAGE */}
            <div className="relative">
              <div className="relative aspect-square overflow-hidden bg-white">
                <Image
                  src="/images/productImage/marine-collagen-mango.png"
                  alt="HEALTHY9 Marine Collagen Mango"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-contain p-8 md:p-14"
                />
              </div>

              <div className="mt-4 flex items-center justify-between text-xs text-[#788178]">
                <span>HEALTHY9 · MANGO</span>
                <span>Individually sealed sachets</span>
              </div>
            </div>

            {/* PRODUCT DETAILS */}
            <div className="lg:sticky lg:top-24">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#66816a]">
                Marine collagen collection
              </p>

              <h1 className="font-serif text-4xl leading-tight md:text-5xl">
                HEALTHY9 Marine Collagen – Mango
              </h1>

              <p className="mt-5 text-base leading-8 text-[#69716a]">
                5,000 mg marine collagen with hyaluronic acid, vitamin C,
                vitamin E, niacin and biotin. Mango flavour.
              </p>

              <div className="my-8 border-y border-[#dfe4da] py-7">
                <p className="mb-5 text-xs font-semibold uppercase tracking-[0.15em]">
                  Choose your pack
                </p>

                <div className="grid grid-cols-2 gap-3">
                  {(
                    ["45-day", "15-day"] as PackType[]
                  ).map((pack) => {
                    const option = packOptions[pack];
                    const active = selectedPack === pack;

                    return (
                      <button
                        type="button"
                        key={pack}
                        onClick={() => setSelectedPack(pack)}
                        aria-pressed={active}
                        className={`relative border p-4 text-left transition ${
                          active
                            ? "border-[#065617] bg-[#edf2e9]"
                            : "border-[#dfe4da] bg-white hover:border-[#8aa28b]"
                        }`}
                      >
                        {active && (
                          <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-[#065617] text-white">
                            <Check size={12} />
                          </span>
                        )}

                        <span className="block text-sm font-semibold">
                          {option.label}
                        </span>
                        <span className="mt-1 block text-xs text-[#788178]">
                          {option.sachets} sachets
                        </span>
                        <span className="mt-4 block font-serif text-3xl">
                          £{option.price.toFixed(2)}
                        </span>
                        <span className="mt-1 block text-xs text-[#66816a]">
                          About {option.perDay} a day
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <div className="flex h-14 items-center border border-[#dfe4da] bg-white">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="flex h-full w-12 items-center justify-center hover:bg-[#edf1e9]"
                  >
                    <Minus size={16} />
                  </button>

                  <span className="w-8 text-center text-sm font-semibold">
                    {quantity}
                  </span>

                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="flex h-full w-12 items-center justify-center hover:bg-[#edf1e9]"
                  >
                    <Plus size={16} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddToBasket}
                  className="flex h-14 flex-1 items-center justify-between bg-[#065617] px-6 text-sm font-semibold text-white transition hover:bg-[#043f10]"
                >
                  Add to Basket
                  <ArrowRight size={18} />
                </button>
              </div>

              <p className="mt-4 text-xs leading-6 text-[#788178]">
                Food supplement. Contains fish. Individually sealed sachets.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[#dfe4da] pt-6">
                <div className="flex items-center gap-3">
                  <ShieldCheck size={20} className="shrink-0 text-[#065617]" />
                  <span className="text-xs leading-5 text-[#69716a]">
                    Clear ingredient amounts
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Truck size={20} className="shrink-0 text-[#065617]" />
                  <span className="text-xs leading-5 text-[#69716a]">
                    Delivery information at checkout
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SHORT DESCRIPTION */}
      <section className="bg-white px-6 py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#66816a]">
              A simple daily routine
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-tight md:text-4xl">
              Your daily mango collagen drink.
            </h2>
          </div>

          <div>
            <p className="text-base leading-8 text-[#69716a]">
              A daily marine collagen drink mix with mango flavour. Each
              individually sealed sachet gives you 5,000 mg of marine collagen
              peptides, plus hyaluronic acid, vitamin C, vitamin E, niacin and
              biotin. Tear, stir into your drink and you're done.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                "5,000 mg marine collagen peptides in every sachet",
                "With hyaluronic acid, vitamin C, vitamin E, niacin and biotin",
                "Mango flavour, sweetened with stevia",
                "One sachet a day, mixed into 200–250 ml of drink or food",
                "Individually sealed sachets, easy to carry",
                "Every amount is printed on the pack",
              ].map((highlight) => (
                <div key={highlight} className="flex gap-3">
                  <Check size={17} className="mt-1 shrink-0 text-[#065617]" />
                  <p className="text-sm leading-7 text-[#59635a]">
                    {highlight}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INGREDIENT TABLE */}
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Inside every sachet"
            title="What's in every sachet."
            description="The ingredient amounts listed below are per sachet."
          />

          <div className="overflow-hidden border-t border-[#cfd7ca]">
            <div className="grid grid-cols-[1fr_auto] gap-4 bg-[#e9ede3] px-5 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#59635a] md:px-7">
              <span>Ingredient</span>
              <span>Amount per sachet</span>
            </div>

            {ingredients.map((ingredient, index) => (
              <div
                key={ingredient.name}
                className="grid grid-cols-[1fr_auto] gap-4 border-b border-[#dfe4da] px-5 py-5 md:px-7"
              >
                <span className="text-sm leading-6 md:text-base">
                  {ingredient.name}
                </span>
                <span className="text-sm font-semibold tabular-nums md:text-base">
                  {ingredient.amount}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NUTRIENT CLAIMS */}
      <section className="bg-white px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Nutrient information"
            title="Nutrients and what they contribute to."
            description="The following statements relate to the named vitamins and nutrients in this formula."
          />

          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-y border-[#cfd7ca] bg-[#e9ede3] text-xs uppercase tracking-[0.12em] text-[#59635a]">
                  <th className="px-5 py-5 font-semibold">Nutrient</th>
                  <th className="px-5 py-5 font-semibold">Per sachet</th>
                  <th className="px-5 py-5 font-semibold">Approved statement</th>
                </tr>
              </thead>

              <tbody>
                {nutrientStatements.map((item) => (
                  <tr
                    key={item.nutrient}
                    className="border-b border-[#dfe4da] align-top"
                  >
                    <td className="px-5 py-6 font-semibold">
                      {item.nutrient}
                    </td>
                    <td className="whitespace-nowrap px-5 py-6 text-sm tabular-nums">
                      {item.amount}
                    </td>
                    <td className="px-5 py-6 text-sm leading-7 text-[#69716a]">
                      {item.statement}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* HOW TO USE */}
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <SectionHeading
              eyebrow="How to use"
              title="One sachet. One simple habit."
              description="Add the contents of 1 sachet to 200–250 ml of liquid or food of your choice, and stir. Take one sachet a day. Do not exceed the recommended daily intake."
            />
          </div>

          <div className="relative aspect-[5/4] overflow-hidden bg-[#e9ede3]">
            <Image
              src="/images/mango-how-to-use.jpg"
              alt="Preparing a HEALTHY9 Mango marine collagen drink"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* TASTE */}
      <section className="bg-[#065617] px-6 py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-white/60">
              Taste
            </p>
            <h2 className="font-serif text-3xl md:text-4xl">
              A little mango in your day.
            </h2>
          </div>
          <p className="max-w-lg text-sm leading-7 text-white/75">
            Mango flavour, sweetened with steviol glycosides from stevia.
          </p>
        </div>
      </section>

      {/* FULL INGREDIENTS */}
      <section className="bg-white px-6 py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#66816a]">
              Full declaration
            </p>
            <h2 className="font-serif text-3xl md:text-4xl">
              Full ingredients.
            </h2>
          </div>

          <div>
            <p className="text-sm leading-8 text-[#69716a] md:text-base">
              Hydrolysed Marine Collagen Powder (Fish), Acidity Regulator
              (Citric Acid, Trisodium Citrate), Flavouring (Mango), Carrier
              (Maltodextrin), Sweeteners (Steviol Glycosides from Stevia
              (E960a)), Ascorbic Acid, D-Alpha-Tocopherol Acetate, Sodium
              Hyaluronate, Colour (Curcumin), Nicotinamide, Inulin, D-Biotin.
            </p>

            <div className="mt-8 border-l-2 border-[#065617] pl-5">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#66816a]">
                Allergen advice
              </p>
              <p className="mt-2 text-sm text-[#252b27]">Contains fish.</p>
            </div>
          </div>
        </div>
      </section>

      {/* NUTRITIONAL INFORMATION */}
      <section className="px-6 py-16 md:py-20">
        <div className="mx-auto max-w-7xl border border-[#dfe4da] bg-white p-7 md:p-10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#66816a]">
            Nutritional information
          </p>
          <h2 className="font-serif text-3xl">
            Nutrition table
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#69716a]">
            Nutritional information will be published once the verified
            manufacturer's laboratory data has been received.
          </p>
          <p className="mt-4 text-xs text-[#9a6b38]">
            Awaiting verified laboratory data. Do not use the current label
            artwork as a source for this table.
          </p>
        </div>
      </section>

      {/* WARNINGS & STORAGE */}
      <section className="bg-white px-6 py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#66816a]">
              Important information
            </p>
            <h2 className="font-serif text-3xl md:text-4xl">
              Warnings.
            </h2>
            <p className="mt-6 text-sm leading-8 text-[#69716a]">
              Do not exceed the recommended daily intake. Not suitable for
              persons under the age of 18. Consult your GP if pregnant,
              lactating, taking medication or under medical supervision.
              Food supplements are not a substitute for a varied diet and
              healthy lifestyle.
            </p>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#66816a]">
              Shelf life and storage
            </p>
            <h2 className="font-serif text-3xl md:text-4xl">
              Keep it properly stored.
            </h2>
            <p className="mt-6 text-sm leading-8 text-[#69716a]">
              Best before: 24 months from the date of manufacture. The batch
              number and manufacturing date are printed on the base of the
              pack.
            </p>
            <p className="mt-4 text-xs text-[#9a6b38]">
              Storage instructions to be confirmed with the manufacturer.
            </p>
          </div>
        </div>
      </section>

      {/* GOOD TO KNOW & PACK DETAILS */}
      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Before you choose" title="Good to know." />

            <ul className="space-y-5">
              {[
                "Made with fish-derived collagen. Not suitable for vegetarians, vegans or people with a fish allergy.",
                "For adults aged 18 and over.",
                "If you are pregnant, breastfeeding, taking medication or under medical supervision, speak to your GP before use.",
                "A food supplement should not replace a varied diet and a healthy lifestyle.",
              ].map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-7 text-[#69716a]">
                  <Check size={17} className="mt-1 shrink-0 text-[#065617]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <SectionHeading eyebrow="In the box" title="Pack details." />

            <div className="space-y-0 border-t border-[#dfe4da]">
              <div className="border-b border-[#dfe4da] py-6">
                <p className="font-semibold">45-day box</p>
                <p className="mt-2 text-sm leading-7 text-[#69716a]">
                  Hexagonal box containing 45 sachets.
                </p>
              </div>

              <div className="border-b border-[#dfe4da] py-6">
                <p className="font-semibold">15-day pack</p>
                <p className="mt-2 text-sm leading-7 text-[#69716a]">
                  Smaller pack containing 15 sachets.
                </p>
                <p className="mt-2 text-xs text-[#9a6b38]">
                  Pack format and dimensions to be confirmed.
                </p>
              </div>

              <div className="border-b border-[#dfe4da] py-6">
                <p className="font-semibold">Individual sachets</p>
                <p className="mt-2 text-sm leading-7 text-[#69716a]">
                  Each sachet is individually sealed.
                </p>
                <p className="mt-2 text-xs text-[#9a6b38]">
                  Sachet weight: approximately 7.5 g — final weight to be confirmed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT FAQ */}
      <section className="bg-white px-6 py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#66816a]">
              A few more details
            </p>
            <h2 className="font-serif text-3xl leading-tight md:text-4xl">
              Questions about this product.
            </h2>
            <Link
              href="/faq"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#065617]"
            >
              View all FAQs <ArrowRight size={16} />
            </Link>
          </div>

          <div className="border-t border-[#dfe4da]">
            {productFAQs.map((faq, index) => (
              <div key={faq.question} className="border-b border-[#dfe4da]">
                <button
                  type="button"
                  onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                  aria-expanded={openFAQ === index}
                  className="flex w-full items-center justify-between gap-5 py-6 text-left"
                >
                  <span className="font-serif text-xl">{faq.question}</span>
                  <ChevronDown
                    size={19}
                    className={`shrink-0 text-[#065617] transition-transform ${
                      openFAQ === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {openFAQ === index && (
                  <p className="max-w-2xl pb-6 text-sm leading-7 text-[#69716a]">
                    {faq.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RELATED PRODUCTS */}
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Explore more"
            title="You may also like."
            description="Discover the other products in the HEALTHY9 marine collagen range."
          />

          <div className="grid gap-8 sm:grid-cols-2">
            <Link
              href="/shop/marine-collagen-strawberry"
              className="group"
            >
              <div className="relative aspect-[5/4] overflow-hidden bg-[#edf0e8]">
                <Image
                  src="/images/marine-collagen-strawberry.png"
                  alt="HEALTHY9 Marine Collagen Strawberry"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-contain p-8 transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between py-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.15em] text-[#819080]">
                    Strawberry
                  </p>
                  <h3 className="mt-2 font-serif text-2xl">
                    Marine Collagen – Strawberry
                  </h3>
                </div>
                <ArrowRight className="text-[#065617] transition group-hover:translate-x-1" />
              </div>
            </Link>

            <Link
              href="/shop/pure-marine-collagen"
              className="group"
            >
              <div className="relative aspect-[5/4] overflow-hidden bg-[#edf0e8]">
                <Image
                  src="/images/pure-marine-collagen.png"
                  alt="HEALTHY9 Pure Marine Collagen Unflavoured"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-contain p-8 transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between py-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.15em] text-[#819080]">
                    Unflavoured
                  </p>
                  <h3 className="mt-2 font-serif text-2xl">
                    Pure Marine Collagen – Unflavoured
                  </h3>
                </div>
                <ArrowRight className="text-[#065617] transition group-hover:translate-x-1" />
              </div>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
