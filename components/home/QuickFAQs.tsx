
"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";

const faqs = [
  {
    question: "What is marine collagen?",
    answer:
      "Marine collagen is collagen that comes from fish. Ours is hydrolysed, which means it has been broken down into small pieces called peptides so that it mixes easily into a drink.",
  },
  {
    question: "How do I take it?",
    answer:
      "Add the contents of 1 sachet to 200–250 ml of liquid or food of your choice, and stir. Take one sachet a day.",
  },
  {
    question: "Which product should I choose?",
    answer:
      "Marine Collagen – Mango and Strawberry each contain 5,000 mg of marine collagen, plus hyaluronic acid, vitamin C, vitamin E, niacin and biotin. They differ only in flavour. Pure Marine Collagen – Unflavoured contains 8,000 mg of marine collagen and nothing else.",
  },
  {
    question: "Is it suitable for vegetarians or vegans?",
    answer:
      "No. Marine collagen comes from fish.",
  },
  {
    question: "How long does a box last?",
    answer:
      "At one sachet a day, the 45-day box lasts 45 days and the 15-day pack lasts 15 days.",
  },
];

export default function QuickFAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#f8f8f4] px-5 py-20 md:px-10 lg:py-28">
      <div className="mx-auto grid max-w-[1440px] gap-14 lg:grid-cols-12 lg:gap-20">

        {/* Left editorial panel */}
        <div className="lg:col-span-4">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#065617]">
            GOOD TO KNOW
          </span>

          <h2 className="mt-5 font-serif text-4xl leading-[1.15] text-[#252b27] sm:text-5xl">
            A few things
            <br />
            you might
            <br />
            <span className="italic text-[#065617]">
              want to know.
            </span>
          </h2>

          <p className="mt-6 max-w-sm text-sm leading-7 text-[#747c75]">
            Straightforward answers to common questions about
            HEALTHY9 marine collagen.
          </p>

          <Link
            href="/faq"
            className="group mt-9 inline-flex items-center gap-3 border-b border-[#065617] pb-2 text-sm font-semibold text-[#065617] transition-all hover:gap-5"
          >
            See all questions
            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>

          <div className="mt-14 hidden lg:block">
            <span className="font-serif text-7xl italic text-[#065617]/10">
              H9
            </span>
          </div>
        </div>

        {/* Right accordion */}
        <div className="lg:col-span-8">
          <div className="border-t border-[#dfe5dc]">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={faq.question}
                  className="border-b border-[#dfe5dc]"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenIndex(isOpen ? null : index)
                    }
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-5 py-7 text-left sm:py-8"
                  >
                    <div className="flex items-start gap-5 sm:gap-8">
                      <span
                        className={`pt-1 font-serif text-sm italic transition-colors ${
                          isOpen
                            ? "text-[#065617]"
                            : "text-[#a0a79f]"
                        }`}
                      >
                        0{index + 1}
                      </span>

                      <span
                        className={`font-serif text-xl transition-colors sm:text-2xl ${
                          isOpen
                            ? "text-[#065617]"
                            : "text-[#252b27]"
                        }`}
                      >
                        {faq.question}
                      </span>
                    </div>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? "rotate-45 border-[#065617] bg-[#065617] text-white"
                          : "border-[#d9e0d6] text-[#065617]"
                      }`}
                    >
                      <Plus size={18} />
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-2xl pb-8 pl-9 text-sm leading-7 text-[#747c75] sm:pl-14 sm:text-base">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex items-center justify-between gap-4">
            <p className="text-xs text-[#8a928b]">
              STILL HAVE A QUESTION?
            </p>

            <Link
              href="/faq"
              className="text-xs font-semibold text-[#065617] hover:underline"
            >
              Explore our FAQs →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
