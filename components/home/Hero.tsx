
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";

const heroImages = [
  "/images/downloadA.jpeg",
  "/images/downloadB.jpeg",
  "/images/downloadC.jpeg",
];

export default function HeroSection() {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="overflow-hidden bg-[#f8f8f4]">
      <div className="mx-auto grid min-h-[650px] max-w-[1440px] items-center gap-10 px-5 py-14 md:px-10 lg:grid-cols-2 lg:gap-8 lg:py-20">

        {/* Left Content */}
        <div className="relative z-10 order-2 max-w-[590px] lg:order-1">

          {/* Small Label */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#dce5d9] bg-white px-4 py-2 text-xs font-medium tracking-[0.15em] text-[#065617]">
            <span className="h-2 w-2 rounded-full bg-[#065617]" />
            EVERYDAY WELLNESS, SIMPLIFIED
          </div>

          {/* Headline */}
          <h1 className="font-serif text-[48px] leading-[1.08] tracking-tight text-[#252b27] sm:text-[60px] lg:text-[68px]">
            Marine collagen,
            <br />
            <span className="italic text-[#065617]">
              made simple.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="mt-7 max-w-[475px] text-[15px] leading-8 text-[#6d746e] sm:text-base">
            Daily marine collagen sachets in Mango, Strawberry and
            Unflavoured. Honest amounts. Clear labels. One sachet a day.
          </p>

          {/* Flavour Options */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-[#e4c68c] bg-[#fbf3e4] px-4 py-2 text-xs font-medium text-[#88652c]">
              Mango
            </span>

            <span className="rounded-full border border-[#e7c1c3] bg-[#f9eeee] px-4 py-2 text-xs font-medium text-[#a65c65]">
              Strawberry
            </span>

            <span className="rounded-full border border-[#d8ddd7] bg-white px-4 py-2 text-xs font-medium text-[#626b63]">
              Unflavoured
            </span>
          </div>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-4">

            <Link
              href="/shop"
              className="group inline-flex items-center gap-3 bg-[#065617] px-7 py-4 text-sm font-medium text-white transition duration-300 hover:bg-[#043e10]"
            >
              Shop Now
              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            <Link
              href="/shop"
              className="group inline-flex items-center gap-2 border-b border-[#252b27] pb-1 text-sm font-medium text-[#252b27] transition hover:border-[#065617] hover:text-[#065617]"
            >
              Find Your Flavour
              <ChevronRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

          </div>

          {/* Bottom Trust Message */}
          <div className="mt-14 flex items-center gap-3 border-t border-[#e5e7df] pt-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e8efe5] text-[#065617]">
              <span className="text-lg">✓</span>
            </div>

            <div>
              <p className="text-sm font-medium text-[#252b27]">
                Simple daily routine
              </p>
              <p className="mt-0.5 text-xs text-[#7b827c]">
                One sachet. Every day.
              </p>
            </div>
          </div>

        </div>

        {/* Right Product Visual */}
        <div className="relative order-1 mx-auto w-full max-w-[620px] lg:order-2">

          {/* Background Decoration */}
          <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-[#e4ebdc] blur-3xl" />

          <div className="absolute -bottom-10 -left-10 h-64 w-64 rounded-full bg-[#e9e4d8] blur-3xl" />

          {/* Main Product Image Slider */}
          <div className="relative flex aspect-[1/1] items-center justify-center overflow-hidden rounded-[32px] bg-[#edf0e7]">

            {heroImages.map((image, index) => (
              <img
                key={image}
                src={image}
                alt="Healthy 9 Marine Collagen products"
                className={`absolute inset-0 h-full w-full object-contain p-3 transition-opacity duration-1000 sm:p-6 ${
                  currentImage === index
                    ? "z-10 opacity-100"
                    : "z-0 opacity-0"
                }`}
              />
            ))}

            {/* Bottom Gradient */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-[#dce5d6]/30 to-transparent" />

            {/* Slider Indicators */}
            <div className="absolute bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2">
              {heroImages.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={`Show image ${index + 1}`}
                  onClick={() => setCurrentImage(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentImage === index
                      ? "w-6 bg-[#065617]"
                      : "w-2 bg-[#065617]/35"
                  }`}
                />
              ))}
            </div>

          </div>

          {/* Floating Product Info Card */}
          <div className="absolute -bottom-5 left-3 z-30 flex items-center gap-3 rounded-xl border border-[#edf0e9] bg-white p-4 shadow-xl sm:-left-6">

            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#eaf1e7] text-[#065617]">
              <span className="text-xl">✦</span>
            </div>

            <div>
              <p className="font-serif text-lg text-[#252b27]">
                Three Flavours.
              </p>
              <p className="text-[11px] text-[#7b827c]">
                Find your everyday favourite.
              </p>
            </div>

          </div>

          {/* 45 Days Highlight */}
          <div className="absolute -right-2 top-5 z-30 flex h-[88px] w-[88px] flex-col items-center justify-center rounded-full bg-[#065617] text-center text-white shadow-lg sm:-right-5 sm:top-10 sm:h-[105px] sm:w-[105px]">

            <span className="font-serif text-2xl sm:text-3xl">
              45
            </span>

            <span className="text-[9px] tracking-wider sm:text-[10px]">
              DAY BOX
            </span>

          </div>

        </div>

      </div>
    </section>
  );
}
