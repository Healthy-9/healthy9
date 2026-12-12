
"use client";

import { useState } from "react";
import { Star, ArrowLeft, ArrowRight, Quote } from "lucide-react";

const reviews = [
  {
    name: "Sample Customer 01",
    location: "Sample location",
    title: "A simple addition to my routine",
    review:
      "I enjoy how easy it is to include a sachet in my daily routine. The flavour makes it convenient to take.",
  },
  {
    name: "Sample Customer 02",
    location: "Sample location",
    title: "Love the convenience",
    review:
      "The individually packed sachets are convenient to carry. I also appreciate having the ingredient amounts clearly listed.",
  },
  {
    name: "Sample Customer 03",
    location: "Sample location",
    title: "Easy to understand",
    review:
      "I like that the product information is easy to follow and the daily sachet format fits into my routine.",
  },
];

export default function HomeReviews() {
  const [active, setActive] = useState(0);

  const next = () =>
    setActive((prev) => (prev + 1) % reviews.length);

  const previous = () =>
    setActive((prev) => (prev - 1 + reviews.length) % reviews.length);

  const review = reviews[active];

  return (
    <section className="bg-[#f8f8f4] px-5 py-20 md:px-10 lg:py-28">
      <div className="mx-auto max-w-[1440px]">

        {/* Heading */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#065617]">
              CUSTOMER EXPERIENCES
            </span>

            <h2 className="mt-4 font-serif text-4xl text-[#252b27] sm:text-5xl">
              Real reviews.
              <br />
              <span className="italic text-[#065617]">
                Real experiences.
              </span>
            </h2>
          </div>

          <span className="text-xs text-[#8a928b]">
            SAMPLE CONTENT · DEVELOPMENT PREVIEW
          </span>
        </div>

        {/* Review content */}
        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-center">

          {/* Large quote */}
          <div className="lg:col-span-7">
            <Quote
              size={48}
              strokeWidth={1}
              className="text-[#065617]/30"
            />

            <div className="mt-7 flex gap-1 text-[#065617]">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} size={17} fill="currentColor" />
              ))}
            </div>

            <h3 className="mt-6 max-w-2xl font-serif text-3xl leading-snug text-[#252b27] sm:text-4xl lg:text-5xl">
              “{review.title}”
            </h3>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[#626b63]">
              {review.review}
            </p>

            <div className="mt-9">
              <p className="font-semibold text-[#252b27]">
                {review.name}
              </p>
              <p className="mt-1 text-xs text-[#8a928b]">
                {review.location} · Sample review
              </p>
            </div>

            {/* Controls */}
            <div className="mt-10 flex items-center gap-5">
              <button
                onClick={previous}
                aria-label="Previous review"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d9e0d6] text-[#065617] transition hover:bg-[#065617] hover:text-white"
              >
                <ArrowLeft size={19} />
              </button>

              <span className="text-sm tabular-nums text-[#747c75]">
                0{active + 1} / 0{reviews.length}
              </span>

              <button
                onClick={next}
                aria-label="Next review"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d9e0d6] text-[#065617] transition hover:bg-[#065617] hover:text-white"
              >
                <ArrowRight size={19} />
              </button>
            </div>
          </div>

          {/* Side panel */}
          <div className="relative overflow-hidden rounded-[28px] bg-[#065617] p-8 text-white sm:p-10 lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
              THE HEALTHY9 PROMISE
            </span>

            <h3 className="mt-8 font-serif text-3xl leading-snug sm:text-4xl">
              Know what goes into your daily routine.
            </h3>

            <p className="mt-5 text-sm leading-7 text-white/70">
              Clear ingredient information. Straightforward product
              details. No unnecessary confusion.
            </p>

            <div className="mt-12 h-px bg-white/20" />

            <p className="mt-5 font-serif text-xl italic text-white/80">
              HEALTHY9
            </p>

            <div className="absolute -bottom-20 -right-16 h-64 w-64 rounded-full border border-white/10" />
          </div>
        </div>
      </div>
    </section>
  );
}
