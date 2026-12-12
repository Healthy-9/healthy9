
"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const vitamins = [
  {
    name: "Niacin",
    amount: "16 mg",
    description:
      "Niacin contributes to the maintenance of normal skin and to the reduction of tiredness and fatigue.",
  },
  {
    name: "Biotin",
    amount: "50 µg",
    description:
      "Biotin contributes to the maintenance of normal hair and normal skin.",
  },
  {
    name: "Vitamin E",
    amount: "12 mg α-TE",
    description:
      "Vitamin E contributes to the protection of cells from oxidative stress.",
  },
];

export default function FlavouredFormula() {
  return (
    <section className="overflow-hidden bg-[#f8f8f4] px-5 py-20 md:px-10 lg:py-28">
      <div className="mx-auto max-w-[1440px]">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 max-w-2xl"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#065617]">
            THE HEALTHY9 FORMULA
          </span>

          <h2 className="mt-5 font-serif text-4xl leading-[1.15] text-[#252b27] sm:text-5xl lg:text-6xl">
            What goes into our
            <br />
            <span className="italic text-[#065617]">
              flavoured formula.
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-7 text-[#747c75] sm:text-base">
            Our Mango and Strawberry formulas combine 5,000 mg of marine
            collagen with four vitamins and hyaluronic acid. Each amount
            is printed on the pack and listed here.
          </p>
        </motion.div>

        {/* Main composition */}
        <div className="grid items-stretch gap-5 lg:grid-cols-12">

          {/* Main collagen visual */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative flex min-h-[440px] flex-col justify-between overflow-hidden rounded-[28px] bg-[#065617] p-8 text-white sm:p-12 lg:col-span-7"
          >
            <div className="relative z-10">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/65">
                THE MAIN INGREDIENT
              </span>

              <h3 className="mt-8 font-serif text-6xl tracking-tight sm:text-7xl lg:text-8xl">
                5,000
                <span className="ml-2 text-3xl sm:text-4xl">mg</span>
              </h3>

              <p className="mt-4 font-serif text-2xl sm:text-3xl">
                Marine collagen peptides
              </p>

              <p className="mt-3 text-sm text-white/70">
                Included as an ingredient.
              </p>
            </div>

            {/* Decorative background circles */}
            <div className="pointer-events-none absolute -bottom-32 -right-20 h-[350px] w-[350px] rounded-full border border-white/15" />
            <div className="pointer-events-none absolute -bottom-20 -right-8 h-[260px] w-[260px] rounded-full border border-white/15" />

            <div className="relative z-10 mt-12 flex items-end justify-between gap-4">
              <p className="max-w-[190px] text-xs leading-6 text-white/65">
                Every amount listed here is per sachet.
              </p>

              <span className="text-5xl font-serif italic text-white/20">
                H9
              </span>
            </div>
          </motion.div>

          {/* Right ingredients */}
          <div className="flex flex-col gap-5 lg:col-span-5">

            {/* Vitamin C */}
            <motion.div
              initial={{ opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative overflow-hidden rounded-[28px] bg-white p-7 sm:p-9"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8a928b]">
                    VITAMIN 01
                  </span>
                  <h3 className="mt-3 font-serif text-3xl text-[#252b27]">
                    Vitamin C
                  </h3>
                </div>

                <span className="font-serif text-3xl text-[#065617]">
                  80 mg
                </span>
              </div>

              <div className="my-5 h-px bg-[#e8ebe4]" />

              <p className="text-sm leading-7 text-[#626b63]">
                Vitamin C contributes to normal collagen formation for the
                normal function of skin, cartilage and bones. Vitamin C also
                contributes to the reduction of tiredness and fatigue and
                to the protection of cells from oxidative stress.
              </p>
            </motion.div>

            {/* Hyaluronic acid */}
            <motion.div
              initial={{ opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="relative overflow-hidden rounded-[28px] bg-[#e9eee5] p-7 sm:p-9"
            >
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#748273]">
                ADDITIONAL INGREDIENT
              </span>

              <div className="mt-3 flex items-center justify-between gap-3">
                <h3 className="font-serif text-2xl text-[#252b27] sm:text-3xl">
                  Hyaluronic acid
                </h3>

                <span className="font-serif text-3xl text-[#065617]">
                  200 mg
                </span>
              </div>

              <div className="my-5 h-px bg-[#cbd8c7]" />

              <p className="text-sm leading-7 text-[#626b63]">
                Included as an ingredient.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Vitamin blend */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16"
        >
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#065617]">
                THE VITAMIN BLEND
              </span>

              <h3 className="mt-3 font-serif text-3xl text-[#252b27] sm:text-4xl">
                More of what's inside.
              </h3>
            </div>

            <span className="text-xs text-[#8a928b]">
              Amount per sachet
            </span>
          </div>

          <div className="border-y border-[#dfe5dc]">
            {vitamins.map((vitamin, index) => (
              <div
                key={vitamin.name}
                className="grid gap-4 border-b border-[#dfe5dc] py-7 last:border-0 md:grid-cols-12 md:items-center md:gap-8"
              >
                <div className="flex items-center gap-5 md:col-span-4">
                  <span className="font-serif text-sm italic text-[#9ba79a]">
                    0{index + 2}
                  </span>

                  <h4 className="font-serif text-2xl text-[#252b27]">
                    {vitamin.name}
                  </h4>
                </div>

                <div className="font-serif text-2xl text-[#065617] md:col-span-2">
                  {vitamin.amount}
                </div>

                <p className="text-sm leading-7 text-[#626b63] md:col-span-6">
                  {vitamin.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Bottom note */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs tracking-wide text-[#8a928b]">
            ALL QUANTITIES ARE PER SACHET.
          </p>

          <span className="font-serif text-sm italic text-[#065617]">
            Simply know what's inside.
          </span>
        </div>
      </div>
    </section>
  );
}
