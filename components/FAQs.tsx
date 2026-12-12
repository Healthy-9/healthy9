
"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ArrowUpRight, MessageCircle } from "lucide-react";

type FAQItem = {
  question: string;
  answer: string;
  confirmed?: boolean;
};

const faqGroups: { title: string; items: FAQItem[] }[] = [
  {
    title: "About our products",
    items: [
      {
        question: "What is marine collagen?",
        answer:
          "Marine collagen is collagen that comes from fish. Ours is hydrolysed, which means it has been broken down into small pieces called peptides so that it mixes easily into a drink.",
      },
      {
        question: "What is the difference between your three products?",
        answer:
          "Marine Collagen – Mango and Strawberry each contain 5,000 mg of marine collagen, plus hyaluronic acid, vitamin C, vitamin E, niacin and biotin. They differ only in flavour. Pure Marine Collagen – Unflavoured contains 8,000 mg of marine collagen and nothing else.",
      },
      {
        question: "Which pack size should I choose?",
        answer:
          "The 45-day box (45 sachets) gives the lowest cost per day. The 15-day pack (15 sachets) is a lower-cost way to try HEALTHY9 first.",
      },
      {
        question: "Do collagen supplements work?",
        answer:
          "Research into collagen supplements is ongoing, and under UK rules there are currently no authorised health claims for collagen itself, so we don't make any. In our Mango and Strawberry formulas, vitamin C, niacin, biotin and vitamin E each have authorised statements, which you can read on the product page.",
      },
      {
        question: "Is HEALTHY9 suitable for men and women?",
        answer:
          "HEALTHY9 is a food supplement for adults aged 18 and over.",
      },
      {
        question: "Does HEALTHY9 contain anything other than collagen?",
        answer:
          "Pure Marine Collagen contains only hydrolysed marine collagen powder. Mango and Strawberry also contain hyaluronic acid, vitamins C and E, niacin and biotin, plus flavouring, a sweetener and other ingredients listed in full on each product page.",
        confirmed: false, // CONFIRM full Pure product ingredient declaration
      },
    ],
  },
  {
    title: "Using HEALTHY9",
    items: [
      {
        question: "How do I take HEALTHY9?",
        answer:
          "Add the contents of 1 sachet to 200–250 ml of liquid or food of your choice, and stir. Take one sachet a day.",
      },
      {
        question: "When should I take it?",
        answer:
          "Whenever suits you. Choose a time you will remember so it becomes part of your routine.",
      },
      {
        question: "Can I mix it into hot drinks such as tea or coffee?",
        answer:
          "Yes, you can stir it into drinks or food of your choice.",
        confirmed: false, // CONFIRM hot-drink suitability with manufacturer
      },
      {
        question: "How long does one box last?",
        answer:
          "At one sachet a day, the 45-day box lasts 45 days and the 15-day pack lasts 15 days.",
      },
      {
        question: "What if I miss a day?",
        answer:
          "Simply carry on the next day. Please don't take extra to catch up, and do not exceed the recommended daily intake.",
      },
      {
        question: "How long until I notice a difference?",
        answer:
          "We don't promise results. Every person is different, and a food supplement is not an instant fix. It is best used as part of a varied diet and healthy lifestyle.",
      },
      {
        question: "Can I take it with other supplements or medication?",
        answer:
          "If you take medication or have a medical condition, please speak to your GP or pharmacist before using any food supplement.",
      },
      {
        question: "Is it safe during pregnancy or breastfeeding?",
        answer:
          "Please consult your GP if you are pregnant or breastfeeding before use.",
      },
      {
        question: "Can children take HEALTHY9?",
        answer:
          "No. HEALTHY9 is not suitable for anyone under the age of 18.",
      },
    ],
  },
  {
    title: "Ingredients and diets",
    items: [
      {
        question: "Is HEALTHY9 suitable for vegetarians or vegans?",
        answer: "No. Marine collagen comes from fish.",
      },
      {
        question: "What allergens does it contain?",
        answer:
          "It contains fish. Please do not use HEALTHY9 if you have a fish allergy.",
      },
      {
        question: "Is HEALTHY9 halal?",
        answer: "Halal certification information will be confirmed.",
        confirmed: false, // Publish only after certificate is held
      },
      {
        question: "Is HEALTHY9 non-GMO?",
        answer: "Non-GMO certification information will be confirmed.",
        confirmed: false, // Publish only after certificate is held
      },
      {
        question: "What sweetener do you use?",
        answer:
          "The Mango and Strawberry flavours are sweetened with steviol glycosides from stevia.",
      },
    ],
  },
  {
    title: "Quality and sourcing",
    items: [
      {
        question: "Where is HEALTHY9 made?",
        answer:
          "HEALTHY9 is made and packed by our manufacturing partner, Vencora Healthcare Private Limited, in India, for Healthy9 Limited in the UK.",
        confirmed: false, // CONFIRM exact manufacturer/packer wording
      },
      {
        question: "Is HEALTHY9 tested?",
        answer:
          "Information about product testing and available reports will be added here.",
        confirmed: false, // CONFIRM actual tests and reports
      },
      {
        question: "What do the batch number and best-before date mean?",
        answer:
          "The batch number and manufacturing date are printed on the base of the pack. The best-before date is 24 months from the date of manufacture.",
      },
    ],
  },
  {
    title: "Orders and delivery",
    items: [
      {
        question: "Do you ship to international locations?",
        answer: "We currently deliver across the United Kingdom.",
        confirmed: false, // CONFIRM delivery destinations
      },
      {
        question: "How can I place an order?",
        answer:
          "Ordering is easy: browse our products and choose the one you want; click Add to Basket or Buy Now; enter your shipping and billing information; review your order and go to checkout. Once your order is confirmed, we will ship it as soon as possible.",
      },
      {
        question: "Do I need to create an account?",
        answer:
          "No. You can check out as a guest. We do recommend creating an account, because it lets you track and review your orders from your account dashboard.",
      },
      {
        question: "How can I track my order?",
        answer:
          "Once your order has shipped, you will receive an email with a tracking number that you can use to follow your parcel at any time.",
      },
      {
        question: "Can I change or cancel my order?",
        answer:
          "Please contact our customer support team as soon as possible. Once our warehouse has processed your order, it may not be possible to make changes.",
      },
      {
        question: "Is my personal information secure?",
        answer:
          "We take the security and privacy of your information seriously. We do not store your credit card details; they are used only for your one-time payment.",
        confirmed: false, // CONFIRM with payment provider
      },
      {
        question: "How can I sign up for your newsletter?",
        answer:
          "Scroll to the footer of any page, enter your email address in the 'Join the HEALTHY9 list' box and click Subscribe. You will receive an email confirming your subscription.",
      },
      {
        question: "Can I exchange my order?",
        answer:
          "We don't currently offer exchanges, but we are happy to help with returns and refunds. Please contact our customer support team and we'll guide you through it.",
      },
      {
        question: "How do returns and refunds work?",
        answer:
          "Our returns and refunds policy will be added here.",
        confirmed: false, // CONFIRM against final Shipping & Returns policy
      },
      {
        question: "How long does delivery take?",
        answer:
          "Delivery times and charges will be confirmed here.",
        confirmed: false, // CONFIRM delivery times and charges
      },
    ],
  },
];

function FAQAccordion({
  item,
  isOpen,
  onToggle,
}: {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-[#e3e7df]">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-6 py-6 text-left"
      >
        <span className="font-serif text-lg leading-snug text-[#252b27] transition-colors hover:text-[#065617] md:text-xl">
          {item.question}
        </span>

        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
            isOpen
              ? "rotate-180 bg-[#065617] text-white"
              : "bg-[#eef1e9] text-[#065617]"
          }`}
        >
          <ChevronDown size={18} />
        </span>
      </button>

      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen
            ? "grid-rows-[1fr] pb-6 opacity-100"
            : "grid-rows-[0fr] pb-0 opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="max-w-3xl pr-8 text-sm leading-8 text-[#69716a] md:text-base">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openItem, setOpenItem] = useState<string | null>(
    "About our products-What is marine collagen?"
  );

  return (
    <main className="bg-[#f8f8f4] text-[#252b27]">

      {/* HERO */}
      <section className="bg-[#065617] px-6 py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
            We're here to help
          </p>

          <h1 className="max-w-3xl font-serif text-5xl leading-tight md:text-7xl">
            Frequently asked
            <span className="block italic text-[#d7e5ce]">questions.</span>
          </h1>

          <div className="mt-8 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <p className="max-w-xl text-base leading-8 text-white/75">
              Can't find your answer? Contact us and we'll help.
            </p>

            <Link
              href="/contact"
              className="inline-flex items-center gap-3 text-sm font-semibold text-white transition hover:gap-5"
            >
              Contact us <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ CONTENT */}
      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-14 md:grid-cols-[250px_1fr] md:gap-20">

            {/* LEFT SIDEBAR */}
            <aside className="md:sticky md:top-28 md:self-start">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#66816a]">
                Browse by topic
              </p>

              <nav className="flex flex-wrap gap-2 md:flex-col md:gap-0">
                {faqGroups.map((group, index) => (
                  <a
                    key={group.title}
                    href={`#faq-${index}`}
                    className="border border-[#e1e5dc] px-4 py-2.5 text-sm text-[#59635a] transition hover:border-[#065617] hover:text-[#065617] md:border-0 md:border-b md:px-0 md:py-4"
                  >
                    {group.title}
                  </a>
                ))}
              </nav>

              <div className="mt-10 hidden bg-[#e9ede3] p-6 md:block">
                <MessageCircle
                  size={25}
                  className="mb-5 text-[#065617]"
                  strokeWidth={1.5}
                />

                <h3 className="font-serif text-2xl">
                  Still have questions?
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#69716a]">
                  We're happy to help you find the information you need.
                </p>

                <Link
                  href="/contact"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#065617]"
                >
                  Get in touch <ArrowRightIcon />
                </Link>
              </div>
            </aside>

            {/* QUESTIONS */}
            <div>
              {faqGroups.map((group, groupIndex) => {
                const publishedItems = group.items.filter(
                  (item) => item.confirmed !== false
                );

                if (publishedItems.length === 0) return null;

                return (
                  <section
                    key={group.title}
                    id={`faq-${groupIndex}`}
                    className="mb-16 scroll-mt-28 last:mb-0"
                  >
                    <div className="mb-5 flex items-end justify-between border-b border-[#cfd7ca] pb-5">
                      <div>
                        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#66816a]">
                          0{groupIndex + 1}
                        </p>

                        <h2 className="font-serif text-3xl md:text-4xl">
                          {group.title}
                        </h2>
                      </div>

                      <span className="text-xs text-[#8b948c]">
                        {publishedItems.length} questions
                      </span>
                    </div>

                    {publishedItems.map((item) => {
                      const itemKey = `${group.title}-${item.question}`;

                      return (
                        <FAQAccordion
                          key={itemKey}
                          item={item}
                          isOpen={openItem === itemKey}
                          onToggle={() =>
                            setOpenItem(
                              openItem === itemKey ? null : itemKey
                            )
                          }
                        />
                      );
                    })}
                  </section>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM CONTACT CTA */}
      <section className="border-t border-[#e2e6de] bg-white px-6 py-16 md:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#66816a]">
              Need a little more help?
            </p>

            <h2 className="font-serif text-3xl md:text-4xl">
              We're just a message away.
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#69716a]">
              Get in touch with the HEALTHY9 team.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-3 bg-[#065617] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#043f10]"
          >
            Contact HEALTHY9 <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}

function ArrowRightIcon() {
  return <ArrowUpRight size={16} />;
}
